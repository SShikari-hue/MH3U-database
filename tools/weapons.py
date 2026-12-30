"""Weapons of MH3U from code.bin -> data/weapons.json

code.bin (USA, virtual addresses):
  0xba353c  u32[13] weapon tables by weapon type t (equipment kind t+7): GS 0, SnS 1, Hammer 2, Lance 3, HBG 4, (5 none),
            LBG 6, LS 7, SwAxe 8, GL 9, Bow 10, DB 11, HH 12. Row = weapon id (name = row of the class GMD file).
            Blademaster rows are 28 bytes:
              +0x00 u16 model  +0x02 rarity-1  +0x04 u32 price  +0x08 sharpness profile (also read by uPlayer 0x8eae10)
              +0x09 sharpness level  +0x0A u16 raw  +0x0C defense  +0x0D s8 affinity
              +0x0E element (1 fire 2 water 3 thunder 4 dragon 5 ice), +0x0F s8 value/10 (negative = needs Awaken)
              +0x10/+0x11 second element (Dual Blades)  +0x12 status (1 poison 2 para 3 sleep 4 blast) +0x13 s8 value/10
              +0x14 slots  +0x15 class value: GL shell (v%3 = Normal/Wide/Long, v//3+1 = level), SwAxe phial,
              HH note set  +0x16 ?  +0x17 order in the tree
            Gunner rows are 100 bytes:
              +0x02 rarity-1  +0x04 u16 raw  +0x07 recoil  +0x08 reload  +0x0C u32 price  +0x10 deviation (bowguns)
              +0x11 slots  +0x12 s8 affinity  +0x14 element, +0x15 s8 value/10 (bows)  +0x17 bow arc shot (0 Blast 1 Focus 2 Wide)
              bow: +0x1C..+0x28 4 x u32 charge (type*5 + level-1; type 0 Rapid 1 Spread 2 Pierce),
                   +0x30 u32 coating bits (bit k = item 136+k)
              bowgun: +0x30 u64 ammo bits (bit k = ammo item 93+k), +0x38 + k u8 rounds per load of ammo k
  0xba2bf8  u32[16] attack multiplier x100 by weapon type (GS 480 ... HBG 148, LBG 130)
  0xba3c50  sharpness profiles: 7 x u32 cumulative thresholds (red..purple); bar = min(level*50+150, 450),
            Sharpness +1 adds 50
  0xc06b64  u32[13] create tables by type: 24-byte rows: +0 flag, +2 u16 weapon id, +4 4 x (u16 item, u16 qty),
            +0x14 u16 unlock
  0xc06bb4  u32[13] upgrade tables by type: 28-byte rows by weapon id: +0 4 x (u16 item, u16 qty), +0x10 6 x u16 child
            ids (weapons this one upgrades into)
Usage: python3 tools/weapons.py   (writes data/weapons.json)
"""
import json, os, struct
import rom

TYPES = {0: ('GS', 'Lsword'), 1: ('SnS', 'Sword'), 2: ('Hammer', 'Hammer'), 3: ('Lance', 'Lance'), 4: ('HBG', 'Hbg'),
         6: ('LBG', 'Lbg'), 7: ('LS', 'Lsword2'), 8: ('SwAxe', 'Axe'), 9: ('GL', 'Gunlance'), 10: ('Bow', 'Bow'),
         11: ('DB', 'WSword'), 12: ('HH', 'Pipe')}
GUN = {4, 6, 10}
WTAB, CREATE, UPGRADE, MUL, SHARP = 0xba353c, 0xc06b64, 0xc06bb4, 0xba2bf8, 0xba3c50


def table_rows(base, size, pointers):
    """Number of rows of a table: up to the next table start in the sorted pointer list."""
    nxt = min([p for p in pointers if p > base], default=base + size * 200)
    return (nxt - base) // size


def sharp_bar(profile, level, plus):
    t = [rom.u32(SHARP + profile * 28 + 4 * i) for i in range(7)]
    mx = min(450, level * 50 + 150 + (50 if plus else 0))
    seg, prev = [], 0
    for x in t:
        e = min(x, mx); seg.append(max(0, e - prev)); prev = max(prev, e)
    while seg and not seg[-1]: seg.pop()
    return seg


def mats(raw, n):
    out = {}
    for j in range(n):
        it, q = struct.unpack_from('<HH', raw, 4 * j)
        if it and q: out[str(it)] = out.get(str(it), 0) + q
    return out


def main():
    allp = sorted(set(rom.u32(a) for a in range(0xba3500, 0xba3600, 4)) | set(rom.u32(a) for a in range(0xc06b30, 0xc06c00, 4)) | {0xbe885c})  # 0xbe885c: next table (decomp data_types)
    out = []
    for t, (k, gmd) in TYPES.items():
        base = rom.u32(WTAB + 4 * t); size = 100 if t in GUN else 28
        names = rom.text(gmd)
        n = min(len(names), table_rows(base, size, allp))
        # the Lance table is the last one before other data: it ends at the first row without attack (row 146). The
        # names past each table (Lion's Bane, ML001: Baltzenger...) are DLC weapons, not on the cartridge.
        rawat = 4 if t in GUN else 0x0A
        for i in range(1, n):
            if not 0 < struct.unpack_from('<H', rom.b(base + size * i, size), rawat)[0] < 1000: n = i; break
        mul = rom.u32(MUL + 4 * t)
        # create recipes
        cb = rom.u32(CREATE + 4 * t); create = {}
        for i in range(table_rows(cb, 24, allp)):
            r = rom.b(cb + 24 * i, 24)
            wid = struct.unpack_from('<H', r, 2)[0]
            m = mats(r[4:], 4)
            if wid and m and wid not in create: create[wid] = {'m': m, 'flag': r[0], 'unlock': struct.unpack_from('<H', r, 0x14)[0]}
        ub = rom.u32(UPGRADE + 4 * t); up, kids = {}, {}
        for i in range(table_rows(ub, 28, allp)):
            r = rom.b(ub + 28 * i, 28)
            m = mats(r, 4)
            ch = [c for c in struct.unpack_from('<6H', r, 0x10) if c]
            if m: up[i] = m
            if ch: kids[i] = ch
        parent = {}
        for p, cs in kids.items():
            for c in cs: parent.setdefault(c, p)
        for i in range(1, n):
            r = rom.b(base + size * i, size)
            nm = rom.texts(gmd, i)
            if not nm['en'] or nm['en'].startswith('DUMMY') or nm['en'] in ('-', '---'): continue
            w = {'id': '%s:%d' % (k, i), 'k': k, 'n': nm, 'rar': r[2] + 1}
            if t in GUN:
                raw = struct.unpack_from('<H', r, 4)[0]
                w.update(atk=raw * mul // 100, raw=raw, price=struct.unpack_from('<I', r, 0x0C)[0], slots=r[0x11],
                         aff=struct.unpack_from('<b', r, 0x12)[0])
                if t == 10:
                    ch = [struct.unpack_from('<I', r, 0x1C + 4 * j)[0] for j in range(4)]
                    w['bow'] = {'arc': r[0x17], 'charges': [[c // 5, c % 5 + 1] for c in ch],
                                'coat': [136 + b for b in range(32) if struct.unpack_from('<I', r, 0x30)[0] >> b & 1]}
                    ty, v = r[0x14], struct.unpack_from('<b', r, 0x15)[0]
                    w['els'] = [{'k': 'el', 't': ty, 'v': abs(v) * 10, 'hid': int(v < 0)}] if ty and v else []
                else:
                    bits = int.from_bytes(r[0x30:0x38], 'little')
                    w['gun'] = {'recoil': r[7], 'reload': r[8], 'dev': r[0x10],
                                'ammo': {str(93 + b): r[0x38 + b] for b in range(44) if bits >> b & 1}}
            else:
                raw = struct.unpack_from('<H', r, 0x0A)[0]
                w.update(atk=raw * mul // 100, raw=raw, price=struct.unpack_from('<I', r, 4)[0], slots=r[0x14],
                         aff=struct.unpack_from('<b', r, 0x0D)[0], dfn=r[0x0C],
                         sharp=sharp_bar(r[8], r[9], 0), sharp1=sharp_bar(r[8], r[9], 1))
                els = []
                for o, kind in ((0x0E, 'el'), (0x10, 'el'), (0x12, 'st')):
                    ty, v = r[o], struct.unpack_from('<b', r, o + 1)[0]
                    if ty and v: els.append({'k': kind, 't': ty, 'v': abs(v) * 10, 'hid': int(v < 0)})
                w['els'] = els
                if k == 'GL': w['shell'] = [r[0x15] % 3, r[0x15] // 3 + 1]
                if k == 'SwAxe': w['phial'] = r[0x15]
                if k == 'HH': w['notes'] = r[0x15]
            if i in create: w['cr'] = create[i]['m']; w['unlock'] = create[i]['unlock']
            if i in up: w['up'] = up[i]
            if i in parent: w['from'] = '%s:%d' % (k, parent[i])
            if i in kids: w['to'] = ['%s:%d' % (k, c) for c in kids[i]]
            out.append(w)
    os.makedirs(os.path.join(os.path.dirname(__file__), '..', 'data'), exist_ok=True)
    json.dump(out, open(os.path.join(os.path.dirname(__file__), '..', 'data', 'weapons.json'), 'w'), ensure_ascii=False,
              separators=(',', ':'))
    print(len(out), 'weapons')


if __name__ == '__main__':
    main()
