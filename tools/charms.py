"""Charm generation tables of MH3U -> data/charms.json (the app runs the generator itself, app/charms3u.js).
Routine USA 0x897d40 (charm items 37 Mystery, 38 Shining, 39 Timeworn, 40 Enduring); tables read from code.bin by
mhtri-to-3u/tools/gen_charms.py (list pointers 0xc41d24, slot weights 0xc41d44 + 0x54*k), see its GAME_DATA §15.
Random numbers: channel 1 of the ring x -> 176*x mod 65363 (func 0x590c80), 17 cycles = the charm tables."""
import json, os
import rom

SRC = os.path.expanduser('~/Progetti/mhtri-to-3u/tri2u3/data/charms.json')
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'charms.json')
d = json.load(open(SRC))
names = {i: rom.texts('Acce', i) for i in range(1, 11)}
json.dump({'items': d, 'names': names}, open(OUT, 'w'), ensure_ascii=False, separators=(',', ':'))
print({k: (len(v['t1']), len(v['t2']), v['skill2']) for k, v in d.items()})
