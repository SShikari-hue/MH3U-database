"""Moga Woods hunting targets of MH3U -> data/mogawoods.json

Texts: lobby/Facility GMD rows 926-965 (one description per target, with its spoils).
Small monsters: 6-byte rows at 0xb02046 (u16 monster, u16 Resources per kill, u16 text), ending with monster 0.
Large monsters: 8-byte rows at 0xb0209a (u16 monster, u16 Resources when slain, u16 Resources when captured, u16 text)
(same rows as Tri's hunt pay, which follow the village buyer's price rows there too).
Availability (lookups 0x60894c small / 0x6088a8 large): 6-byte rows at 0xb0217a / 0xb021ce
(u16 monster, u16 condition, u16 mask). The list builder 0x5eceb0 copies a target into the save's first list when
mask bit 0 is set and into the second when bit 1 is set. The availability check 0x5f6960 reads the condition as a
story phase (0x5e0214, as in the shops) when the mask is 3, else as a progress flag (isFlag 0x99889c, save bitfield
0x5E46). Flags 0x302-0x31C are set when one village quest is completed (progress.moga_quests: 0x636778);
flag 0x1F is the one that opens village story phase 12 (progress.flag_phase)."""
import json, os, struct
import rom, progress, glob
from quests import QDIR

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'mogawoods.json')
ST = json.load(open(os.path.expanduser('~/Progetti/mhtri-to-3u/tri2u3/data/story_tables.json')))
F = lambda i: rom.texts('Facility', i, sub='GUI/font/lobby')


def keys_for(c):
    if c <= 0 or c >= 256: return []
    if c < 49: return ST['case_q'].get(str(c - 1 - 5), [])
    return ST['pcase'].get(str(c - 1), [])


def avail(a):
    out = {}
    while True:
        m, c, mask = struct.unpack_from('<3H', rom.b(a, 6)); a += 6
        if not m: return out
        out[m] = (c, mask)


sa, la = avail(0xb0217a), avail(0xb021ce)
MQ = progress.moga_quests(sorted(int(os.path.basename(f)[2:7]) for f in glob.glob(os.path.join(QDIR, 'q_*.quest'))))
FP = progress.flag_phase()


def why(e):
    if e['flag']:
        if e['c'] in MQ: e['q'] = MQ[e['c']]
        elif e['c'] in FP: e['phase'] = FP[e['c']]
    return e
small, large = [], []
a = 0xb02046
while True:
    m, pt, t = struct.unpack_from('<3H', rom.b(a, 6)); a += 6
    if not m: break
    c, mask = sa.get(m, (0, 0))
    small.append(why({'em': m, 'pt': pt, 'd': F(t), 'c': c, 'mask': mask, 'flag': mask != 3, 'keys': keys_for(c) if mask == 3 else []}))
a = 0xb0209a
while True:
    m, lo, hi, t = struct.unpack_from('<4H', rom.b(a, 8)); a += 8
    if not m: break
    c, mask = la.get(m, (0, 0))
    large.append(why({'em': m, 'lo': lo, 'hi': hi, 'd': F(t), 'c': c, 'mask': mask, 'flag': mask != 3, 'keys': keys_for(c) if mask == 3 else []}))
json.dump({'small': small, 'large': large}, open(OUT, 'w'), ensure_ascii=False, separators=(',', ':'))
print(len(small), len(large))
