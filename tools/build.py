"""Builds app/data.js from data/*.json (written by the extractors in tools/) and the game's own UI terms.
Usage: python3 tools/build.py"""
import json, os, re, datetime, math
import rom

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
D = os.path.join(ROOT, 'data')
L = list(rom.LANGS)  # en it fr es de
load = lambda n: json.load(open(os.path.join(D, n + '.json')))
M = lambda i: rom.texts('Menu', i)
BG = lambda i: rom.texts('Bowgun_mes', i, sub='GUI/font/lobby')

# ---------------------------------------------------------------- game terms (Menu GMD)
# weapon type t -> Menu row 236 + t (row 241 is DUMMY: type 5 does not exist)
KINDS = ['GS', 'SnS', 'Hammer', 'Lance', 'HBG', None, 'LBG', 'LS', 'SwAxe', 'GL', 'Bow', 'DB', 'HH']
kinds = {l: {k: M(236 + t)[l] for t, k in enumerate(KINDS) if k} for l in L}
# elements in Tri app order (fire, water, thunder, ice, dragon) from Menu 401-405 (Fire Water Thunder Ice Dragon)
el = {l: [M(401 + i)[l] for i in range(5)] for l in L}
EL3U = {1: 1, 2: 2, 3: 3, 4: 5, 5: 4}   # 3U element byte -> app element (1 fire 2 water 3 thunder 4 ice 5 dragon)
# status: 3U byte 1 poison 2 para 3 sleep 4 blast; Menu 515 Poison, 516 Paralysis, 517 Sleep, 519 Slime (blast)
ST3U = {1: 1, 2: 2, 3: 3, 4: 4}
ailn = {l: [M(515)[l], M(516)[l], M(517)[l], M(519)[l]] for l in L}
terms = {
    'def': M(399), 'armor': M(439), 'Helm': None, 'skills': M(453), 'slots': M(393),
    'blade': M(439), 'gun': M(440),
}
# armor part names: HNote/Menu have them; the equipment box tab names are in Menu (Head/Chest/...) - use Shop
PARTN = {}
for k, g in (('Helm', 'Helm'), ('Body', 'Body'), ('Arm', 'Arm'), ('Waist', 'Waist'), ('Leg', 'Leg')):
    PARTN[k] = None


def find_term(words):
    """Row of Menu whose English text is one of words."""
    m = rom.text('Menu')
    for i, s in enumerate(m):
        if s.strip() in words: return i
    return None


for k, w in (('Helm', ('Head',)), ('Body', ('Chest',)), ('Arm', ('Arms',)), ('Waist', ('Waist',)), ('Leg', ('Legs',))):
    i = find_term(w)
    terms[k] = M(i) if i is not None else {l: w[0] for l in L}
terms = {k: v for k, v in terms.items() if v}
G3U = {  # extra game terms for the 3U-only fields
    'arc': [M(450 + i) for i in range(3)],                 # Blast, Focus, Wide
    'shell': [M(446 + i) for i in range(3)],               # (Normal) (Wide) (Long)
    'charge': [[M(487 + 5 * t + lv) for lv in range(5)] for t in range(3)],   # Rapid/Spread/Pierce L1-L5
    'notes': M(426), 'arcShot': M(398), 'charges': M(415), 'coatings': M(416), 'ammo': M(414), 'shotLv': M(449),
    'reload': M(395), 'recoil': M(397), 'deviation': M(396),
    # Bowgun_mes: phials 100-107 (Power, Element, Para, Dragon, Exhaust, Poison, Slime, Sleep) = SwAxe phial byte 0..;
    # reload byte v -> row 3+v (Slow .. Fast), recoil byte v -> row 16+v (Max, High, Average, Some, Low),
    # deviation byte: 0 none, 1/2 left low/high, 3/4 right, 5/6 both -> rows 30/31 (Low/High) and 33-35 (L, R, LR)
    'ph': [BG(100 + i) for i in range(8)], 'reloadT': [BG(3 + v) for v in range(7)], 'recoilT': [BG(16 + v) for v in range(7)],
    'devLv': [BG(30), BG(31)], 'devDir': [BG(33), BG(34), BG(35)], 'devNone': BG(29),
    'ammoKinds': [BG(50 + i) for i in range(23)],
}

# ---------------------------------------------------------------- weapons
W = load('weapons')
weapons = []
for w in W:
    o = {'id': w['id'], 'k': w['k'], 'n': w['n'], 'cr': w.get('cr'), 'up': w.get('up'), 'p': [w['from']] if w.get('from') else [],
         'c': w.get('to', [])}
    els = w.get('els', [])
    e = next((x for x in els if x['k'] == 'el'), None); s = next((x for x in els if x['k'] == 'st'), None)
    e2 = [x for x in els if x['k'] == 'el'][1:]
    sh = w.get('sharp')
    o['s'] = {'atk': w['atk'], 'aff': w['aff'], 'el': EL3U[e['t']] if e else 0, 'ev': e['v'] if e else 0, 'ehid': e['hid'] if e else 0,
              'st': ST3U[s['t']] if s else 0, 'sv': s['v'] if s else 0, 'shid': s['hid'] if s else 0,
              'sh': len(sh) - 1 if sh else 0, 'sh1': len(w['sharp1']) - 1 if sh else 0,
              'ph': w['phial'] + 1 if 'phial' in w else 0}
    if e2: o['s']['el2'] = EL3U[e2[0]['t']]; o['s']['ev2'] = e2[0]['v']; o['s']['ehid2'] = e2[0]['hid']
    o['d'] = {'rar': w['rar'], 'slots': w['slots'], 'price': w['price'], 'raw': w['raw']}
    if w.get('dfn'): o['d']['dfn'] = w['dfn']
    if sh: o['d']['sharp'] = sh; o['d']['sharpUp'] = w['sharp1']
    for k in ('shell', 'notes', 'bow', 'gun'):
        if k in w: o[k] = w[k]
    weapons.append(o)

# ---------------------------------------------------------------- armor + sets
A = load('armor')
armor = []
for a in A:
    rank = 'lr' if a['rar'] <= 3 else 'hr' if a['rar'] <= 7 else 'g'
    armor.append({'id': a['id'], 'k': a['k'], 'n': a['n'], 'cr': a.get('cr'), 'ser': a['ser'], 'df': a['df'], 'sl': a['sl'],
                  'rar': a['rar'], 'sk': a['sk'], 'cl': a['cl'], 'sx': a['sx'], 'hr': rank != 'lr', 'rank': rank, 'res': a['res'], 'dfMax': a['dfMax'], 'maxLv': a['maxLv'],
                  'price': a['price']})
STOP = {'di', 'del', 'della', 'in', 'de', 'la', 'le', 'en', 'of', 'the', 'du', 'des', "d'", 'da', 'von', 'der'}
order = ['Helm', 'Body', 'Arm', 'Waist', 'Leg']
series = []
by = {}
for a in armor: by.setdefault(a['ser'], []).append(a)
for sid, ps in sorted(by.items()):
    cl = 'bg' if all(p['cl'] == 'bg' for p in ps) else 'g' if any(p['cl'] == 'g' for p in ps) else 'b'
    names = {}
    for l in L:
        ns = [p['n'][l] for p in ps]
        if len(ps) == 1: names[l] = ns[0]; continue
        plus = all(n.rstrip().endswith('+') for n in ns)
        toks = [[t for t in re.split(r"[\s\-]+", n.replace('+', '').strip()) if t] for n in ns]
        norm = lambda t: t.lower().rstrip('.')
        need = math.ceil(len(ns) * 0.6)
        keep = []
        for tk0 in toks:
            keep = [t for t in tk0 if norm(t) not in STOP and sum(any(norm(x) == norm(t) for x in tk) for tk in toks) >= need]
            if keep: break
        nm = ' '.join(keep).rstrip('.') if keep else ns[0].replace('+', '').strip()
        names[l] = nm[:1].upper() + nm[1:] + ('+' if plus else '')
    series.append({'id': sid, 'n': names, 'p': [p['id'] for p in sorted(ps, key=lambda p: order.index(p['k']))], 'cl': cl})

# ---------------------------------------------------------------- decorations, skills
S = load('skills')
decos = [{'id': d['id'], 'it': d['it'], 'n': d['n'], 'sz': d['sz'], 'sk': d['sk'], 'cr': d['cr'][0] if d['cr'] else None,
          'craft': bool(d['cr'])} for d in load('decos') if not d['n']['en'].startswith('DUMMY') and d['sk'] and d['sk'][0][0]]
skills = {l: [s.strip() for s in S['trees'][l]] for l in L}
actn = {l: [s.strip() for s in S['actn'][l]] for l in L}
# descriptions: Skill_Exp row = activation row, Skill_Type_Exp row = skill tree row ('DUMMY' rows left empty)
flatd = lambda x: '' if x.strip() in ('DUMMY', 'Invalid Message') else ' '.join(x.replace('\r', '').split())
actd = {l: [flatd(s) for s in S['actd'][l]] for l in L}
treed = {l: [flatd(s) for s in rom.text('Skill_Type_Exp', l)] for l in L}

# ---------------------------------------------------------------- items
I = load('items')
items = {}
deco_items = {d['it'] for d in decos}
for k, it in I.items():
    if it['n']['en'] in ('(None)', ''): continue
    t = it.get('type')
    g = 'ammo' if t in (1, 4) else 'deco' if t == 3 else 'coin' if t is None else 'oth'
    o = {'n': it['n'], 'd': it['d'], 'g': g, 'mon': []}
    for f, key in (('rar', 'rar'), ('carry', 'max'), ('buy', 'buy'), ('sell', 'sell')):
        if it.get(f) is not None: o[key] = it[f]
    if it.get('icon') is not None: o['ic'] = it['icon']; o['col'] = it['col']
    items[k] = o

# ---------------------------------------------------------------- monsters
ICONS_MON = load('icons').get('mon', {})
ZN = load('zone_names')
ALIAS = {'Breast': 'Chest', 'Front Leg': 'Forelegs', 'Back Leg': 'Hind legs', 'Wing': 'Wings', 'Horn': 'Horns',
         'Tusk': 'Tusks', 'Front Legs': 'Forelegs', 'Hind Legs': 'Hind legs', 'Stomach': 'Belly', 'Oral Cavity': 'Mouth'}
def zname(en, i):
    if not en: return {l: 'Zone %d' % (i + 1) if l == 'en' else 'Zona %d' % (i + 1) if l in ('it', 'es') else 'Zone %d' % (i + 1) for l in L}
    t = ZN.get(en) or ZN.get(ALIAS.get(en, ''))
    return {l: t[l] for l in L} if t else {l: en for l in L}
ZORD = [0, 1, 2, 3, 4, 6, 5, 7, 8]
# names of the second hitzone table (em_status obj+0x7C): MH3 Tri's where the monster is in Tri, otherwise generic
_T = lambda it, en, fr, es, de: {'it': it, 'en': en, 'fr': fr, 'es': es, 'de': de}
_MUD = (_T('Coperto di fango', 'Mud-covered', 'Couvert de boue', 'Cubierto de barro', 'Schlammbedeckt'),
        _T('Ogni zona cambia tabella da sola, in base al proprio stato.', 'Each zone switches table on its own, depending on its own state.', 'Chaque zone change de table séparément, selon son propre état.', 'Cada zona cambia de tabla por separado, según su propio estado.', 'Jede Zone wechselt ihre Tabelle einzeln, je nach eigenem Zustand.'))
_AGN = (_T('Corazza rotta / raffreddata', 'Armor broken / cooled', 'Armure brisée / refroidie', 'Coraza rota / enfriada', 'Panzer gebrochen / abgekühlt'),
        _T('Ogni zona cambia tabella quando la sua corazza è danneggiata.', 'Each zone switches table when its armor is damaged.', 'Chaque zone change de table quand son armure est endommagée.', 'Cada zona cambia de tabla cuando su coraza está dañada.', 'Jede Zone wechselt die Tabelle, wenn ihr Panzer beschädigt ist.'))
_JHO = (_T('Furia', 'Enraged', 'Enragé', 'Furia', 'Wütend'),
        _T('Tutte le zone in modalità furia (il petto si ammorbidisce).', 'All zones while enraged (the chest softens).', 'Toutes les zones en mode rage (le poitrail s\'attendrit).', 'Todas las zonas en modo furia (el pecho se ablanda).', 'Alle Zonen im Wutmodus (die Brust wird weicher).'))
ALTN = {0: (_T('Stato 2', 'State 2', 'État 2', 'Estado 2', 'Zustand 2'),
            _T('Seconda tabella delle stesse parti (em_status), usata dal gioco in un altro stato del mostro; quale stato non è decodificato.',
               'A second table of the same parts (em_status), used by the game in another state of the monster; which state is not decoded.',
               'Deuxième table des mêmes parties (em_status), utilisée par le jeu dans un autre état du monstre ; lequel n\'est pas décodé.',
               'Segunda tabla de las mismas partes (em_status), usada por el juego en otro estado del monstruo; cuál no está descodificado.',
               'Zweite Tabelle derselben Teile (em_status), die das Spiel in einem anderen Zustand des Monsters nutzt; welcher, ist nicht entschlüsselt.')),
        8: _MUD, 54: _MUD, 19: _AGN, 57: _AGN, 7: _JHO, 71: _JHO,
        24: (_T('Stato 2', 'State 2', 'État 2', 'Estado 2', 'Zustand 2'),
             _T('Tabelle alternative dello stato 2 di Alatreon.', "Alternate tables for Alatreon's state 2.", "Tables alternatives de l'état 2 d'Alatreon.", 'Tablas alternativas del estado 2 de Alatreon.', 'Alternative Tabellen für Alatreons Zustand 2.'))}   # 3U row cut imp shot fire water ice thunder dragon KO -> app order (thunder before ice)
# Hunter's Notes ecology: HNote rows 0-72 in the notes' order; each text names or describes its species, which gives
# this row -> monster list
ECO_ORDER = [27, 34, 23, 28, 36, 33, 30, 31, 32, 26, 10, 11, 13, 48, 17, 21, 22, 29, 50, 76, 49, 77, 12, 14, 45, 42, 43, 44, 3,
             51, 8, 54, 9, 55, 46, 73, 1, 62, 63, 2, 64, 65, 6, 58, 4, 52, 5, 53, 16, 56, 18, 47, 15, 68, 69, 19, 57, 59, 60, 61,
             41, 72, 66, 67, 74, 20, 70, 7, 25, 85, 24, 75, 71]
ECO = {em: {l: rom.text('HNote', l)[i].replace('\n', ' ').replace('- ', '').strip() for l in L} for i, em in enumerate(ECO_ORDER)}
RENDER = load('monrender') if os.path.exists(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'monrender.json')) else {}
monsters = []
for m in load('monsters'):
    o = {'id': m['id'], 'n': m['n'], 'hp': m['hp'], 'small': not m['large'], 'breaks': [], 'zones': []}
    if str(m['id']) in ICONS_MON: o['icon'] = ICONS_MON[str(m['id'])]
    if m['id'] in ECO: o['eco'] = ECO[m['id']]
    if m.get('large') and m.get('ail') is not None: o['ail'] = m['ail']; o['traps'] = m['traps']
    if m.get('large') and m.get('weak'): o['weak'] = m['weak']; o['cap'] = m['cap']
    if m.get('large') and m.get('rage'): o['rage'] = m['rage']
    pic = RENDER.get(str(m['id']))   # tools/monrender.py: posed picture + part map (+ hidden parts)
    if pic:
        o['img'] = pic['img']
        if pic['rle']: o['zmap'] = {'w': pic['w'], 'h': pic['h'], 'rle': pic['rle'], **({'under': pic['under']} if pic.get('under') else {})}
    for i, z in enumerate(m.get('zones', [])):
        o['zones'].append({'n': zname(z['kn'], i), 'v': [z['v'][k] for k in ZORD], 'alt': [z['alt'][k] for k in ZORD] if z.get('alt') else None})
    if any(z['alt'] for z in o['zones']): o['altn'], o['altd'] = ALTN.get(m['id'], ALTN[0])
    if m.get('rew'):
        rew = {}
        for r, key in enumerate(('lr', 'hr', 'g')):
            R = m['rew'][r]
            if not any(R.get(k) for k in ('body', 'tail', 'capture', 'breaks')): continue
            carve = []
            if R.get('body'): carve.append({'k': 0, 'n': R['bodyN'], 'lot': R['body']})
            if R.get('tail'): carve.append({'k': 1, 'n': R['tailN'], 'lot': R['tail']})
            br = R.get('breaks', [])
            kn = m.get('breakKn') or []
            breaks = []
            for j, lot in enumerate(br):
                last = j == len(br) - 1 and (j >= len(kn) or not kn[j])
                if last: continue
                nm = kn[j][6:] if j < len(kn) and kn[j] else None
                breaks.append({'part': j + 1, 'lot': lot, 'zn': zname(nm, j) if nm else None})
            x = {'carve': carve, 'tail': bool(R.get('tail')), 'shiny': R.get('shiny') or None, 'capture': R.get('capture') or None,
                 'breaks': breaks}
            if br and (len(br) > len(kn) or not kn[-1]): x['reward'] = br[-1]
            rew[key] = x
        if rew: o['rew'] = rew
        o['breaks'] = [{'n': b['zn'], 'k': 'b'} for b in (rew.get('lr') or rew.get('hr') or rew.get('g') or {'breaks': []})['breaks'] if b['zn']]
    monsters.append(o)

# ---------------------------------------------------------------- quests
import struct
LVL = [struct.unpack_from('<8f', rom.b(0xc384a0 + 32 * k, 32)) for k in range(128)]
MHP = {m['id']: m['hp'] for m in load('monsters')}
QM = rom.text('QuestMap', sub='GUI/font/questdata')
maps = [{l: rom.texts('QuestMap', i, sub='GUI/font/questdata')[l] for l in L} for i in range(len(QM))]
quests = []
for q in load('quests'):
    lot = lambda r: [[i, n, c if c else 100] for i, n, c in r]   # chance 0 = the slot always given
    o = {k: q[k] for k in ('id', 'reg', 'rank', 'star', 'map', 'n', 'goal', 'fail', 'client', 'desc', 'time', 'fee', 'reward', 'hrp', 'obj')}
    if q.get('cond'): o['cond'] = {l: v.replace('\n', ' ') for l, v in q['cond'].items()}
    # quest monster record (11 bytes): +3 how many, +4 row of the level table for HP, +5 / +6 rows for the other columns,
    # +8 base size, +9 size table, +10 rank; level table USA 0xc384a0: 128 rows of 8 f32, column 0 = HP multiplier
    # (HP = floor(f32(base HP * mult)), as Tri's em_rank_rec)
    o['mons'] = []
    for m in q['mons']:
        r = m['raw']; base = MHP.get(m['em'])
        hp = int(struct.unpack('<f', struct.pack('<f', base * LVL[r[4]][0]))[0]) if base and r[4] < 128 else None
        # +7 = level roll: 0 none, 1 the HP and attack rows move by -2..+2 levels (weights 10/25/25/20/20, table 0xc394a4;
        # with Felyne Weakener -2/-1/0 at 20/35/45, 0xc394ba) at spawn, 0x5c50dc -> 0x5c1008; the third row is not rolled
        hpr = None
        if base and r[7] == 1 and r[4] < 128:
            hs = [int(struct.unpack('<f', struct.pack('<f', base * LVL[min(127, max(0, r[4] + d))][0]))[0]) for d in (-2, 2)]
            hpr = [min(hs), max(hs)]
        o['mons'].append({'em': m['em'], 'n': max(1, r[3]), 'lv': r[4], 'roll': r[7], 'size': m['size'], 'hp': hp, 'hpr': hpr,
                          'atk': round(LVL[r[5]][1], 2) if r[5] < 128 else None, 'def': round(LVL[r[6]][2], 2) if r[6] < 128 else None})
    if q['rank'] == 4: o['rank'] = 1 if q['reg'] == 'v' else 2; o['flag4'] = 1   # rank byte 4: same rank as the star group
    o['rows'] = [lot(q['rA']), [], []]
    o['rows2'] = lot(q['rB'])
    o['subRw'] = [0, 0]; o['ko'] = 0
    if q.get('sup'):
        agg = {}
        for it, n in q['sup']: agg[(it, n)] = agg.get((it, n), 0) + 1
        o['sup'] = [[it, n, 0] for (it, n), c in agg.items()]
    quests.append(o)
# HP range of each large monster by kind of quest (village low / high, port low / high / G), for the summary card
RHP = {}
for q in quests:
    k = ('v' if q['rank'] == 0 else 'vh') if q['reg'] == 'v' else {0: 'lr', 1: 'hr', 2: 'g'}.get(q['rank']) if q['reg'] == 'c' else None
    if not k: continue
    for x in q['mons']:
        if x['hp']:
            lo, hi = x['hpr'] or [x['hp'], x['hp']]
            r = RHP.setdefault(x['em'], {}).setdefault(k, [lo, hi]); r[0] = min(r[0], lo); r[1] = max(r[1], hi)
for o in monsters:
    if not o['small'] and o['id'] in RHP: o['rankhp'] = RHP[o['id']]

ICONS = load('icons')
# item colour numbers 0-10: the Tri palette (same numbers); 11-13 (Diablos sand, Zinogre blue, Deviljho green) picked by
# eye: the 3U colour table is not located on the cartridge yet
item_icons = {'colors': ['#f5f5f5', '#e1505c', '#69bf83', '#9fbbff', '#f7cf65', '#c3a3d1', '#9bdff0', '#f79a65', '#f8889d',
                         '#add56d', '#aaaaaa', '#d9c497', '#6f7fe0', '#4f9a5f'],
              'cell': ICONS['cell'], 'cols': ICONS['cols'], 'atlas': ICONS['atlas'], 'eq': ICONS['eq']}

# monster materials: items in a monster's carve / capture / break lists, with the lowest rank they come from
RK = {'lr': 'LR', 'hr': 'HR', 'g': 'G'}
for m in monsters:
    for rk, R in (m.get('rew') or {}).items():
        lots = [c['lot'] for c in R['carve']] + [R.get('shiny') or [], R.get('capture') or []] + [b['lot'] for b in R['breaks']]
        for lot in lots:
            for it, _, _ in lot:
                o = items.get(str(it))
                if not o or o['g'] in ('ammo', 'deco', 'coin'): continue
                if m['id'] not in o['mon']: o['mon'].append(m['id'])
                if o['g'] != 'm' or ['LR', 'HR', 'G'].index(RK[rk]) < ['LR', 'HR', 'G'].index(o.get('r', 'G')): o['r'] = RK[rk]
                o['g'] = 'm'
# generic drops (Wyvern Tear, Monster Bone...) shared by many monsters stay listed under "other" of the materials tab
# gathering points (tools/gathering.py) and, on item pages, where each item can be gathered
for it, val, _ in load('shops')['commodities']:
    if str(it) in items: items[str(it)]['vbuy'] = val
gathering = load('gathering')
for g in gathering:
    for s in g['sets']:
        for ar in s['areas']:
            for pt in ar['pts']:
                for it, n, w in pt['lot']:
                    o = items.get(str(it))
                    if o is None: continue
                    tot = sum(x[2] for x in pt['lot'])
                    ch = round(100 * w / tot) if tot else 0
                    src = o.setdefault('gsrc', [])
                    e = next((x for x in src if x[:3] == [g['map'], s['k'], ar['a']]), None)
                    if e: e[3] = max(e[3], ch); e[4] += 1
                    else: src.append([g['map'], s['k'], ar['a'], ch, 1])
                    if o['g'] == 'oth': o['g'] = 'gen'
# item sources from quests: main rewards A (r 0) / B (r 3) with the chance, supply boxes
for q in quests:
    for r, lot in ((0, q['rows'][0]), (3, q.get('rows2') or [])):
        for it, n, ch in lot:
            o = items.get(str(it))
            if o is not None: o.setdefault('qsrc', []).append([q['id'], r, ch])
    for it, n, late in q.get('sup', []):
        o = items.get(str(it))
        if o is not None: o.setdefault('supsrc', []).append([q['id'], n, late])
# recipe materials with no name on the cartridge (Item00 row 'DUMMY'): the HellHunter / Shadow Shades armor
# asks for item 1433, a downloadable item whose name came with the download; listed so the link has a page
DLC_N = {'en': 'Downloadable item', 'it': 'Oggetto scaricabile', 'fr': 'Objet téléchargeable', 'es': 'Objeto descargable', 'de': 'Download-Gegenstand'}
DLC_D = {'en': 'Its name is not on the cartridge: it came with downloadable content.',
         'it': 'Il nome non è sulla cartuccia: arrivava con un contenuto scaricabile.',
         'fr': 'Son nom n\'est pas sur la cartouche : il venait avec un contenu téléchargeable.',
         'es': 'Su nombre no está en el cartucho: llegaba con un contenido descargable.',
         'de': 'Sein Name steht nicht auf dem Modul: er kam mit einem Download-Inhalt.'}
for e in weapons + armor:
    for f in ('cr', 'up'):
        for it in (e.get(f) or {}):
            if str(it) not in items:
                items[str(it)] = {'n': {l: f'{DLC_N[l]} #{it}' for l in L}, 'd': dict(DLC_D), 'g': 'oth', 'mon': [], 'dlc': True}
# spit cooking (0x92c428): the meat's result is chosen by the cooking timer against a row of 0xc8a478
# {rare from, well-done from, well-done length, 0, 0} picked by the spit in hand (pD5C+0x564: 0xa5 -> row 1,
# 0xa6 -> row 2); stages 1 rare, 2 well-done, 4 burnt; 0 (taken off before rare) keeps the meat
spit_rows = [[rom.s16(0xc8a478 + 10 * i + 2 * j) for j in range(3)] for i in range(3)]
for it, st in ((50, 1), (51, 2), (52, 4)):
    if str(it) in items: items[str(it)].setdefault('special', []).append(['spit', st])
DB = {
    'v': datetime.date.today().isoformat(), 'game': 'mh3u',
    'langs': {'it': 'Italiano', 'en': 'English', 'fr': 'Français', 'es': 'Español', 'de': 'Deutsch'},
    'el': el, 'ailn': ailn, 'elicon': {}, 'ailicon': {}, 'kinds': kinds, 'terms': terms, 'g3u': G3U,
    'monsters': monsters, 'quests': quests, 'maps': maps, 'gathering': gathering, 'itemIcons': item_icons, 'charmGen': load('charms'), 'shops': load('shops'), 'farm': load('farmfleet')['farm'], 'fleet': load('farmfleet')['fleet'], 'awards': load('awards'), 'moga': load('mogawoods'), 'hhNotes': load('hhnotes'), 'hhSongs': load('hhsongs'), 'menuicons': load('menuicons'), 'kitchen': load('kitchen'), 'chacha': load('chacha'), 'motions': load('motions'), 'angerDef': {m['id']: m['rage']['def'] for m in load('monsters') if m.get('large') and m.get('rage')}, 'argosy': load('argosy'), 'combos': [{k: c[k] for k in ('n', 'a', 'b', 'r', 'rate', 'min', 'max', 'dist', 'flags')} for c in load('combos')], 'spit': {'meat': 46, 'spits': [[165, 1], [166, 2]], 'rows': spit_rows}, 'items': items, 'weapons': weapons, 'armor': armor, 'series': series, 'decos': decos,
    'skills': skills, 'acts': S['acts'], 'actn': actn, 'actd': actd, 'treed': treed,
}
# the game's text markup (<COLO n>...</COLO>, <ICON ...>) is not shown by the app
TAG = re.compile(r'</?(COLO|ICON|SIZE|PAD)[^>]*>')
def clean(o):
    if isinstance(o, str): return TAG.sub('', o)
    if isinstance(o, list): return [clean(x) for x in o]
    if isinstance(o, dict): return {k: clean(v) for k, v in o.items()}
    return o
DB = {k: (v if k in ('itemIcons',) else clean(v)) for k, v in DB.items()}
js = '/* Generated by tools/build.py - do not edit */\nwindow.DB=' + json.dumps(DB, ensure_ascii=False, separators=(',', ':')) + ';\n'
open(os.path.join(ROOT, 'app', 'data.js'), 'w').write(js)
print('app/data.js', len(js) // 1024, 'KiB:', len(weapons), 'weapons,', len(armor), 'armor,', len(series), 'sets,', len(decos), 'decos,', len(items), 'items')
# service worker: a cache name derived from the app's files, so every build is noticed (cache-first worker)
import hashlib
APP = os.path.join(ROOT, 'app')
h = hashlib.sha1()
for f in ('index.html', 'style.css', 'setsearch.js', 'app.js', 'charms3u.js', 'data.js', 'icon-v2.svg', 'manifest.webmanifest',
          *('icons/' + x for x in sorted(os.listdir(os.path.join(APP, 'icons'))))):
    h.update(open(os.path.join(APP, f), 'rb').read())
sw = os.path.join(APP, 'sw.js')
src = open(sw).read()
open(sw, 'w').write(re.sub(r"const CACHE = '[^']*';", "const CACHE = 'mh3u-db-%s';" % h.hexdigest()[:10], src))
print('sw.js cache', h.hexdigest()[:10])
