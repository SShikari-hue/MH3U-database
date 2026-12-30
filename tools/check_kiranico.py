"""Cross-check data/weapons.json against the Kiranico pages saved in ~/Progetti/mh3u-work/kira (validation only:
the data comes from the ROM). Usage: python3 tools/check_kiranico.py [-v]"""
import json, os, sys
from collections import Counter
import rom
K = os.path.expanduser('~/Progetti/mh3u-work/kira')
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data')
KF = {'GS': 'greatsword', 'SnS': 'sword', 'Hammer': 'hammer', 'Lance': 'lance', 'HBG': 'heavybowgun', 'LBG': 'lightbowgun',
      'LS': 'longsword', 'SwAxe': 'switchaxe', 'GL': 'gunlance', 'Bow': 'bow', 'DB': 'dualblades', 'HH': 'huntinghorn'}
EL = {1: 'Fire', 2: 'Water', 3: 'Thunder', 4: 'Dragon', 5: 'Ice'}
ST = {1: 'Poison', 2: 'Para', 3: 'Sleep', 4: 'Slime'}
COL = 'red orange yellow green blue white purple'.split()
I = rom.text('Item00')
W = json.load(open(os.path.join(D, 'weapons.json')))
bad = Counter(); tot = Counter(); V = '-v' in sys.argv
for k, f in KF.items():
    kw = {}
    for w in json.load(open(os.path.join(K, 'https_kiranico_com_en_mh3u_weapon_%s.json' % f)))['weapons']:
        kw.setdefault(w['local_name'], []).append(w)
    for w in (x for x in W if x['k'] == k):
        c = kw.get(w['n']['en'])
        if not c or len(c) > 1: bad['unmatched'] += 1; continue
        c = c[0]
        def chk(field, mine, theirs):
            tot[field] += 1
            if mine != theirs:
                bad[field] += 1
                if V: print(k, w['n']['en'], field, mine, theirs)
        chk('atk', w['atk'], c['attack']); chk('aff', w['aff'], c['affinity'] or 0); chk('rar', w['rar'], c['rarity'])
        chk('slots', w['slots'], c['slot'] or 0)
        if 'dfn' in w: chk('def', w['dfn'], c['defense'] or 0)
        mine = sorted((EL.get(e['t']) if e['k'] == 'el' else ST.get(e['t']), e['v'], e['hid']) for e in w['els']) if 'els' in w else []
        th = sorted((s['local_name'], s['pivot']['attack'], s['pivot']['awaken_required']) for s in c['weaponspecialattacks'])
        chk('els', mine, th)
        if 'sharp' in w and c.get('weaponsharpness'):
            s = c['weaponsharpness']
            px = lambda seg: [round(v * 0.22) for v in seg] + [0] * (7 - len(seg))
            kk = [s[x] for x in COL]; kk1 = [s[x + '_plus'] for x in COL]
            ok = all(abs(a - b) <= 1 for a, b in zip(px(w['sharp']), kk)) and all(abs(a - b) <= 1 for a, b in zip(px(w['sharp1']), kk1))
            tot['sharp'] += 1
            if not ok:
                bad['sharp'] += 1
                if V: print(k, w['n']['en'], 'sharp', px(w['sharp']), kk, px(w['sharp1']), kk1)
        mats = {}
        for it in c.get('items', []):
            p = it['pivot']; mats.setdefault(p['weaponcrafttype_id'], {})[it['local_name']] = p['quantity']
        nm = lambda m: {I[int(a)]: q for a, q in m.items()}
        if 'cr' in w or 1 in mats: chk('create', nm(w.get('cr', {})), mats.get(1, {}))
        if 'up' in w or 2 in mats: chk('upgrade', nm(w.get('up', {})), mats.get(2, {}))
for f in tot: print('%-8s %5d checked, %4d differ' % (f, tot[f], bad[f]))
print('unmatched names', bad['unmatched'])
