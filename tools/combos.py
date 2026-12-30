"""Combinations of MH3U -> data/combos.json
code.bin (lookup func 0x57af8c): index 0xb91ce2 of 4-byte rows (u16 lower item id A, u8 count, u8 first recipe),
ends with 0xFFFF; recipes 0xb91762 of 8 bytes: s16 item B, u16 result, u8 rate class, u8 quantity class,
u8 recipe number, u8 flags. Rate = byte table 0xb9170e[rate class] (95 90 75 65 55 100 ...); quantity class q:
pointer 0xb91720[q] -> u8 lowest quantity then the chance of each quantity, 0xb9174c[q] = highest quantity
(the menu prints lowest-highest, func 0x57b6c4). The menu order is the pair list
0xb91e2e (176 u16 pairs, read by 0x57b6a8 / 0x57b768)."""
import json, os, struct
import rom

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'combos.json')
rec = {}
o = 0xb91ce2
while True:
    a, n, st = struct.unpack_from('<HBB', rom.b(o, 4)); o += 4
    if a == 0xFFFF: break
    for k in range(n):
        r = rom.b(0xb91762 + 8 * (st + k), 8)
        b, res = struct.unpack_from('<hH', r)
        rec[(a, b)] = (res, r[4], r[5], r[6], r[7])
pairs = [struct.unpack_from('<HH', rom.b(0xb91e2e + 4 * i, 4)) for i in range(176)]
out = []
for i, (x, y) in enumerate(pairs):
    key = (min(x, y), max(x, y))
    res, rc, qc, num, fl = rec[key]
    lst = rom.u32(0xb91720 + 4 * qc)
    lo, hi = rom.u8(lst), rom.u8(0xb9174c + qc)        # the menu shows lo-hi (0x57b6c4)
    w = list(rom.b(lst + 1, hi - lo))                    # chance of lo, lo+1, ...; the last quantity gets the rest
    w.append(100 - sum(w))
    out.append({'n': i + 1, 'a': x, 'b': y, 'r': res, 'rate': rom.u8(0xb9170e + rc), 'min': lo, 'max': hi,
                'dist': w, 'flags': fl})
json.dump(out, open(OUT, 'w'), separators=(',', ':'))
print(len(out), out[:3])
