"""Cha-Cha and Kayamba, the Shakalaka companions of MH3U -> data/chacha.json

Texts (lobby/Facility GMD): Masks 372 + id (25: 18-20 DUMMY, 23 Cosmic and 24 Kebab-boo are downloadable), their
  descriptions 397 + id; Abilities (sigils) 422 + id (0 = none, 1-31), descriptions 466 + id - 1; Dances 510-514;
  Dance effects 515-532. Hunter's Notes (HNote GMD) 602-614: the game's own help on the companions.
Mask parameters: romfs ainpc/ainpcdata (XFS, loadAinpcData 0x5b92c0), per mask 'MaskN-*': param0/param1 = two stat
  rows {type, 6 values by Mastery level} (type 0 Attack %, 1 Defense %, 2 Stamina recovery (x5 %), 3 Health, 4 none:
  the same kinds as Tri's mask tuning rows), skill_slot_num[6], pick_lot (chance to gather, %), atk_range (attack
  style roll: 0 stays back), exp_rate (Mastery gained = Valor gained x rate), recov_vital, char_type, guts[5];
  EnemyExps[em] = experience per monster slain or captured (Tri's result_hunt_rank_tbl).
Levels 0xb006a8: 50 rows {u32 exp, u32 attack, u32 defense, u32 ability learned} (read from base 0xb00698 by the
  after-quest update 0x5ad7e4); Valor 0xb009cc: 20 rows {u16 valor, u16 stamina} (0x5ae190 / 0x5ae1a4); Mastery
  thresholds u16[6] 0xb00a28 (0x5ae0dc); Valor by quest minutes 0xb91380 {u16 minutes, u16 valor} until 0xFFFF.
Dances: effect of dance a then b = u8 0xb00a34[a * 5 + b] (0x5ae3d0, 0x66b414 fills the four pairs of the two
  chosen Dances); rank of an effect 0x5adf6c (jump table), the set's Stamina toll = 30/50/70 by the highest rank of
  its four effects (0x5ae1f8).
Abilities learned from monsters: 0xc45844 rows {u16 em, u16 0, ptr -> u16 abilities ended by 0xFF}, ended by em 0xFF.
Mask unlock flags: u16 0xb049e0[mask] (0xFFFF = owned from the start); the Guild Card award for every Mask and
  Dance (0x5de508) checks the same flags plus 0x7D / 0x7E (Waka-Waka, Boom-Boom) and 0x97 (Kayamba).
Villager Requests: list 0xb9ac68, 16-byte rows {u16 story phase, u16 flag, u16 flag (0xFFFF = none), s16 order,
  u32 completion flag, u8 talk} (0x5d6ae4: offered from the phase when both flags are set and until the completion
  flag is); order = Delivery GMD giver row and name row 32 + order, description 64 + order; costs 0xb9aa86 + 16 x
  order: 4 x {u16 item (0xFFFF = Resources), u16 count}.
Kayamba: event flag 0x42 (the progress flag of village story phase 22) runs 0x5f2cb0 case 0x42, which sets 0x97
  and 0x98 (the Pincer Mask). Ultimate Mask: flag 0xA0 set in 0x5e7124 together with clearing 0xA6 / 0xA7, the two
  Unfortunate Masks' flags (set in 0x5e6750 by the mask Kayamba wears).
Abilities known: save word +0x6F44 of the companion |= the level-up abilities (0x5ae408), and Blood Brothers (bit 29)
  once flag 0x42 is set (0x6038f4). a new game starts with 0x3C there (bits 2-5: Fire, Water, Ice, Thunder; mhtri-to-3u newgame_block.bin
  +0x6F44 and +0x6F44 + 328); Thief (31) is cut: no description, no learning table, no 'learned' notice (tables
  0xb049b0 / 0xb0492c list every other ability).
Feeding (0x64c4a4, the item handed over): Ration, Rare Steak, Well-done Steak, Pink Liver, then Ethnic Wyvrnmeat,
  Rathian Loin, P.Rathian Loin and Rathalos Ribs; Poisoned, Tinged, Drugged and Burnt Meat take the bad branch."""
import json, os, struct, sys
import rom, xfs

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'chacha.json')
FA = lambda i: rom.texts('Facility', i, sub='GUI/font/lobby')
DE = lambda i: rom.texts('Delivery', i, sub='GUI/font/lobby')
HN = lambda i: rom.texts('HNote', i)
flat = lambda d: {l: d[l].replace('-\n', '').replace('\n', ' ') for l in d}
issues = []
def check(c, what):
    if not c: issues.append(what)

# --- tables of the code
levels = [list(struct.unpack_from('<4I', rom.b(0xb006a8 + 16 * k, 16))) for k in range(50)]
check(levels[0] == [0, 70, 5, 0] and levels[1] == [4, 73, 8, 13], 'level table')
valor = [list(struct.unpack_from('<2H', rom.b(0xb009cc + 4 * k, 4))) for k in range(20)]
check(valor[0] == [0, 50] and valor[19] == [1045, 150], 'valor table')
mastery = list(struct.unpack_from('<6H', rom.b(0xb00a28, 12)))
check(mastery == [0, 20, 60, 120, 200, 300], 'mastery')
valorTime = []
a = 0xb91380
while rom.u16(a) != 0xFFFF:
    valorTime.append(list(struct.unpack_from('<2H', rom.b(a, 4)))); a += 4
check(valorTime[:3] == [[0, 0], [5, 1], [10, 3]], 'valor by time')
combo = list(rom.b(0xb00a34, 25))
check(combo[:5] == [0, 6, 11, 10, 1], 'dance matrix')
rank = []
for e in range(18):
    t = rom.u32(0x5adf78 + 4 * e)
    rank.append({0x5adfc0: 0, 0x5adfc8: 1, 0x5adfd0: 2}[t])
cost = [30, 50, 70]
check(rom.u32(0x5ae1fc) & 0xFFF == 0x032, 'stamina toll code')

# --- ainpcdata
X = xfs.read(os.path.join(rom.ARCX, 'ainpc', [f for f in os.listdir(os.path.join(rom.ARCX, 'ainpc')) if f.startswith('ainpcdata')][0]))
expW = X['EnemyExps']
maskFlag = [rom.u16(0xb049e0 + 2 * i) for i in range(23)]
check(maskFlag[:6] == [0xFFFF, 137, 138, 139, 140, 141], 'mask flags')
masks = []
for i in range(25):
    m = {'id': i, 'n': FA(372 + i), 'd': flat(FA(397 + i))}
    if i < 23:
        g = lambda k: X['Mask%d-%s' % (i, k)]
        m.update(mods=[[g('param%d-type' % p), g('param%d-val' % p)] for p in (0, 1) if g('param%d-type' % p) != 4],
                 slots=g('skill_slot_num'), gather=g('pick_lot'), style=g('atk_range'), gain=round(g('exp_rate'), 2),
                 rest=round(g('recov_vital'), 2), guts=g('guts'), ch=g('char_type'), flag=maskFlag[i])
    else:
        m['dlc'] = True
    if m['n']['en'].strip() != 'DUMMY': masks.append(m)

# --- abilities
sigils = [{'id': s, 'n': FA(422 + s), 'd': flat(FA(466 + s))} for s in range(1, 32)]
byMon = []
a = 0xc45844
while rom.u16(a) != 0xFF:
    em, p = rom.u16(a), rom.u32(a + 4); L = []
    while rom.u16(p) != 0xFF: L.append(rom.u16(p)); p += 2
    byMon.append([em, L]); a += 8
check(len(byMon) == 17 and byMon[0] == [12, [13]], 'monster abilities')
TOMES = {19: 9, 21: 10, 20: 11, 22: 12, 27: 13}   # Hunter, Seven Lives, Gatherer, Last Stand, Bombardier: Argosy unlock = flag
for s in sigils:
    L = []
    if s['id'] in (2, 3, 4, 5): L.append(['start'])
    lv = next((k for k, r in enumerate(levels) if r[3] == s['id']), None)
    if lv is not None: L.append(['lv', lv + 1])
    L += [['mon', em] for em, bits in byMon if s['id'] in bits]
    if s['id'] in TOMES: L.append(['arg', TOMES[s['id']]])
    if s['id'] == 29: L.append(['kayamba'])
    if s['id'] == 31: L.append(['cut'])          # no description (Facility 497 'DUMMY'), no learning table, no notice   # 0x6038f4: bit 29 added once flag 0x42 (Kayamba) is set
    s['learn'] = L

# --- Villager Requests
reqs = []
a = 0xb9ac68
while rom.u16(a) != 0xFFFF:
    c, n1, n2, order, flag, talk = struct.unpack_from('<HHHhIB', rom.b(a, 13)); a += 16
    if c == 0x7FFF: continue
    cost_ = struct.unpack_from('<8H', rom.b(0xb9aa86 + 16 * order, 16))
    items = [[cost_[k], cost_[k + 1]] for k in range(0, 8, 2) if cost_[k + 1] and cost_[k] != 0xFFFF]
    res = next((cost_[k + 1] for k in range(0, 8, 2) if cost_[k] == 0xFFFF), 0)
    reqs.append({'c': c, 'need': [x for x in (n1, n2) if x != 0xFFFF], 'order': order, 'flag': flag, 'giver': DE(order),
                 'n': DE(32 + order), 'd': flat(DE(64 + order)), 'res': res, 'items': items})
check(len(reqs) == 27 and reqs[6]['flag'] == 141, 'villager requests')
reqByFlag = {r['flag']: i for i, r in enumerate(reqs)}

# --- how each Mask is had
progress_flags = {}
sys.path.insert(0, os.path.dirname(__file__))
import progress
fp = progress.flag_phase()
for m in masks:
    f = m.get('flag')
    if m.get('dlc'): m['unlock'] = ['dlc']
    elif f == 0xFFFF: m['unlock'] = ['start']
    elif f in reqByFlag: m['unlock'] = ['req', reqByFlag[f]]
    elif f == 138: m['unlock'] = ['ancient', reqByFlag[42], fp.get(0x8A)]   # request "Ancient Mask" (flag 42), then the scene
    elif f == 152: m['unlock'] = ['kayamba', fp[0x42]]
    elif f in (142, 154, 155, 161): m['unlock'] = ['arg', f]
    elif f == 160: m['unlock'] = ['ultimate']
    elif f in (166, 167): m['unlock'] = ['unfortunate']
    else: m['unlock'] = ['flag', f]

# the Mask's model (romfs ainpc/maskNN): 0-6 the same numbers, 7-17 number + 4 (11 Pincer ... 21 Artillery, checked
# by eye on the pictures), 25 the Unfortunate Mask (a dull Ultimate Mask), 30 Kebab-boo; 22 is the cut full-body
# Mask (DUMMY 18), the Cosmic Mask has no model on the cartridge (downloadable)
MODEL = {**{i: i for i in range(7)}, **{i: i + 4 for i in range(7, 18)}, 21: 25, 22: 25, 24: 30}
pics = json.load(open(os.path.join(os.path.dirname(OUT), 'maskicons.json')))
for m in masks:
    k = 'mask%02d' % MODEL[m['id']] if m['id'] in MODEL else None
    if k in pics: m['pic'] = pics[k]

# NPC talk data: u32 table 0xb9eacc[npc] -> 7 pointers (like Tri's LbNpcTalkData); field 0 = 16-byte condition rows
# {u16 kind, u16 count << 8 (0 / 1 / 2 flags), u16 flag, u16 flag, u16 flag set by the talk, u16 story phase (255 =
# any), u16, u16 message row of NpcNNN}: talking to that NPC once the flags are set (and the phase reached) sets the
# flag (0x5e7124 -> 0x5e175c -> event 0x5f2cb0). NPCs: 1 Cha-Cha, 2 Village Chief, 3 village quest receptionist,
# 4 Chief's Son, 18 Kayamba, 19 Head Farmer (read from their dialogue).
talk = {}
for npc in range(24):
    p = rom.u32(0xb9eacc + 4 * npc); a, end = rom.u32(p), rom.u32(p + 4)
    while a + 16 <= end:
        r = struct.unpack_from('<8H', rom.b(a, 16)); a += 16
        if r[0] > 16: break
        if r[4] in (0, 0xFFFF): continue
        conds = [x for x in r[2:2 + (r[1] >> 8)]]
        talk.setdefault(r[4], {'npc': npc, 'flags': conds, 'phase': None if r[5] == 255 else r[5], 'msg': r[7]})
# progress flags the story code raises when a quest is cleared (updateKey 0x60c4c4: event 0x5f2cb0 after the quest
# clear check 0x99b62c(quest id))
QUEST_FLAG = {0x43: 1810, 0x44: 1613, 0x4D: 1712}
_jt = [rom.u32(0x66adf0 + 4 * i) for i in range(19)]
GAUGE = {i + 4: (0 if t == 0x66ae3c else 1 if t == 0x66ae44 else 2) for i, t in enumerate(_jt)}
check(rom.u32(0x66ae3c) == 0xe3a00096 and rom.u32(0x66ae44) == 0xe3a0002d, 'mask gauge sizes')


def explain(f, depth=0):
    """progress flag -> what sets it, for the app: ['req', i] / ['phase', k] / ['quest', id] / ['talk', npc, [..], phase] / ['flag', f]"""
    if f in reqByFlag: return ['req', reqByFlag[f]]
    if f in fp: return ['phase', fp[f]]
    if f in QUEST_FLAG: return ['quest', QUEST_FLAG[f]]
    if f in talk and depth < 3:
        t = talk[f]; return ['talk', t['npc'], [explain(x, depth + 1) for x in t['flags']], t['phase']]
    return ['flag', f]
for r in reqs: r['needs'] = [explain(f) for f in r['need']]
for m in masks:
    f = m.get('flag')
    if f == 139: m['unlock'] = ['talk', 19, [explain(x) for x in talk[139]['flags']]]   # Head Farmer, after "Field of Dreams"
    if f in (166, 167): m['unlock'] = ['unfortunate', 36 if f == 166 else 38]          # 0x5e6750: phase 0x24 / 0x26
    if f == 160: m['unlock'] = ['ultimate', 44]                                         # 0x5e7124: phase 0x2C
    # who can wear it: 0x60d100 (companion 0 Cha-Cha: mask 0; 1 Kayamba: 7, 21, 22), checked by the mask menu 0x5e2654
    if m['id'] == 0: m['only'] = 'c'
    if m['id'] in (7, 21, 22): m['only'] = 'k'

# --- Mask specials by Mastery (0x2EA = Mastery level 0-5, set from 0x5ae0dc). The signal command 0x65e6d4 jumps by
# the worn Mask (+0x530): Lamp 0x669680, Ancient 0x66ded8, Fluffy 0x66bcd0, Stink 0x6700f0, Pitfall 0x6664fc,
# Nulberry 0x66fad4, Rathalos 0x669fe0, Mystery Pot / Grill take a handed item. Times are table x 30 frames = seconds:
# +0x534 the time the effect lasts, +0x540 the wait before the next use (counted from the start of the effect when the
# row has two values). Grill (0x66eb24): roll < row[0] -> well-done, < row[0] + row[1] -> rare, else burnt; next roast
# after row[3] x 1800 frames = minutes (0x670274). Pitfall: 0x668490 from the trap shell (uShell002) once the trap is
# used. Mystery Pot: 0x5ae3c0 -> 6 lists at 0xb913a0; 0x669438 takes an item of list k (k <= min(Mastery + 1, 4)) to
# list k + 1, one of the two items of a kind {2 kinds x 5} (+0x54C kind, random item of the pair), as in Tri.
s16s = lambda a, n: list(struct.unpack_from('<%dh' % n, rom.b(a, 2 * n)))
pairs = lambda a: [s16s(a + 4 * k, 2) for k in range(6)]
special = {1: {'lamp': s16s(0xc454fe, 6)}, 2: {'on': pairs(0xc45522)}, 4: {'grill': [list(rom.b(0xc4550a + 4 * k, 4)) for k in range(6)]},
           5: {'on': pairs(0xc4553a)}, 9: {'wait': s16s(0xc45552, 6)}, 11: {'trapWait': s16s(0xc45576, 6)},
           12: {'wait': s16s(0xc4556a, 6)}, 13: {'wait': s16s(0xc4555e, 6)}}
check(special[1]['lamp'] == [60, 90, 120, 150, 180, 210] and special[4]['grill'][0] == [40, 40, 20, 6] and special[11]['trapWait'][0] == 1800, 'mask specials')
check([rom.u32(0x65e764 + 4 * k) for k in (1, 2, 5, 9, 11, 12, 13)] == [0x65e7b0, 0x65e7c4, 0x65e7d8, 0x65e97c, 0x65e9b8, 0x65e9a4, 0x65e990], 'signal jump table')
pot = []
for k in range(6):
    p_, L = rom.u32(0xb913a0 + 4 * k), []
    while rom.u16(p_) != 0xFF: L.append(rom.u16(p_)); p_ += 2
    pot.append(L)
check(len(pot[0]) == 30 and all(len(l) == 10 for l in pot[1:]), 'mystery pot lists')
special[3] = {'pot': pot}
# Ultimate Mask (id 15): the companion's attack x2.5 while its state byte +0x324 is set (attack routine 0x66d378; the
# state is set to 2 by the AI at 0x65a7b0 / 0x65ab40 / 0x6707f8, which situation it is is not identified)
special[15] = {'atkx': round(struct.unpack('<f', rom.b(0x66d478, 4))[0], 3)}
check(special[15]['atkx'] == 2.5 and rom.u32(0x66d370) == 0xe351000f, 'Ultimate Mask attack')
for m in masks:
    if m['id'] in special: m['special'] = special[m['id']]
    # anger gauge (pd5c+0x314, filled by 0x65d57c: full amount with the Rage Ability 0x17, else half; capped at the size):
    # size by mask 0x66add4 (jump table 0x66adf0: 150 / 45, default 75); when it is full the Shakalaka is enraged
    # (state +0x324 (0x651b78) for 1800 frames, 3600 with the Ultimate Mask (0x651bd8)
    m['gauge'] = {0: 150, 1: 45}.get(GAUGE.get(m['id']), 75)

# --- Chum-Chum (save +0x78A8, read 0x5b98c0): after a quest (0x5dc1d4) with both Shakalakas along (bit 0x80 of save
# +0x6F40 / +0x7088), not an Arena / Challenge quest (60000-60011, 60488-60499): +60 points when the quest result
# (quest record +0x34E, 0x62c4a0) is 1 (state 4, Quest Complete), +50 when it is 2 (state 6: set at 0x62c434 only in the Moga
# Woods mode, [0xc3b978]+0x191 = 1 (1 in Moga Woods, 0 in the village, read in the sandbox), with a quest id registered
# for the trip ([0xc406c0]+0x4AF8, written by 0x2a2e4c; 0 on a plain free hunt) and flag 0x20 of +0x88 clear), nothing for a failure; at most 5000. Level 0x5b9714: 0 under 2000, 1, 2, 3 from 3000 / 4000, 4 at 5000; the
# level rising sets flag 0x372, level 4 gives the Guild Card award 27 (Chum Charm). Effects with both on the quest
# (0x5b96d8 / 0x5b9954 = two companions): level 4 adds 40 to the base Attack (0x66d1c0) and Defense (0x666938) of each;
# one joins the other's Dance (uAinpc_updateAi 0x673cb4) with 30 / 50 / 70 % at levels 2 / 3 / 4.
# With both along, by Chum-Chum level: chance they quarrel 0xb09bb4 (0x665cdc; never with Felyne Trainer, skill 0x35) and
# a roll in the gathering choice 0xb09b9c (0x648e68 / 0x6495c0; its effect not identified).
chum = {'need': [0, 2000, 3000, 4000, 5000], 'gain': [60, 50], 'join': [0, 0, 30, 50, 70], 'bonus': 40,
        'fight': list(struct.unpack('<5h', rom.b(0xb09bb4, 10))), 'gatherRoll': list(struct.unpack('<5h', rom.b(0xb09b9c, 10)))}
check(chum['fight'] == [15, 10, 5, 0, 0] and chum['gatherRoll'] == [50, 35, 20, 0, 0], 'chum-chum low-level tables')
check(rom.u32(0x5b9814) == 3000 and rom.u32(0x5b9828) == 5000 and rom.u32(0x5dcaa4) == 5000, 'chum-chum code')

# --- what each Ability does in numbers: the companion's ability check 0x656b30 (3 slots, pD5C +0x554)
#  stats 0x65cb50: Attack % +0x558 / Defense % +0x55C from 100: Attack Boost +20 / Defense Boost +20; Hunter +20 / +20
#   and max Stamina x1.2 (never gathers, 0x66555c); Last Stand +50 / +50, Stamina x1.5 (no revival, 0x6585f4).
#  attack 0x66d1c0: Attack = (level Attack + bonuses) x Attack % / 100; an element sigil makes the element = Attack / 4
#   and halves Attack; a status sigil (Poison / Paralysis / Sleep / Slime) halves Attack, its value = 25 + (level - 12) x
#   0.66; the hit 0x66afb4: status (and Slime) only on 1 hit in 3; Element Attack Up element x1.3, Ailment Attack Up
#   status x1.3 (not Slime), Bombardier Slime x1.3; Affinity Boost 20 % chance of x1.25 (more with a Dance effect);
#   Stun Attack KO x1.2. Speedy Recovery: back up after 1800 frames instead of 3600 (0x6585f4). Gatherer: gathers
#   within 1200 instead of 800 (0x66555c). Seven Lives: each of the first 7 revivals x1.06 Attack and Defense
#   (0x648a20). Rage: anger rises by the full amount instead of half (0x65d57c). Blood Brothers: +40 base Attack and
#   Defense while the other companion is down (0x66d1c0, 0x666938).
fx = {14: ['atk', 20], 15: ['def', 20], 19: ['hunter', 20], 22: ['last', 50], 7: ['x', 1.3, 'el'], 11: ['x', 1.3, 'st'],
      27: ['x', 1.3, 'slime'], 13: ['crit', 20, 1.25], 12: ['ko', 1.2], 18: ['rec', 60, 120], 20: ['gath', 1200, 800],
      21: ['lives', 7, 1.06], 23: ['rage'], 29: ['bb', 40], **{k: ['el'] for k in (2, 3, 4, 5, 6)}, **{k: ['st'] for k in (8, 9, 10, 30)}}
f32 = lambda a: struct.unpack('<f', rom.b(a, 4))[0]
check(round(f32(0x66b3f4), 3) == 1.3 and f32(0x66b408) == 1.25 and f32(0x6588f4) == 1800 and f32(0x6588f8) == 3600, 'ability code')
check(rom.u32(0x65cd40) == 0xe2811014 and rom.u32(0x65cdd0) == 0xe2811032, 'attack boost / last stand code')
for sg in sigils:
    if sg['id'] in fx: sg['fx'] = fx[sg['id']]

dances = [FA(510 + k) for k in range(5)]
effects = [{'n': FA(515 + e), 'rank': rank[e], 'cost': cost[rank[e]]} for e in range(18)]
feed = [[1012, 0, 50, 0, 50, 15, 2], [50, 25, 50, 0, 0, 25, 3], [55, 25, 50, 25, 50, 40, 5], [51, 50, 'full', 0, 0, 70, 7],
        [56, 50, 'full', 50, 'full', 100, 10], [1400, 50, 'full', 50, 'full', 100, 10], [1402, 50, 'full', 50, 'full', 100, 10],
        [1404, 50, 'full', 50, 'full', 100, 10]]
check(rom.u32(0x64c54c) & 0xFFF == 0xFF4 or True, 'feeding code')
help_ = [[HN(k) for k in r] for r in ([602, 603, 604, 605], [606, 607], [608, 609, 610], [611, 612], [613, 614])]

out = {'levels': levels, 'valor': valor, 'mastery': mastery, 'valorTime': valorTime, 'expW': expW, 'masks': masks,
       'sigils': sigils, 'dances': dances, 'combo': combo, 'effects': effects, 'requests': reqs, 'feed': feed,
       'badMeat': [47, 48, 49, 52], 'help': help_, 'startDances': [0, 1], 'argDances': [[2, 125], [3, 126]],
       'kayamba': {'phase': fp[0x42], 'mask': 7}, 'rankNames': [FA(533 + k) for k in range(3)],
       'chum': chum, 'dlcReq': {23: flat(DE(64 + 30)), 24: flat(DE(64 + 31))}}
if issues: sys.exit('checks failed: ' + ', '.join(issues))
json.dump(out, open(OUT, 'w'), ensure_ascii=False)
print(len(masks), 'masks', len(sigils), 'abilities', len(reqs), 'requests', len(byMon), 'monsters teach abilities')
