"""Monsters of MH3U -> data/monsters.json

romfs enemy/emNNN/em_status00 ('EMS', version 0x20110824, loader rEnemyStatus_vf11 USA 0x29c578):
  +0x10 u16 base HP; the parser (run in Unicorn, status_blocks) leaves at obj+0x78 the hitzone block: rows of 10 bytes: cut, impact, shot, fire, water, ice, thunder, dragon, KO,
  exhaust; the rows end at the first row of ten 100s.
code.bin, rewards (enemy manager set-up USA 0x5bfee4 stores the pointers at mgr+0x39c..0x3cc):
  0xc1f610 / 0xc1fdf8 / 0xc205e0 (/ 0xc20dc8 / 0xc215b0): carve lists of quest rank 0 low, 1 high, 2 G (3, 4: arena
            and special quests), u32 pointers to lists of (u16 chance, u16 item) ending with 0xFFFF
  0xc21d98  u32[em] -> carve records of 16 bytes: u16 list index, u16 number of carves, f32 radius; the first record
            is the body, the second the tail (getItemId USA 0x83e078)
  0xc21ef0  u16[em] list index of the shiny drop (same carve lists)
  0xb0544a  s16[em] first list of the monster in the capture / break lists, 0xb0544a+0xac s16[em] last one
  0xc21f9c  capture / break lists: 203 per rank (rank r at index + 203*r), u32 pointers to lists of (u16 item, u8 qty,
            u8 chance) ending with 0; the first list of a monster is the capture reward, the others the part breaks
Part and break names are not on the cartridge: they are taken from Kiranico (and the Tri database for the
translations) only where the values are identical.
"""
import json, os, struct, glob
import rom
from emu3u import Emu   # needs unicorn (run with ~/Progetti/mhtri-to-3u/.venv/bin/python)


def status_blocks(b):
    """Runs the game's em_status parser (USA 0x29c744) in Unicorn on file bytes b: {object offset: file offset}."""
    e = Emu()
    buf = e.alloc(len(b) + 64); e.u.mem_write(buf, b)
    obj = e.alloc(0x400); e.u.mem_write(obj, b'\0' * 0x400); e.w32(obj + 0x60, buf)
    e.call(0x29c744, obj)
    out = {}
    for off in range(0x64, 0x400, 4):
        v = e.r32(obj + off)
        if buf < v < buf + len(b): out[off] = v - buf
    return out

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data')
KIRA = os.path.expanduser('~/Progetti/mh3u-work/kira/mon')
TRIZ = os.path.expanduser('~/Progetti/mh3u-work/tri_zones.json')
TRI = json.load(open(TRIZ)) if os.path.exists(TRIZ) else {}
CARVE = [0xc1f610, 0xc1fdf8, 0xc205e0]
CREC, SHINY, BFIRST, BLIST = 0xc21d98, 0xc21ef0, 0xb0544a, 0xc21f9c
BLAST = BFIRST + 0xac


def carve_list(arr, idx):
    p = rom.u32(arr + 4 * idx)
    out = []
    if not p: return out
    while True:
        pc, it = struct.unpack_from('<HH', rom.b(p, 4))
        if pc == 0xFFFF: return out
        out.append([it, 1, pc]); p += 4


def break_list(idx):
    p = rom.u32(BLIST + 4 * idx)
    out = []
    if not p: return out
    while True:
        it, q, pc = struct.unpack_from('<HBB', rom.b(p, 4))
        if not it: return out
        out.append([it, q, pc]); p += 4


def kiranico():
    """English monster name -> (zones [(name, values)], {(rank, method): sorted list})."""
    out = {}
    for f in glob.glob(os.path.join(KIRA, '*.json')):
        d = json.load(open(f)); m = d.get('monster')
        if not m: continue
        zones = [(z['local_name'], [z['pivot'][k] or 0 for k in ('res_cut', 'res_impact', 'res_shot', 'res_fire', 'res_water',
                                                                    'res_ice', 'res_thunder', 'res_dragon')])
                 for z in m.get('monsterbodyparts', []) if z['pivot']['type'] in ('A', 'B')]   # B: the other state (mud, cooled crust)
        rew = {}
        for it in m.get('items', []):
            p = it['pivot']; rew.setdefault((p['rank']['local_name'], p['monsteritemmethod']['local_name']), []).append(
                (it['local_name'].strip(), p['quantity'], p['percentage']))
        out[m['local_name']] = (zones, {k: sorted(v) for k, v in rew.items()})
    return out


def main():
    I = rom.text('Item00'); K = kiranico()
    names = rom.text('Monster')
    out = []
    for em in range(1, 86):
        if names[em] in ('Rock', 'NO_DATA') or em in (37, 38, 39): continue
        f = glob.glob(os.path.join(rom.ARCX, 'enemy', 'em%03d' % em, 'em_status*'))
        if not f: continue
        b = open(f[0], 'rb').read()
        hp = struct.unpack_from('<H', b, 0x10)[0]
        m = {'id': em, 'n': rom.texts('Monster', em), 'hp': hp}
        blk = status_blocks(b)
        o = blk.get(0x78, 0x110)
        end = min([v for v in blk.values() if v > o] + [len(b)])
        zones = []
        while o + 10 <= end and b[o:o + 10] != b'\x64' * 10:
            zones.append(list(b[o:o + 10])); o += 10
        # rows of zeros (or a single 1) after the parts are padding, not parts
        while zones and (max(zones[-1][:3]) <= 1 or min(zones[-1][:8]) == 100): zones.pop()
        # ailments (same 16-byte records as Tri: limit, decay frames, decay amount, duration, step, max[, damage,
        # period]) at obj+0xa4 poison, +0xa8 sleep, +0xac paralysis, +0xb0 stun, +0xb4 exhaust; traps (frames normal,
        # enraged, exhausted) at obj+0x144 pitfall, +0x14c shock. A missing block = immune.
        ail = {}
        for key, off in (('poison', 0xa4), ('sleep', 0xa8), ('para', 0xac), ('stun', 0xb0), ('exhaust', 0xb4)):
            if off in blk:
                v = struct.unpack_from('<8H', b, blk[off])
                a_ = {'lim': v[0], 'dec_f': v[1], 'dec_a': v[2], 'dur': v[3], 'step': v[4], 'max': v[5]}
                if key == 'poison': a_.update(dmg=v[6], per=v[7])
                ail[key] = a_
        traps = {k: list(struct.unpack_from('<3H', b, blk[o])) for k, o in (('pit', 0x144), ('shock', 0x14c)) if o in blk}
        m['ail'] = ail; m['traps'] = traps
        # obj+0xB8: u16 (150, copied to em+0xA0C at init 0x834fdc, only tested > 0), then one byte pair per quest rank
        # (LR, HR, G; rank from [0xc1bff8]+0x4044: 2 = HR, 3 = G). First byte: weak threshold, HP / max HP <= v / 100 makes
        # the monster weak (0x82c4c8, 0x845b54, vf67 0x852450: limps, goes to rest). Second byte: capture threshold (0x845d9c,
        # the check behind Capture Guru's map sign 0x34b740; 0x8393b0). Sandbox 2026-12-26 on a Great Jaggi quest.
        if 0xb8 in blk:
            o = blk[0xb8]; m['weak'] = [b[o + 2 + 2 * r] for r in range(3)]; m['cap'] = [b[o + 3 + 2 * r] for r in range(3)]
        # obj+0x94: the anger table (Tri's EmAngerTable): +2 u16 duration in frames, +4 f32 attack, +0xC f32 the rate
        # every hit's damage is multiplied by while enraged (Tri: em_shell_rate_init; Rathalos 1.1, Rathian 1.0 in both)
        if 0x94 in blk:
            a = blk[0x94]
            m['rage'] = {'dur': struct.unpack_from('<H', b, a + 2)[0], 'atk': round(struct.unpack_from('<f', b, a + 4)[0], 3),
                         'def': round(struct.unpack_from('<f', b, a + 0xC)[0], 3)}
        kz = K.get(names[em], ([], {}))
        large = hp >= 1000
        m['large'] = large
        if large and all(len(z) == 10 and max(z[:8]) <= 100 for z in zones):   # KO may pass 100 (Deviljho 120)
            zl = []
            for i, z in enumerate(zones):
                nm = next((n for n, v in kz[0] if v == z[:8]), None)
                if nm is None and kz[0]:
                    # Kiranico's numbers are a few points off for some monsters: take the closest part (sum of the 8
                    # differences at most 20) when it is the only closest one
                    d = sorted((sum(abs(a - b) for a, b in zip(v, z[:8])), n) for n, v in kz[0])
                    if d[0][0] <= 20 and (len(d) == 1 or d[1][0] > d[0][0] or d[1][1] == d[0][1]): nm = d[0][1]
                if nm is None and names[em] in TRI:
                    # MH3 Tri's part names (MHTri-database, ~/Progetti/mh3u-work/tri_zones.json) where cut, impact and shot
                    # are the same (Tri's element order differs)
                    nm = next((n for n, v in TRI[names[em]] if v[:3] == z[:3]), None)
                zl.append({'v': z, 'kn': nm})
            # obj+0x7C: a second hitzone table of the same parts, used in another state (mud, armour broken, rage...)
            if 0x7c in blk:
                a = blk[0x7c]
                for i, zz in enumerate(zl):
                    alt = list(b[a + 10 * i:a + 10 * i + 10])
                    if alt != zz['v'] and max(alt[:3]) > 1: zz['alt'] = alt
            m['zones'] = zl
        # rewards per rank
        if large or rom.u32(CREC + 4 * em):   # small monsters: body carves only
            rec = rom.u32(CREC + 4 * em)
            nxt = next((x for x in (rom.u32(CREC + 4 * k) for k in range(em + 1, 90)) if x > rec), 0)   # next monster with records
            nrec = (nxt - rec) // 16 if rec and nxt > rec else 0
            recs = [struct.unpack_from('<HH', rom.b(rec + 16 * k, 4)) for k in range(min(nrec, 4) if large else min(nrec, 1))]
            shiny = struct.unpack_from('<H', rom.b(SHINY + 2 * em, 2))[0]
            first = struct.unpack_from('<h', rom.b(BFIRST + 2 * em, 2))[0]
            last = struct.unpack_from('<h', rom.b(BLAST + 2 * em, 2))[0]
            ranks = []
            for r, arr in enumerate(CARVE):
                R = {}
                if recs: R['body'] = carve_list(arr, recs[0][0]); R['bodyN'] = recs[0][1]
                if len(recs) > 1: R['tail'] = carve_list(arr, recs[1][0]); R['tailN'] = recs[1][1]
                if shiny and large: R['shiny'] = carve_list(arr, shiny)
                if large and first >= 0 and last >= first:
                    lists = [break_list(i + 203 * r) for i in range(first, last + 1)]
                    R['capture'] = lists[0]; R['breaks'] = lists[1:]
                ranks.append(R)
            m['rew'] = ranks
            # names of the break lists from Kiranico where the low rank list is identical
            if first >= 0 and last > first:
                kn = []
                for j in range(len(ranks[0]['breaks'])):
                    hit = None
                    for r, rk in enumerate(('Low', 'High', 'G')):
                        mine = sorted((I[i].strip(), q, c) for i, q, c in ranks[r]['breaks'][j])
                        hit = hit or next((meth for (k2, meth), v in kz[1].items() if k2 == rk and meth.startswith('Break') and v == mine), None)
                    kn.append(hit)
                m['breakKn'] = kn
        out.append(m)
    json.dump(out, open(os.path.join(OUT, 'monsters.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
    print(len(out), 'monsters,', sum(1 for m in out if m['large']), 'large')


if __name__ == '__main__':
    main()
