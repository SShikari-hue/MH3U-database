"""Farm and Fishing Fleet of MH3U -> data/farmfleet.json
code.bin (as mhtri-to-3u/tools/gen_farm_fleet.py): 0xbfffc8 u32[8] = 4 farm goods lists (u16 item, u16 price in
Resources, ending with item 0; fields, shrooms, honey, insects) and 4 lists of the items that boost them (u16);
0xb9a944: 12 voyages x {u8 level, u8 days, u16 cost in Resources} (fishing 0-3, treasure 4-7, hunting 8-11).
Names from lobby/Shop GMD: farm sections 266-269, voyage kinds 232-234, voyages 235-245 with descriptions 248-258.
Hauls (func 0x60b424): list pointer 0xb9a974[voyage*2 + f], f = phase check 0x5e0214(0x1f): village story
phase 31 reached (its progress flag 0x48 set, progress.phase_flags);
rows of 6 bytes (u16 item, u16 quantity, u8 weight of 100, pad) ending with item 0; a voyage draws 4 times
(rand % 100 against the running weights), the day's forecast can make it 3, 5 or 6."""
import json, os, struct
import rom

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'farmfleet.json')
S = lambda i: rom.texts('Shop', i, sub='GUI/font/lobby')
ptrs = [rom.u32(0xbfffc8 + 4 * i) for i in range(8)]


def lst(a, w):
    out = []
    while rom.u16(a):
        out.append(list(struct.unpack_from('<HH', rom.b(a, 4))) if w == 4 else rom.u16(a)); a += w
    return out


farm = {'sections': [{'n': S(266 + i), 'goods': lst(ptrs[i], 4), 'boost': lst(ptrs[4 + i], 2)} for i in range(4)]}
kinds = ['fish', 'treasure', 'hunt']
voy = []
for i in range(11):
    lv, days, cost = struct.unpack_from('<BBH', rom.b(0xb9a944 + 4 * i, 4))
    tabs = []
    for f in (0, 1):
        a, rows = rom.u32(0xb9a974 + 8 * i + 4 * f), []
        while rom.u16(a):
            it, q = struct.unpack_from('<HH', rom.b(a, 4)); rows.append([it, q, rom.u8(a + 4)]); a += 6
        tabs.append(rows)
    v = {'id': i, 'kind': kinds[min(i // 4, 2)], 'lv': lv, 'days': days, 'cost': cost, 'n': S(235 + i), 'd': S(248 + i), 'lot': tabs[0]}
    if tabs[1] != tabs[0]: v['lot2'] = tabs[1]
    voy.append(v)
# forecasts: 2 rows of 8 u16 weights {count 8, ptr} at 0xb9a9d4 (1-2 boats, 3 boats: the same values and order as
# Tri's lb_farm_grade_rows); sayings Shop 223-230. Effects 0/1/2/3/5 checked in the haul code 0x60b424 (3 = boat level +1 for the catch, 0x60b6f0), 4 = one day less in 0x5f9df4 (Power Paddle 0x14b -1, Perfect Paddle 0x153 -2, min 1), 7 = hunting voyages selectable with the boat idle (0x601238, 0x5fa524).
rows = [struct.unpack('<8H', rom.b(rom.u32(0xb9a9d4 + 8 * k + 4), 16)) for k in (0, 1)]
assert all(rom.u32(0xb9a9d4 + 8 * k) == 8 for k in (0, 1)) and all(sum(r) == 100 for r in rows)
forecasts = [{'t': S(223 + g), 'w': [rows[0][g], rows[1][g]]} for g in range(8)]
json.dump({'farm': farm, 'fleet': {'voyages': voy, 'aids': [], 'forecasts': forecasts, 'laterPhase': 0x1f}}, open(OUT, 'w'), ensure_ascii=False, separators=(',', ':'))
print([len(s['goods']) for s in farm['sections']], len(voy))
