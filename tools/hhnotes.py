"""Hunting Horn note colours -> data/hhnotes.json

The note set of a horn is the game's byte +0x15 of its weapon row (tools/weapons.py). code.bin 0xba5454: 50 rows of
3 bytes, one per note set, in the game's note order (X, A, X+A): colour ids 1 white, 2 purple, 3 blue, 4 red,
5 yellow, 6 orange, 7 green, 8 sky (names fixed by Kiranico's horn pages, whose 25 sets all match as colour sets;
the odd sets swap the second and third note and no horn uses them). The song table follows at 0xba54ec."""
import json, os
import rom

COL = {1: 'white', 2: 'purple', 3: 'blue', 4: 'red', 5: 'yellow', 6: 'orange', 7: 'green', 8: 'sky'}
sets = {str(k): [COL[rom.u8(0xba5454 + 3 * k + j)] for j in range(3)] for k in range(50)}
W = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'weapons.json')))
assert all(str(w['notes']) in sets for w in W if w.get('notes') is not None)
json.dump(sets, open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'hhnotes.json'), 'w'))
print(len(sets), 'note sets')
