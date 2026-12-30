"""Felyne (Canteen) skills of MH3U -> data/kitchen.json

Names: Skill GMD rows 270 + id (id 1-65, 0 = "(No Felyne Skills)"); descriptions: Cat_Skill_Exp GMD row id.
Ingredients: 30 records of 8 bytes at USA 0xb02276 {u16 category 0-5, u16 kind, u16 star level 0-3, u16 Facility
  row of the name}; categories named by Facility 252-257 ("Ingredient level up! (Meat)" ...).
Meals (fixed skills): 21 records of 12 bytes at 0xb02508 {u16 category pair (lower << 8 | higher), u16 Facility row
  of the chef's remark, u16 Facility row of the description, u16 ?, ptr}, ended by pair 0xFFFF; the pointer leads
  to 4 x 4 bytes, one per cooking method (Facility 167-170: Saute, Stew, Steam, Fry): {u8 boost, 3 x u8 skill}.
  Looked up by 0x60df9c (the two ingredients' categories, smaller first); filled in by 0x601b20:
  - boost k = the stat raised, named by Shop GMD row 17 + k (3 Oxygen, 4 Attack, 5 Defense, 6-10 the five element
    resistances, 11 Tipsy, 0 none); value = the u16 table at 0xb04a28 [row][S/M/L], rows 3 -> 0, 4 -> 1, 5 -> 2,
    6-10 -> 3: S below Hunter Rank 3 (M already once village story phase 31 is reached), M from HR 3, L from HR 6
    (HR = save +0x5A20, read as [0xc43360] + 0x5A38).
  - skill byte 1-65 = that skill; 0x43-0x45 = today's daily skill 1-3 of the method (canteen state +0xF6 + method*3),
    0x46-0x47 = today's daily drink skill 1-2 (+0x102 + method*2); 0 = none.
Daily skills (0x6103d8): for each method 3 different skills drawn uniformly from the list at 0xb02366 and 2 from the
  list at 0xb023a0 (ended by 0), with the canteen's random generator (0x58e1a4). In the first list Carver (Lo) 2,
  Lucky Cat 17, Explorer 26, Crazy Lucky Cat 41 and Supplier 55 are drawn again below HR 3 unless village story
  phase 31 is reached; Exchanger 27 (both lists) is drawn again until flag 0x70 is set.
Activation (0x5dd6dc, called by 0x5cb978): the meal's skills (up to 3) are candidates; three rolls follow, roll k
  succeeds when rand % 100 < chance[fresh][k] (u8 table 0xb04a40, fresh = how many of the two ingredients are fresh)
  and each success activates one candidate at random. The Gourmet Voucher activates them all instead: 0x6064e4
  (redeeming a voucher: count -1, item 0x443 / 0x444 taken, "You redeemed a %s.") sets canteen state +0xF4 for the
  Voucher or +0xF5 for the Gourmet Voucher (state = game object +0x7C40), and 0x5cb978 passes +0xF5 to 0x5dd6dc.
  Either voucher makes the meal free (0x5f8504 returns price 0, prices by HR tier at 0xb9a2f8) and marks all 12
  ingredients on offer fresh (0x60e04c: byte +0x7C of each 6-byte entry from +0x7A), so fresh = 2.
  The u16 at meal record +6 (0xE / 0xF / 0xC) has no reader through the lookups 0x60df9c / 0x601b20 (pointer at +0x10C). Health: +10 per star level of the two ingredients, at most 50 (0x6012f8, cap u16 0xc00090); Stamina: +25
  with one fresh ingredient, +50 with two."""
import json, os, struct
import rom, progress

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'kitchen.json')
FA = lambda i: rom.texts('Facility', i, sub='GUI/font/lobby')
SH = lambda i: rom.texts('Shop', i, sub='GUI/font/lobby')
cut = lambda d: {l: d[l][d[l].find('(') + 1:d[l].rfind(')')] if '(' in d[l] else d[l] for l in d}
flat = lambda d: {l: d[l].replace('\n', ' ') for l in d}

skills = [{'id': i, 'n': rom.texts('Skill', 270 + i), 'd': flat(rom.texts('Cat_Skill_Exp', i))} for i in range(1, 66)]
cats = [cut(FA(252 + c)) for c in range(6)]
ings = []
for i in range(30):
    cat, kind, star, name = struct.unpack_from('<4H', rom.b(0xb02276 + 8 * i, 8))
    ings.append({'n': FA(name), 'cat': cat, 'star': star})
methods = [FA(167 + m) for m in range(4)]


def token(b):
    if 1 <= b <= 65: return b
    if 0x43 <= b <= 0x45: return 'd%d' % (b - 0x42)
    if b in (0x46, 0x47): return 'x%d' % (b - 0x45)
    assert b == 0, b


meals, a = [], 0xb02508
while True:
    pair, msg, desc, _, ptr = struct.unpack_from('<4HI', rom.b(a, 12)); a += 12
    if pair == 0xFFFF: break
    m = []
    for k in range(4):
        r = rom.b(ptr + 4 * k, 4)
        m.append({'b': r[0], 's': [token(x) for x in r[1:] if x]})
    meals.append({'a': pair >> 8, 'b': pair & 0xFF, 'd': flat(FA(desc)), 'msg': FA(msg), 'm': m})
assert len(meals) == 21

boostRow = {3: 0, 4: 1, 5: 2, 6: 3, 7: 3, 8: 3, 9: 3, 10: 3}
vals = struct.unpack_from('<12h', rom.b(0xb04a28, 24))
boosts = {k: {'n': SH(17 + k), 'v': list(vals[3 * boostRow[k]:3 * boostRow[k] + 3]) if k in boostRow else None}
          for k in range(12) if k not in (1, 2)}


def zlist(at):
    out = []
    while rom.u8(at): out.append(rom.u8(at)); at += 1
    return out


FP = progress.flag_phase()
ch = list(rom.b(0xb04a40, 9))
data = {
    'skills': skills, 'cats': cats, 'ings': ings, 'methods': methods, 'meals': meals, 'boosts': boosts,
    'daily': {'a': zlist(0xb02366), 'b': zlist(0xb023a0), 'early': [2, 17, 26, 41, 55], 'earlyHR': 3, 'earlyPhase': 31,
              'flagged': 27, 'flag': 0x70, 'flagPhase': FP.get(0x70)},
    'chances': [ch[0:3], ch[3:6], ch[6:9]], 'hr': [3, 6], 'hrPhase': 31, 'hpStar': 10, 'hpCap': rom.u16(0xc00090) if hasattr(rom, 'u16') else 50,
    'stamina': [0, 25, 50],
}
json.dump(data, open(OUT, 'w'), ensure_ascii=False, separators=(',', ':'))
print(len(skills), 'skills,', len(ings), 'ingredients,', len(meals), 'meals; daily lists', len(data['daily']['a']), len(data['daily']['b']),
      '; chances', data['chances'], '; boosts', {k: v['v'] for k, v in boosts.items()})
