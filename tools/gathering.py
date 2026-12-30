"""Gathering points of MH3U -> data/gathering.json

romfs pop/mMMM_VVVVVV_{f,r,c}_pop.pop (XFS, tools/xfs.py), loaded by sPop (f: func 0x5462b0, r: 0x5464d8):
  VVVVVV = 2 x the quest's rank class (0x62a9a0: 0 low, 1 high, 2 G -> 000000 / 000002 / 000004; 1 and 3 are the
  free hunts). f = fixed points: area, param_pick_type[4] = list numbers, param_pick_cnt / param_abs_cnt.
  r = random points: groups with several spots (point[]) and pops (num = chance %, data_no = list, pick_cnt).
Lists: sPop table 1 (per map pointer array at 0xc17a54[map], entry 0 empty) of lists of (u16 weight, u16 item)
ending with 0xFFFF; the list numbers of all three ranks index this table (the high-rank / G numbers are the last
ones). Kind: random points carry pick_type (0 gathering, 3 mining, 4 bug catching; model 6/7 = bone pile); a fixed
point can hold up to 4 lists, one per action, typed by the byte array sPop table 4 (0xc17af8[map]: 4 bug
catching, 3 mining, 0 other). Maps 1-5 (Deserted Island .. Volcano).
Stages 6-14 (pop file numbers) take their lists from sPop table 0 (0xc17a18[stage]): its list counts equal the
highest list number in each stage's pop files (Misty Peaks 65, arenas 9...), table 1's do not. Table 0 has no kind
array, so there the kind is read from the items (ores/stones = mining, bugs = bug catching, bones = bone pile).
Stage -> quest map (QuestMap text index): the u16 table at 0xb0856c maps quest map -> stage (Misty Peaks 13 -> 12);
its pairs agree with each stage's lists (Great Desert = cannon/ballista ammo, Ruins = underwater ballista, arenas =
arena supplies).
Fishing (func 0x1e2230, called by 0x628458 for the stage's spots at 0xbeae28[stage]): stage + area pick a group of
3 table pointers (0xc4bfdc..0xc4c03c), the rank class (0x62a9a0: 0 low, 1 high, 2 G) picks the table; a table is
{u32 weight, u32 item} pairs ended by a single u32 0xFF (the reader 0x1e028c draws by weight). Special baits
(uEffect048, switch on bait item - 150 at 0x1dff9c): with no special bait the spot's own table is used; a special bait
picks one of the tables at 0xc4bf0c..0xc4bfc0 by stage and area (BAIT below, transcribed from the branches), and
where it has no branch it gets 0xc4bf00, {100, nothing}. Burst Bait in Deserted Island area 12 needs the free hunt
(Moga Woods, flag +8 = 1) and Goldenfish Bait there a quest, so only the latter is listed.
"""
import json, os, struct
import rom, xfs

POP = os.path.join(rom.ROM, 'romfs', 'pop')
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'gathering.json')
KIND = {4: 'bug', 3: 'mine'}


I = rom.text('Item00')


def guess_kind(lot):
    names = [I[it] for it, _, _ in lot]
    if any('Ore' in n or 'rystal' in n or n in ('Stone', 'Whetstone') for n in names): return 'mine'
    if any('bug' in n.lower() or n in ('Insect Husk', 'Royal Rhino', 'King Scarab', 'Emperor Hopper', 'Flutterfly',
                                       'Rare Scarab', 'Hercudrome', 'Snakebee Larva') for n in names): return 'bug'
    if any('Bone' in n or 'Skull' in n for n in names): return 'bone'
    return 'hand'


def lists(m):
    if m >= 6: return lists0(m)
    arr = rom.u32(0xc17a54 + 4 * m); kinds = rom.u32(0xc17af8 + 4 * m)
    out, k = {}, 1
    while 0xc17000 <= rom.u32(arr + 4 * k) < 0xc1d000:
        q, L = rom.u32(arr + 4 * k), []
        while True:
            w, it = struct.unpack_from('<HH', rom.b(q, 4))
            if w == 0xFFFF: break
            L.append([it, 1, w]); q += 4
        out[k] = (KIND.get(rom.u8(kinds + k), 'hand'), L); k += 1
    return out


def lists0(m):
    arr, out, k = rom.u32(0xc17a18 + 4 * m), {}, 1
    while 0xc17000 <= rom.u32(arr + 4 * k) < 0xc1d000:
        q, L = rom.u32(arr + 4 * k), []
        while True:
            w, it = struct.unpack_from('<HH', rom.b(q, 4))
            if w == 0xFFFF: break
            L.append([it, 1, w]); q += 4
        out[k] = (guess_kind(L), L); k += 1
    return out


QM = {}
for qm in range(1, 18):
    st = rom.u16(0xb0856c + 2 * qm)
    if st and st not in QM: QM[st] = qm

# Moga Woods (free hunt on Deserted Island): pop variants 000001 / 000003 (2 x rank class + 1), lists of table 1.
# Its fishing (0x1e22cc): areas 0 / 12 take 0xc4bd44 / 0xc4bd4c, entry [byte +0xED of 0xc42554 == 15]; entry 0 is
# used here (entry 1 differs only in area 12: Small Goldenfish 12 / Mystic Narwhal 10 instead of 18 / 4).
_mw = rom.texts('HNote', 198)
FREE_N = {'free': _mw, 'free2': _mw}   # rank class 0 / 1
FREE_FISH = {0: 0xc4bd44, 12: 0xc4bd4c}
FISH = {(1, 0): 0xc4bfdc, (1, 12): 0xc4bfe8, (2, 9): 0xc4bff4, (3, 0): 0xc4c000, (3, 3): 0xc4c00c, (4, 0): 0xc4c018,
        (5, 6): 0xc4c024, (12, 6): 0xc4c030, (12, 7): 0xc4c03c}


BAIT = {150: {(1, 0): 0xc4bf0c, (1, 12): 0xc4bf0c, (2, 9): 0xc4bf0c, (3, 0): 0xc4bf0c, (4, 0): 0xc4bf0c, (12, 7): 0xc4bf0c},
        151: {(1, 12): 0xc4bf48, (2, 9): 0xc4bf48, (3, 0): 0xc4bf48, (3, 3): 0xc4bf48, (5, 6): 0xc4bf48, (12, 6): 0xc4bf48},
        152: {(1, 0): 0xc4bf20, (1, 12): 0xc4bf34, (4, 0): 0xc4bf34, (5, 6): 0xc4bf20, (12, 6): 0xc4bf34, (12, 7): 0xc4bf34},
        154: {(1, 12): 0xc4bf5c, (2, 9): 0xc4bf5c, (3, 3): 0xc4bf5c, (12, 6): 0xc4bf5c},
        155: {(2, 9): 0xc4bf68, (3, 0): 0xc4bf90, (3, 3): 0xc4bfc0, (4, 0): 0xc4bf7c, (5, 6): 0xc4bfac}}


def fish_table(a):
    out = []
    while rom.u32(a) != 0xFF:
        out.append([rom.u32(a + 4), 1, rom.u32(a)]); a += 8
    return out


res = []
for m in range(1, 15):
    L = lists(m)
    sets = []
    for var, key in (('000000', 'lr'), ('000002', 'hr'), ('000004', 'g')) + ((('000001', 'free'), ('000003', 'free2')) if m == 1 else ()):
        areas = {}
        if not os.path.exists(os.path.join(POP, 'm%03d_%s_f_pop.pop' % (m, var))): continue
        f = xfs.read(os.path.join(POP, 'm%03d_%s_f_pop.pop' % (m, var)))['PopEditData']['mpArray']
        for p in f:
            if not p['flag']: continue
            nos = [x for x in p['param_pick_type'] if x]
            for j, n in enumerate(nos):
                if n not in L: continue
                kd, lot = L[n]
                areas.setdefault(p['area'], []).append({'t': kd, 'g': p['param_pick_cnt'], 'lot': lot})
        r = xfs.read(os.path.join(POP, 'm%03d_%s_r_pop.pop' % (m, var)))['PopEditData']['mpArray']
        for g in r:
            if not g['flag'] & 1: continue
            spots = sum(1 for s in g['point'] if s['flag'])
            for pp in g['pop']:
                if not pp['flag'] or pp['data_no'] not in L: continue
                lot = L[pp['data_no']][1]
                kd = {3: 'mine', 4: 'bug'}.get(pp['pick_type'], 'bone' if pp['model_type'] in (6, 7) else 'hand')
                if m >= 6 and kd == 'hand': kd = L[pp['data_no']][0]
                areas.setdefault(g['area'], []).append({'t': kd, 'g': pp['pick_cnt'], 'lot': lot, 'rnd': spots, 'pc': pp['num']})
        if key in FREE_N:
            for fa, grp in FREE_FISH.items():
                areas.setdefault(fa, []).append({'t': 'fish', 'g': 0, 'lot': fish_table(rom.u32(grp))})
                for bait, where in BAIT.items():   # the bait switch goes by stage and area; in the free hunt (flag
                    t = where.get((1, fa))          # +8 = 1) area 12 takes Burst Bait and not Goldenfish Bait
                    if fa == 12 and bait == 154: t = None
                    if fa == 12 and bait == 155: t = 0xc4bf68
                    if t: areas[fa].append({'t': 'fish', 'g': 0, 'bait': bait, 'lot': fish_table(t)})
        for (st, fa), grp in (FISH.items() if key not in FREE_N else ()):
            if st == m:
                lot = fish_table(rom.u32(grp + 4 * ('lr', 'hr', 'g').index(key)))
                if not any(it for it, _, _ in lot): continue
                areas.setdefault(fa, []).append({'t': 'fish', 'g': 0, 'lot': lot})
                for bait, where in BAIT.items():
                    if (st, fa) in where:
                        areas[fa].append({'t': 'fish', 'g': 0, 'bait': bait, 'lot': fish_table(where[(st, fa)])})
        st_ = {'k': key, 'areas': [{'a': a, 'pts': pts} for a, pts in sorted(areas.items())]}
        if key in FREE_N: st_['n'] = FREE_N[key]
        sets.append(st_)
    if any(st['areas'] for st in sets): res.append({'map': QM[m], 'stage': m, 'sets': sets})
json.dump(res, open(OUT, 'w'), separators=(',', ':'))
print({g['map']: {s['k']: sum(len(a['pts']) for a in s['areas']) for s in g['sets']} for g in res})
