"""Village and Port Tanzia shops of MH3U -> data/shops.json
code.bin 0xba22b8: shop lists of 6-byte rows (u16 item, u16 condition, u16 0); a row with item 0 ends a list.
List selector 0x5e3e98 on the kind of the NPC talked to (its pd5c byte +2 = row of GMD lobby/NpcName: 5, 0x32
and 0x59 name the three known sellers, so 0x4D is read the same way): 5 = Gal with the Goods (village, list 0), 0x32 / 0x59 = Guild Store Clerk (Port Tanzia, list 1),
0x4D = Granny Go-to (Port Tanzia), a rotating stock, lists 2-6 picked by the mask of 0xa33f00: a value of the save (+0x6EE2, set from the clock at character creation, 0x999478) mod 100 cut at 35/70/85
(or, with progress flag 0x54, 30/60/75/90 and a fifth stock from 90 on) -> masks 4/8/16/32/(1|2) -> lists 3/4/5/6/2.
The condition is a story phase: village phases 0-48 (key quests of the village chain, updateKey 0x60c4c4: case =
phase - 5), port phases 49-71 (chain 0x606f3c: case = phase). The key quests of each case come from mhtri-to-3u
(tri2u3/data/story_tables.json, built from the game's tables by its tools/gen_story_tables.py)."""
import json, os, struct
import rom, progress

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'shops.json')
ST = json.load(open(os.path.expanduser('~/Progetti/mhtri-to-3u/tri2u3/data/story_tables.json')))


def lists(n=2):
    a, out, cur = 0xba22b8, [], []
    while len(out) < n:
        it, cond, _ = struct.unpack_from('<HHH', rom.b(a, 6)); a += 6
        if it == 0:
            out.append(cur); cur = []
        else:
            cur.append([it, cond])
    return out


def keys_for(c):
    """Key quests whose clear opens story phase c (the step from phase c-1)."""
    if c <= 0: return []
    if c < 49: return ST['case_q'].get(str(c - 1 - 5), [])
    return ST['pcase'].get(str(c - 1), [])


def commodities():
    """Village buyer (Tri: item_price_get / lb_trade_price_rows, same place before the hunt pay rows): 6-byte rows at
    0xb01ef6 (u16 item, u16 Resources given, u16 story phase that adds it), ending with item 0."""
    a, out = 0xb01ef6, []
    while True:
        it, val, cond = struct.unpack_from('<HHH', rom.b(a, 6)); a += 6
        if not it: return out
        out.append([it, val, cond])


v, p = lists()
rot = lists(7)[2:]
com = commodities()
# every phase 0-71; a phase whose step has no key quest is opened by a story event after the key quests of the
# nearest earlier phase of the same chain (village < 49 <= port): those are given, and the phase marked in 'ev'
conds, ev = {}, []
for c in range(72):
    k, d = keys_for(c), c
    while not k and d > (49 if c >= 49 else 0):
        d -= 1; k = keys_for(d)
    conds[c] = k
    if k and d != c: ev.append(c)
json.dump({'village': v, 'port': p, 'rot': {'lists': [[it for it, _ in L] for L in rot], 'npc': rom.texts('NpcName', 0x4D, 'GUI/font/lobby'),
           'cuts': [[0, 35, 3], [35, 70, 4], [70, 85, 5], [85, 100, 6]], 'flagPhase': progress.flag_phase()[0x54], 'cutsFlag': [[0, 30, 3], [30, 60, 4], [60, 75, 5], [75, 90, 6], [90, 100, 2]]},
           'commodities': com, 'conds': conds, 'ev': ev}, open(OUT, 'w'), separators=(',', ':'))
print(len(v), len(p), 'event phases', ev)
