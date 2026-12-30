"""Quests of MH3U -> data/quests.json

romfs quest/us/q_NNNNN.quest ('QTDS' v5, read with questfile.py in the order of rQuestData_vf11, USA 0x15bc4c):
  title, goal (+0x18), failure (+0x48), client (+0x64), description (+0x78): 5 strings each (en, fr, de, it, es)
  +0x2c stars, +0x2d map (QuestMap GMD row), +0x44 time limit (minutes)
  +0x8c supply box file (quest/support/suppNNN.supp), +0x8d second supply file
  +0x98 5 monsters x 11 bytes: monster (Monster GMD row), ..., +8 base size, +9 size table
  +0x140 / +0x1c0 32 x (u16 item, u8 qty, u8 chance): main rewards A and B; chance 0 = the slot that is always given
  +0xe0 u32: fee, reward, (reward / 3), HRP, ...
  +0xf4 rank (0 low, 1 high, 2 G; the village 6-9 star quests are 1)
  +0x130 2 x (u32 kind, u16 target, u16 count): objectives (kind bit 7 = capture; target = monster or item)
quest/support/suppNNN.supp: XFS object with two arrays of 40 u32, mSuppType (item) and mSuppNum (quantity); the 40
  rows are the boxes of the 4 players one after the other.
Quest number: 1xxx village, 11xxx Port Tanzia, 60xxx Arena / challenge.
"""
import json, os, struct, glob
import rom, questfile

ROM = rom.ROM
QDIR = os.path.join(ROM, 'romfs', 'quest', 'us')
SDIR = os.path.join(ROM, 'romfs', 'quest', 'support')
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data')
QL = questfile.LANGS   # en fr de it es


def supply(n):
    f = os.path.join(SDIR, 'supp%03d.supp' % n)
    if not os.path.exists(f): return None
    b = open(f, 'rb').read()
    o = b.find(b'mSuppNum\0') + 10
    _, _, cnt = struct.unpack_from('<III', b, o); o += 12
    typ = struct.unpack_from('<%dI' % cnt, b, o); o += 4 * cnt
    cnt2 = struct.unpack_from('<I', b, o)[0]; o += 4
    num = struct.unpack_from('<%dI' % cnt2, b, o)
    per = cnt // 4   # one player's box (the 4 boxes are the same)
    return [[t, n] for t, n in zip(typ[:per], num[:per]) if t]


def langs(v):
    return {l: v[QL.index(l)].replace('\r\n', '\n').strip() for l in rom.LANGS}


def main():
    out = []
    for f in sorted(glob.glob(os.path.join(QDIR, 'q_*.quest'))):
        d = questfile.parse(open(f, 'rb').read())
        no = d['no']
        reg = 'v' if no < 10000 else 'c' if no < 60000 else 'a'
        fee, reward, third, hrp, _ = d['ue0']
        q = {'id': no, 'reg': reg, 'rank': d['bf4'][0], 'star': d['b2c'][0], 'map': d['b2c'][1],
             'n': langs(d['title']), 'goal': langs(d['s18']), 'fail': langs(d['s48']), 'client': langs(d['s64']),
             'desc': langs(d['s78']), 'time': d['h44'], 'fee': fee, 'reward': reward, 'hrp': hrp,
             'mons': [{'em': m[0], 'size': m[8], 'stab': m[9], 'raw': list(m)} for m in d['mon'] if m[0]],
             'rA': [list(x) for x in d['l140'] if x[0]], 'rB': [list(x) for x in d['l1c0'] if x[0]],
             'obj': [list(x) for x in d['l130'] if x[0] or x[1]], 'supId': list(d['b8c'])}
        # h5c = quest conditions (Termini): [0] = the text the quest screen shows, Quest GMD row 42 + v when v < 28
        # (0x626a28); [1] and [2] = rows of a check table read when the quest is accepted / joined (0x636288: 6-byte
        # records {kind, -, u16, u16}, kind 1 value range, 2 byte equal, 3 no armor / talisman), whose pointer
        # (sQuest+8) stays null offline, so the numbers are not on the cartridge. Pattern: [1] = HR + 14, [2] 13 / 14 =
        # max 1 / 2 hunters.
        q['h5c'] = list(d['h5c'])
        if 0 < d['h5c'][0] < 28: q['cond'] = rom.texts('Quest', 42 + d['h5c'][0])
        s = supply(d['b8c'][0]) if d['b8c'][0] else None
        if s: q['sup'] = s
        s2 = supply(d['b8c'][1]) if d['b8c'][1] else None
        if s2: q['sup2'] = s2
        out.append(q)
    json.dump(out, open(os.path.join(OUT, 'quests.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
    print(len(out), 'quests')


if __name__ == '__main__':
    main()
