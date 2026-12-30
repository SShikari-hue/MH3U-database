"""Guild Card awards of MH3U -> data/awards.json
Names / descriptions: lobby/CardView GMD rows 0-43 / 44-87. Conditions: the game's award check (code 0x898d7c) and
card refresh (0x5de508), as written out by mhtri-to-3u (tri2u3/awards.py, data/award_tables.json): quests to clear,
monsters to hunt, crowns, captures, and the progress the card refresh looks at."""
import json, os, sys
import rom

sys.path.insert(0, os.path.expanduser('~/Progetti/mhtri-to-3u'))
from tri2u3 import awards as A   # noqa: E402

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'awards.json')
C = lambda i: rom.texts('CardView', i, sub='GUI/font/lobby')
PROGRESS = {24: 'chacha', 28: 'combos', 32: 'farm', 33: 'commodities', 34: 'fleet', 36: 'furnishings', 37: 'canteen',
            38: 'resources', 40: 'poogie', 35: 'equipset'}
out = []
for i in range(44):
    a = {'id': i, 'n': C(i), 'd': C(44 + i)}
    if i in A.QUESTS_NEEDED: a.update(k='quests', quests=sorted(set(A.QUESTS_NEEDED[i])))
    elif i in A.HUNTED: a.update(k='hunt', mons=[A.HUNTED[i]])
    elif i in A.CROWN_MODE: a['k'] = {2: 'crown', 1: 'gold', 3: 'mini'}[A.CROWN_MODE[i]]
    elif i == 29: a.update(k='capture', mons=list(A.CAPTURABLE))
    elif i == 7: a['k'] = 'arenaRank'
    elif i in PROGRESS:
        a['k'] = PROGRESS[i]
        if i == 33:   # the game's list 0xc06cd0 has Thick Skull (1392) three times: 23 entries, 21 items; all 23 needed
            a['items'] = sorted(set(A.COMMODITIES)); a['need'] = len(a['items']); a['total'] = len(a['items'])
            a['dup'] = [1392, A.COMMODITIES.count(1392), len(A.COMMODITIES)]
        if i == 36: a['items'] = sorted(set(A.FURNISHINGS)); a['need'] = 20; a['total'] = len(A.FURNISHINGS)
        if i == 28: a['need'] = 176
    else: a['k'] = 'other'
    out.append(a)
json.dump(out, open(OUT, 'w'), ensure_ascii=False, separators=(',', ':'))
from collections import Counter
print(Counter(a['k'] for a in out))
