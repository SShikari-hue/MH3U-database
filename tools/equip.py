"""Armor, skills, decorations and items of MH3U from code.bin -> data/{armor,skills,decos,items}.json

code.bin (USA, virtual addresses):
  0xbc0038  u32[6] armor record 1 tables: body, arm, waist, leg, helm, (6th unused). 24-byte rows by piece id (name =
            row of Body/Arm/Waist/Leg/Helm GMD): +0 defense, +2/+3 male/female model (0 = not wearable), +6 flags
            (bit0 male, bit1 female, bit2 blademaster, bit3 gunner), +7 rarity-1, +8..+0x0C s8 resistances fire, water,
            thunder, ice, dragon, +0x0D slots, +0x0E 5 x (skill tree, s8 points)
  0xbc0050  u32[6] armor record 2 tables (same order), 32-byte rows: +0 u16 set id, +2 row of the level table
            (0 blademaster, 1 gunner), +3..+8 the last level of each of 6 bands (+8 = maximum level), +0x0C u16
            price/2 (the forge price is twice this value)
  0xc40748  level table: rows of 6 u16 = defense added by one level in each band; defense at level L = record 1
            defense + sum over levels 2..L of row[band(level)] (USA 0x8943fc; band from calcRank 0x893070)
  0xc06b48  u32[7] armor create tables by equipment kind (1 body .. 5 helm): 24-byte rows: +2 u16 piece id,
            +4 4 x (u16 item, u16 qty), +0x14 u16 unlock
  0xba468c  skill table: 28-byte rows: +0 u16 skill tree, +2 6 x (s8 points, pad, u16 skill): points -20, -15, -10,
            +10, +15, +20 and the skill active at that total; ends with tree 0xFFFF
  0xb920f4  decorations: 12-byte rows: +0 slots, +2 u16 item, +4 u16 ?, +8 2 x (skill tree, s8 points)
  0xbe885c  decoration recipes: 24-byte rows: +2 u16 item, +4 4 x (u16 item, u16 qty)
  0xb92a78  items: 20-byte rows: +0 type, +1 rarity-1, +2 flags (bit0 account item), +3 carry, +4 icon, +5 colour,
            +0x0C u32 buy, +0x10 u32 sell
"""
import json, os, struct
import rom

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data')
PARTS = [('Helm', 4, 5), ('Body', 0, 1), ('Arm', 1, 2), ('Waist', 2, 3), ('Leg', 3, 4)]  # name, rec index, kind
A1, A2, ACREATE = 0xbc0038, 0xbc0050, 0xc06b48
SKT, DECO, DECO_CR, ITEMS = 0xba468c, 0xb920f4, 0xbe885c, 0xb92a78


def mats(raw, n):
    out = {}
    for j in range(n):
        it, q = struct.unpack_from('<HH', raw, 4 * j)
        if it and q: out[str(it)] = out.get(str(it), 0) + q
    return out


def create_rows(base, end):
    out = {}
    for a in range(base, end, 24):
        r = rom.b(a, 24); pid = struct.unpack_from('<H', r, 2)[0]
        m = mats(r[4:], 4)
        if pid and m: out.setdefault(pid, []).append({'m': m, 'unlock': struct.unpack_from('<H', r, 0x14)[0]})
    return out


def armor():
    starts = sorted(set(rom.u32(ACREATE + 4 * k) for k in range(7)))
    ends = {s: (starts[i + 1] if i + 1 < len(starts) else 0xbdcbe8) for i, s in enumerate(starts)}
    out = []
    for name, ri, kind in PARTS:
        b1, b2 = rom.u32(A1 + 4 * ri), rom.u32(A2 + 4 * ri)
        cb = rom.u32(ACREATE + 4 * kind); cr = create_rows(cb, ends[cb])
        N = rom.text(name)
        for i in range(1, len(N)):
            nm = rom.texts(name, i)
            if not nm['en'] or nm['en'].startswith('DUMMY'): continue
            r1, r2 = rom.b(b1 + 24 * i, 24), rom.b(b2 + 32 * i, 32)
            fl = r1[6]
            p = {'id': '%s:%d' % (name, i), 'k': name, 'n': nm, 'df': r1[0], 'rar': r1[7] + 1, 'sl': r1[0x0D],
                 'res': list(struct.unpack_from('<5b', r1, 8)),
                 'sk': [[r1[q], struct.unpack_from('<b', r1, q + 1)[0]] for q in range(0x0E, 0x18, 2) if r1[q]],
                 'cl': ('b' if fl & 4 else '') + ('g' if fl & 8 else ''), 'sx': ('m' if fl & 1 else '') + ('f' if fl & 2 else ''),
                 'ser': struct.unpack_from('<H', r2, 0)[0], 'price': 2 * struct.unpack_from('<H', r2, 0x0C)[0],
                 'up': list(r2[3:9])}
            row = [struct.unpack_from('<H', rom.b(0xc40748 + 12 * r2[2] + 2 * k, 2))[0] for k in range(6)]
            d = r1[0]
            for lv in range(2, r2[8] + 1):
                d += row[next((k for k in range(6) if lv <= r2[3 + k]), 5)]
            p['dfMax'] = d; p['maxLv'] = r2[8]
            if i in cr: p['cr'] = cr[i][0]['m']; p['unlock'] = cr[i][0]['unlock']
            out.append(p)
    return out


def skills():
    acts, a = [], SKT
    while True:
        t = struct.unpack_from('<H', rom.b(a, 2))[0]
        if t == 0xFFFF: break
        thr = {}
        for k in range(6):
            p, s = struct.unpack_from('<bxH', rom.b(a + 2 + 4 * k, 4))
            if s and (s not in thr or abs(p) < abs(thr[s])): thr[s] = p   # the threshold closest to 0 activates it
        acts += [[t, p, s] for s, p in sorted(thr.items(), key=lambda x: x[1])]
        a += 28
    trees = {l: rom.text('Skill_Type', l) for l in rom.LANGS}
    names = {l: rom.text('Skill', l) for l in rom.LANGS}
    desc = {l: rom.text('Skill_Exp', l) for l in rom.LANGS}
    return {'trees': trees, 'actn': names, 'actd': desc, 'acts': acts}


def decos():
    rec = {}
    for a in range(DECO_CR, DECO_CR + 24 * 711, 24):
        r = rom.b(a, 24); it = struct.unpack_from('<H', r, 2)[0]
        m = mats(r[4:], 4)
        if it and m: rec.setdefault(it, []).append(m)
    out = []
    for i in range(1, 203):
        r = rom.b(DECO + 12 * i, 12)
        it = struct.unpack_from('<H', r, 2)[0]
        if not it: continue
        sk = [[r[8], struct.unpack_from('<b', r, 9)[0]]] + ([[r[10], struct.unpack_from('<b', r, 11)[0]]] if r[10] else [])
        out.append({'id': 'J:%d' % it, 'it': it, 'n': rom.texts('Item00', it), 'sz': r[0], 'sk': sk, 'cr': rec.get(it, [])})
    return out


def items():
    N = len(rom.text('Item00')); out = {}
    for i in range(1, N):
        nm = rom.texts('Item00', i)
        if not nm['en'] or nm['en'].startswith('DUMMY'): continue
        o = {'n': nm, 'd': rom.texts('ItemDetail', i)}
        if i < 1533:
            r = rom.b(ITEMS + 20 * i, 20)
            o.update(type=r[0], rar=r[1] + 1, carry=r[3], icon=r[4], col=r[5], buy=struct.unpack_from('<I', r, 0x0C)[0],
                     sell=struct.unpack_from('<I', r, 0x10)[0], acc=r[2] & 1)
        out[str(i)] = o
    return out


def main():
    os.makedirs(OUT, exist_ok=True)
    for name, f in (('armor', armor), ('skills', skills), ('decos', decos), ('items', items)):
        d = f()
        json.dump(d, open(os.path.join(OUT, name + '.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
        print(name, len(d) if not isinstance(d, dict) or name == 'items' else len(d['acts']))


if __name__ == '__main__':
    main()
