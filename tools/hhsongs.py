"""Hunting Horn songs -> data/hhsongs.json

code.bin, read by the song check 0x8e0a30 and the song start 0x8e9570:
  0xba54ea  4 bytes per song: up to 4 notes as colour ids (tools/hhnotes.py), 0 = no note
  0xba5616  u8 per song: effect id (< 0x34)
  0xba5804  per effect two s32: Quest GMD row of the effect text when played, and when played again (the "Bonus" row)
  0xba5662  per effect 4 u16 in frames (30 per second): duration first play / replay, the same with Horn Maestro
A horn can play a song when every note colour of the song is one of its three.
Healing songs (0x8fd4d0): the first heal of a performance rolls 1 in 4 (1 in 3 with Horn Maestro, the flag of 0x8e95cc)
for the larger amount, which also shows the next text row (0x8e0a30 with r7 == 1, e.g. XS -> S); the other heals of
the same performance keep that amount. Antidote songs clear poison (pd5c+0x71E), Deodorant the +0x8D8 timers."""
import json, os, struct, re
import rom

COL = {1: 'white', 2: 'purple', 3: 'blue', 4: 'red', 5: 'yellow', 6: 'orange', 7: 'green', 8: 'sky'}
SONGS, EFF, TXT, DUR = 0xba54ea, 0xba5616, 0xba5804, 0xba5662
N = (EFF - SONGS) // 4


def txt(row):
    if row < 0: return None
    return {l: re.sub(r'^<COLO \d+>:\s*', '', v).strip() for l, v in rom.texts('Quest', row).items()}


HEAL = {0xe: (10, 15), 0xf: (15, 20), 0x10: (20, 25), 0x11: (15, 20), 0x12: (10, 15), 0x13: (15, 20), 0x2d: (10, 15)}
songs = []
for k in range(N):
    notes = [COL[x] for x in rom.b(SONGS + 4 * k, 4) if x]
    e = rom.u8(EFF + k)
    r1, r2 = struct.unpack('<ii', rom.b(TXT + 8 * e, 8))
    d = list(struct.unpack('<4H', rom.b(DUR + 8 * e, 8)))
    songs.append({'notes': notes, 'eff': e, 'n': txt(r1), 'again': txt(r2) if r2 != r1 else None, 'dur': [round(x / 30) for x in d]})
    if e in HEAL: songs[-1].update(heal=list(HEAL[e]), big=txt(r1 + 1))
json.dump(songs, open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'hhsongs.json'), 'w'), ensure_ascii=False)
print(N, 'songs')
for s in songs[:12]: print(s['notes'], s['n']['en'] if s['n'] else None, s['again']['en'] if s['again'] else '', s['dur'])
