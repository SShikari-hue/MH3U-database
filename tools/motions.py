"""Blademaster damage data for the monster page's "Best weapons" tab (as MHTri-database's tools/disc/motions.js),
read from the MH3U USA code.bin.

Attack records: 32 bytes (Tri's 0x1A-byte records with two bytes of padding after +8): +0x04 s16 motion value,
  +0x0C u16 mask (1 = blunt only: cut / impact 0 / 100), +0x18 s8 stun (KO) build-up (negative: only a draw attack
  with Punishing Draw stuns, by its absolute value: Pl_attack_set_sub 0x9009ec, skill 0xC9). The tables keep Tri's
  record numbers (record by record the same moves; 3U changed some values), pointers next to each class's code:
  GS 0xc88644, SnS 0xc8d8d8, Hammer 0xc81f90, Lance 0xc842b0, LS 0xc930f8, SwAxe 0xc76f6c.
Cut / impact percentage by class 0xba4644 (hit rate setter 0x8f2d50); Great Sword cut percentage by charge level
  0xc88628; sharpness multipliers raw 0xc405dc, element 0xc405f8, status 0xc40614 (red .. purple; read by the hit code
  0x983ce4).
Pl_attack_set_sub (0x9009ec): Long Sword spirit gauge level 1 / 2 / 3 -> motion value x1.05 / x1.1 / x1.2; Switch Axe
  power phial (phial kind 0, 0x8f30d4) -> motion value x1.2, element phial -> element x1.25; critical x1.25 when the
  affinity roll succeeds, x0.75 on a negative one; Critical Draw +100 affinity; Sword and Shield (class 1): element and
  status x0.7; Great Sword (0x919348): element x the charge level's rate 0xc89dc4 {1, 1.2, 1.5, 2}.
Affinity (0x917f90): weapon + Critical Eye +10 / +20 / +30, -5 / -10 / -15 (skills 25-30); no sharpness bonus (Tri's
  +5 / +10 / +15 on blue / white / purple is not in 3U)."""
import json, os, struct
import rom

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'motions.json')
f32s = lambda a, n: [round(x, 4) for x in struct.unpack('<%df' % n, rom.b(a, 4 * n))]
issues = []
def check(c, what):
    if not c: issues.append(what)

sharpRaw, sharpEl, sharpSt = f32s(0xc405dc, 7), f32s(0xc405f8, 7), f32s(0xc40614, 7)
check(sharpRaw == [0.5, 0.75, 1, 1.05, 1.2, 1.32, 1.45] and sharpEl[6] == 1.2, 'sharpness tables')
rates = lambda cls: list(rom.b(0xba4644 + 2 * cls, 2))
check(rates(0) == [100, 0] and rates(3) == [100, 72], 'cut / impact rates')
charge = list(rom.b(0xc88628, 4))
check(charge == [100, 110, 120, 130], 'GS charge rates')
gsEl = f32s(0xc89dc4, 4)
check(gsEl == [1, 1.2, 1.5, 2], 'GS charge element rates')
F = lambda a: round(struct.unpack('<f', rom.b(a, 4))[0], 4)
consts = {'crit': F(0x90138c), 'critNeg': F(0x901394), 'spirit': [1, F(0x901384), F(0x901388), F(0x901380)],
          'phial': F(0x901380), 'phialEl': F(0x90138c), 'snsEl': F(0x90139c), 'gsEl': gsEl,
          # skills on the true attack (fn_80270018 in Tri): the same numbers in 3U
          'adrenaline': F(0x907f5c), 'worry': F(0x907eb8), 'fortify': [1, F(0x907ea8), F(0x907ea4)]}
# MH3U true attack 0x907b24: Adrenaline / Wrath Awoken x1.3 (0x907ef0), Worrywart x0.7 (0x907e68), Fortify x1.1 / x1.2
# (0x907d78), cap 750 after + 0.9 (0x907efc)
check(consts['crit'] == 1.25 and consts['critNeg'] == 0.75 and consts['spirit'] == [1, 1.05, 1.1, 1.2] and consts['snsEl'] == 0.7, 'attack constants')

TABLES = {'GS': (0xc88644, 0), 'SnS': (0xc8d8d8, 1), 'Hammer': (0xc81f90, 2), 'Lance': (0xc842b0, 3), 'LS': (0xc930f8, 7), 'SwAxe': (0xc76f6c, 8)}
for k, (a, _) in TABLES.items():
    check(rom.b(a, 32) == bytes(32), k + ' record 0')
check(rom.s16(0xc88644 + 32 + 4) == 48 and rom.s16(0xc842b0 + 32 + 4) == 20, 'hit tables')
def rec(k, r):
    a = TABLES[k][0] + 32 * r
    return {'mv': rom.s16(a + 4), 'blunt': rom.u16(a + 0xC) == 1, 'ko': rom.s8(a + 0x18)}
# [name key, level, record, underwater, inputs] (Tri's moves, Classic Controller inputs)
MOVES = {
    'GS': [['vslash', 0, 1, 0, 'X{h} → {r}'], ['vslash', 1, 8, 0, 'X{h} → {r}'], ['vslash', 2, 9, 0, 'X{h} → {r}'], ['vslash', 3, 10, 0, 'X{h} → {r}'], ['combo', 0, 3, 0, 'A'], ['combo', 0, 2, 0, 'X+A'], ['follow', 0, 11, 0, 'X{h} → {r} → X'], ['charged2', 0, 12, 0, 'X{h} → {r} → X → X{h} → {r}'], ['charged2', 1, 14, 0, 'X{h} → {r} → X → X{h} → {r}'], ['charged2', 2, 15, 0, 'X{h} → {r} → X → X{h} → {r}'], ['charged2', 3, 16, 0, 'X{h} → {r} → X → X{h} → {r}']],
    'SnS': [['combo', 1, 1, 0, 'X'], ['combo', 2, 2, 0, 'X → X'], ['shield', 0, 3, 0, 'X → X → X'], ['combo', 3, 4, 0, 'X → X → X'], ['second', 0, 6, 0, 'A'], ['second', 0, 8, 0, 'A → A'], ['double', 0, 5, 0, 'X+A'], ['spin', 0, 7, 0, 'X{s}'], ['shield', 0, 9, 0, 'A{s}'], ['shield', 0, 10, 0, 'A{s} → A'], ['single', 0, 13, 0, 'A{s} → X{b}'],
            ['combo', 1, 14, 1, 'X'], ['combo', 2, 15, 1, 'X+A → X'], ['combo', 3, 16, 1, 'X+A → X → X'], ['double', 0, 18, 1, 'X+A'], ['double', 0, 18, 1, 'A'], ['single', 0, 19, 1, 'A{s}'], ['finish', 0, 21, 1, 'X+A → X{b}'], ['rising', 0, 17, 1, 'X+A → X{b} ({m})']],
    'Hammer': [['combo', 0, 1, 0, 'A'], ['combo', 0, 2, 0, 'X'], ['combo', 0, 3, 0, 'X → X'], ['combo', 0, 4, 0, 'X → X → X'], ['combo', 0, 3, 0, 'A → X'], ['charge', 1, 6, 0, 'R{h} → {r}'], ['charge', 2, 14, 0, 'R{h} → {r}'], ['super1', 0, 3, 0, 'R{h} → {r}'], ['chargem', 1, 6, 0, 'R{h} + {m} → {r}'], ['chargem', 2, 14, 0, 'R{h} + {m} → {r}'], ['spinhit', 0, 11, 0, 'R{h} + {m} → {r}'], ['spinend', 0, 13, 0, 'R{h} + {m} → {r}'], ['afterspin', 0, 15, 0, 'R{h} + {m} → {r} → X'], ['single', 0, 1, 0, 'R{h} → {r} → X'],
               ['combo', 0, 2, 1, 'A → X']],
    'Lance': [['mid', 1, 1, 0, 'X'], ['high', 1, 2, 0, 'A'], ['high', 2, 4, 0, 'A → A'], ['high', 3, 3, 0, 'A → A → A'], ['mid', 2, 15, 0, 'A → X'], ['mid', 3, 5, 0, 'A → A → X'], ['sweep', 0, 6, 0, 'X+A'], ['counter', 0, 12, 0, 'A → R{h} + A → {r}']],
    'LS': [['vslash', 0, 1, 0, 'X'], ['combo', 0, 4, 0, 'X → X'], ['thrust', 0, 2, 0, 'A'], ['combo', 0, 7, 0, 'X+A'], ['combo', 0, 5, 0, 'A → X'], ['combo', 0, 3, 0, 'R → X'], ['combo', 0, 6, 0, 'R → R → X'], ['spirit', 1, 8, 0, 'R'], ['spirit', 2, 10, 0, 'R → R'], ['spirit3', 1, 11, 0, 'R → R → R'], ['spirit3', 2, 12, 0, 'R → R → R'], ['spirit3', 3, 13, 0, 'R → R → R'], ['round', 0, 21, 0, 'R → R → R → R'], ['fade', 0, 16, 0, 'R → X+A{s}'], ['spiritx', 0, 9, 0, 'R']],
    'SwAxe': [['three', 0, 1, 0, 'X'], ['combo', 0, 4, 0, 'X{s}'], ['combo', 0, 2, 0, 'A'], ['combo', 0, 3, 0, 'A → X'], ['finish', 0, 5, 0, 'A → X → X'], ['morph', 0, 9, 0, 'X{s} → R'], ['charged', 0, 10, 0, 'X{s} → R → X+A'], ['combo', 0, 15, 0, 'X{s} → R → X']],
}
# records armed without element (shield bashes, a Great Sword nudge): as in Tri
NO_ELEM = {'SnS': [3, 9, 10, 20], 'Lance': [14], 'GS': [13]}
out = {'sharpRaw': sharpRaw, 'sharpEl': sharpEl, 'sharpSt': sharpSt, 'sharpAff': [0] * 7, 'charge': charge, 'consts': consts, 'classes': {}}
for k, (a, cls) in TABLES.items():
    cut, blunt = rates(cls)
    out['classes'][k] = {'cut': cut, 'blunt': blunt, 'moves': [[n, lv, rec(k, r)['mv'], uw, seq, 1 if rec(k, r)['blunt'] else 0, rec(k, r)['ko'], 0 if r in NO_ELEM.get(k, []) else 1]
                                                          for n, lv, r, uw, seq in MOVES[k]]}
    check(all(m[2] > 0 for m in out['classes'][k]['moves']), k + ' motion values')
# MH3U's new blademaster classes: no move names from a decompilation yet, so every attack record is listed by number
# (Dual Blades 0xc95a1c, class 11; Hunting Horn 0xc90ea8, class 12, records 19-36 underwater; Gunlance 0xc7edd0,
# class 9, records 12-22 underwater), each with its motion value. Dual Blades: element x0.7 (0x919d74).
NEW = {'DB': (0xc95a1c, 11, 79, 0), 'HH': (0xc90ea8, 12, 36, 18), 'GL': (0xc7edd0, 9, 22, 11)}
# inputs of the records, observed in the running game (sandbox, breakpoint on Pl_attack_set_sub 0x9009ec, 2026-12-25);
# labels describe the button chain, they are not official move names. Records not listed were not reached.
LABELS = {
  'DB': {1: 'X', 9: 'X → X', 2: 'X → X → X', 3: 'X → X → X → X', 27: 'A', 28: 'A → A', 15: 'A → A → A (hit 1; also in Demon mode)',
         16: 'A → A → A (hit 2)', 17: 'A → A → A (hit 3)', 7: 'X+A (hit 1)', 10: 'X+A (hit 2)', 11: 'X+A (hit 3)',
         12: 'X+A (hit 4)', 4: 'Demon mode: X', 5: 'Demon mode: X → X (hit 1)', 6: 'Demon mode: X → X (hit 2)',
         31: 'Demon mode: X → X → X (hit 1)', 32: 'Demon mode: X → X → X (hit 2)', 33: 'Demon mode: X → X → X (hit 3)',
         34: 'Demon mode: X → X → X (hit 4)', 35: 'Demon mode: X → X → X (hit 5)', 36: 'Demon mode: X → X → X (hit 6)',
         37: 'Demon mode: A (hit 1)', 38: 'Demon mode: A (hit 2)', 39: 'Demon mode: A → A',
         21: 'Demon mode: X+A, Demon Dance (first hit)', 22: 'Demon mode: X+A, Demon Dance (repeated hits)',
         23: 'Demon mode: X+A, Demon Dance (repeated hits)', 13: 'Demon mode: X+A, Demon Dance (finisher 1)',
         14: 'Demon mode: X+A, Demon Dance (finisher 2)'},
  'HH': {1: 'X → X (also stick forward + X)', 2: 'X', 4: 'A', 3: 'A → A', 6: 'X+A', 5: 'X+A → X+A (first hit)', 15: 'R (recital)', 16: 'R after X+A (recital)'},
  'GL': {1: 'X (also X → X)', 11: 'X → X → X', 4: 'X+A', 5: 'Stick forward + X'}}
for k, (a, cls, n, land) in NEW.items():
    TABLES[k] = (a, cls)
    check(rom.b(a, 32) == bytes(32), k + ' record 0')
    cut, blunt = rates(cls)
    mv = []
    for r in range(1, n + 1):
        x = rec(k, r)
        lab = LABELS.get(k, {}).get(r - land if land and r > land else r, '')
        # Dual Blades: record +0x15 = the blade (1: collider 3 = joint 12, the first element; 0: the second element),
        # read by 0x919d74 through the attack's collider list (0xc95820); checked in the sandbox with Dichotomy 2026-12-29
        if x['mv'] > 0: mv.append(['rec', r, x['mv'], 1 if land and r > land else 0, lab, 1 if x['blunt'] else 0, x['ko'], 1]
                                  + ([rom.u8(a + 32 * r + 0x15)] if k == 'DB' else []))
    out['classes'][k] = {'cut': cut, 'blunt': blunt, 'moves': mv}
check(rom.s16(0xc90ea8 + 32 + 4) == 33 and rom.s16(0xc7edd0 + 32 * 8 + 4) == 200, 'DB / HH / GL tables')
# Gunlance shells (updateAttackMul 0x9ea3d0): fixed damage + fire damage by the weapon's shell value v (+0x15:
# v % 3 = Normal / Wide / Long, v // 3 = level) from 0xc9ea38 (2 bytes a shell value); Wyvern's Fire (attack kind 3) by
# level from 0xc9ea56; a charged shell x1.2 (Wide x1.45, 0x9ea4c8); Full Burst x 0xc9ea60 by type; Artillery Novice /
# Expert x1.1 / x1.2 (0x9ea524, 0x9ea560).
shell = {'tbl': [list(rom.b(0xc9ea38 + 2 * i, 2)) for i in range(15)], 'wf': [list(rom.b(0xc9ea56 + 2 * i, 2)) for i in range(5)],
         'charge': [F(0x9ea40c + 8 + 0x1d8), F(0x9ea4c8 + 8 + 0x128), F(0x9ea40c + 8 + 0x1d8)],
         'burst': f32s(0xc9ea60, 3), 'art': [1, F(0x9ea524 + 8 + 0xd4), F(0x9ea40c + 8 + 0x1d8)]}
check(shell['tbl'][0] == [10, 4] and shell['tbl'][14] == [36, 18] and shell['wf'][0] == [30, 10], 'GL shell tables')
check(shell['charge'] == [1.2, 1.45, 1.2] and shell['burst'] == [1.1, 0.9, 1.0] and shell['art'] == [1, 1.1, 1.2], 'GL shell rates')
check(rom.u32(0x9ea51c) == 0xe1a00006 and rom.u32(0x9ea518) == 0xe3a010d7, 'Artillery check site')
check(rom.u32(0x9ea568) == 0xe3a0102b, 'Felyne Bombardier check site')
out['shell'] = shell
out['classes']['GL']['moves'] += [[n, 0, 0, 0, '', 0, 0, 0] for n in ('shell', 'shellc', 'burst', 'wfire')]
consts['dbEl'] = F(0x919f48)
consts['dbDemon'] = F(0x919f38)   # 0x919d74: in demon mode the motion value x1.15, truncated
check(consts['dbDemon'] == 1.15, 'DB demon mode rate')
check(consts['dbEl'] == 0.7, 'DB element rate')
check(consts['adrenaline'] == 1.3 and consts['worry'] == 0.7 and consts['fortify'] == [1, 1.1, 1.2] and rom.u32(0x907f6c) == 0x443b8000 and rom.u32(0x907f68) == 0x3f666666, 'true attack constants')
if issues: raise SystemExit('checks failed: ' + ', '.join(issues))
json.dump(out, open(OUT, 'w'), ensure_ascii=False)
print('motions', ', '.join('%s %d' % (k, len(c['moves'])) for k, c in out['classes'].items()))
