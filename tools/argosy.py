"""The Argosy of MH3U -> data/argosy.json (same layout as MHTri-database's argosy.json, so the Tri view renders it)

Offers: 6 list pointers at 0xb9b44c, lists of 12-byte rows {u16 item, u16 quantity, u16 price, u16 story phase,
u16 flag (0xFFFF), u8 once, u8 0}, ended by item 0 (Trade) / 0xFFFF (Rare Trade) - Tri's lb_barter_src rows.
Lists 0-2 = "Trade" at the three lands, 3-5 = "Rare Trade". A "once" row is no item: its id is a progress unlock
(boat upgrades, Poogie costumes, Smithy codices, Cha-Cha/Kayamba tomes, dances, masks); names Facility 297-321,
texts 322-346, in the order of the u16 id list at 0xc072f0.
Payment (reader 0x60f690): menu 2 = "Trade" takes the goods at 0xb9ae58 {u16 item, u16 value, u16 wanted-able}; the
value counts 150 % when the item is one of the four wanted goods of the visit (save +0x14c..0x152), else 100 %.
The other menu = "Rare Trade" takes the commodities at 0xb9aed6 {u16 item, u16 value, u16 0} at their value.
Rates, weights, mood and stay after the lists (0xb9b43a): pct 120/100/80, weights 10/80/10 and 30/60/10, mood 70/30,
stay {lo, hi} 4/6, 5/8, 6/10 - Tri's lb_barter_rate_pct / weight tables / mood / lb_kujira_stay_ranges, same order.
Voyage Aids: Power Paddle -1 day, Perfect Paddle -2 days, as their item descriptions say (the code that applies
them is not located yet).
Texts: Shop GMD 273/274 trades, 283-285 lands, 289-291 descriptions; NpcName 9 the captain."""
import json, os, struct
import rom

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'argosy.json')
SH = lambda i: rom.texts('Shop', i, sub='GUI/font/lobby')
FA = lambda i: rom.texts('Facility', i, sub='GUI/font/lobby')
order = [rom.u16(0xc072f0 + 2 * k) for k in range(25)]
unlocks = {}
for k, uid in enumerate(order):
    n = FA(297 + k)
    if n['en'].strip() != 'DUMMY': unlocks.setdefault(uid, {'n': n, 'd': FA(322 + k)})


def offers(a, rare):
    out = []
    while True:
        it, n, price, cond, flag, once = struct.unpack_from('<5HB', rom.b(a, 11)); a += 12
        if it == 0xFFFF or (it == 0 and not once): return out
        if once: out.append({'u': it, 'price': price, 'c': cond})
        else: out.append([it, n, price, cond] if rare else [it, price, cond])


ptr = [rom.u32(0xb9b44c + 4 * i) for i in range(6)]
trade = [offers(ptr[i], False) for i in range(3)]
rare = [offers(ptr[3 + i], True) for i in range(3)]


def goods(a, flag):
    out = []
    while True:
        it, v, w = struct.unpack_from('<3H', rom.b(a, 6)); a += 6
        if not it: return out
        out.append([it, v, w] if flag else [it, v])


st = list(rom.b(0xb9b43a, 17))
rates = {'pct': st[0:3], 'weights': [st[3:6], st[6:9]], 'mood': st[9:11]}
stay = [[st[11 + 2 * i], st[12 + 2 * i] - 1] for i in range(3)]
assert rates['pct'] == [120, 100, 80] and stay == [[4, 5], [5, 7], [6, 9]], (rates, stay)
first = lambda rows: min(r['c'] if isinstance(r, dict) else r[-1] for r in rows)
lands = [{'n': SH(283 + i), 'd': SH(289 + i), 'c': first(trade[i])} for i in range(3)]
missing = {r['u'] for t in trade + rare for r in t if isinstance(r, dict)} - set(unlocks)
assert not missing, missing
json.dump({'npc': rom.texts('NpcName', 9, sub='GUI/font/lobby'), 'trades': [SH(273), SH(274)], 'lands': lands,
           'trade': trade, 'rare': rare, 'unlocks': unlocks, 'payTrade': goods(0xb9ae58, True),
           'payRare': goods(0xb9aed6, False), 'rates': rates, 'stay': stay, 'aids': [[331, 1], [339, 2]]},
          open(OUT, 'w'), ensure_ascii=False, separators=(',', ':'))
print([len(t) for t in trade], [len(t) for t in rare], len(unlocks), [l['c'] for l in lands])
