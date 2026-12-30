"""Menu icons of the 3U database -> data/menuicons.json

quest: the quest mark the game shows over a hunter's head (GUI/lobby/npc_statusicon: texture GUI/Texture/common/
td_icon01_ID, rect 80,48-96,64, drawn with one of the vertex colours stored after the rect: 255,255,102 yellow,
255,80,92 red, 105,191,132 green). Taken here in red for the menu (the grayscale cell multiplied by 255,80,92), and
for the quest lists tinted as MHTri tints the same sheet over a hunter who took a quest (its decomp quest_board_accept /
move_work_draw: F01010 red slay / hunt, B4B4B4 grey capture, 10F010 green deliver). The three colours of
npc_statusicon are those of MHTri's NPC talk mark (lb_npc_mark_state_get: an NPC state, not the quest kind), and 3U's
code choosing among them (a sequence of the lobby HUD class, vtable 0xb563d0) was not traced, so the lists follow MHTri.
chachaHead, kayambaHead: the two Shakalaka companions' heads of the village menus; shakalakaHeads: both together,
the section's icon (companion_heads).
fleet, farm: the village menu glyphs of the MHTri Database (its tools/disc/menuicons.js, from the Tri disc), copied
from that app's data so the two apps show the same icons for those sections."""
import base64, io, json, os, re, struct
from PIL import Image, ImageChops
import rom, tex3ds

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', 'data', 'menuicons.json')
TRI = os.path.expanduser('~/Progetti/mhtri-database/app/data.js')


def quest_mark(which='red'):
    lay = open(os.path.join(rom.ARCX, 'GUI', 'lobby', 'npc_statusicon.22948394'), 'rb').read()
    o = lay.find(struct.pack('<4f', 80, 48, 96, 64)); assert o > 0
    cols = [struct.unpack_from('<4f', lay, o + 16 + 16 * i) for i in range(3)]
    if isinstance(which, tuple):   # an explicit tint (the quest list marks, below)
        cols = [which + (255,)]
    pick = {'red': lambda c: c[0] == 255 and c[1] < 128, 'yellow': lambda c: c[0] == 255 and c[1] == 255 and c[2] < 128,
            'green': lambda c: c[1] > c[0] and c[1] > c[2]}.get(which, lambda c: True)
    red = next(c for c in cols if pick(c))
    atlas = tex3ds.decode(open(os.path.join(rom.ARCX, 'GUI', 'Texture', 'common', 'td_icon01_ID.241f5deb'), 'rb').read()).convert('RGBA')
    cell = atlas.crop((80, 48, 96, 64))
    tint = Image.new('RGBA', cell.size, tuple(int(v) for v in red[:3]) + (255,))
    out = ImageChops.multiply(cell, tint); out.putalpha(cell.getchannel('A'))
    bio = io.BytesIO(); out.save(bio, 'PNG', optimize=True)
    return 'data:image/png;base64,' + base64.b64encode(bio.getvalue()).decode()


def companion_heads():
    """Cha-Cha and Kayamba heads of the village menus (GUI/Texture/lobby/td_M_v_c8_00_ID: Cha-Cha in his Acorn-like
    sprout mask at 485,161-505,191, Kayamba in his blue horned mask at 480,199-511,222), each on a transparent square."""
    im = tex3ds.decode(open(os.path.join(rom.ARCX, 'GUI', 'Texture', 'lobby', 'td_M_v_c8_00_ID.241f5deb'), 'rb').read()).convert('RGBA')
    out = {}
    def uri(img):
        bio = io.BytesIO(); img.save(bio, 'PNG', optimize=True); return 'data:image/png;base64,' + base64.b64encode(bio.getvalue()).decode()
    cha, kay = im.crop((484, 160, 506, 192)), im.crop((479, 198, 512, 223))
    for k, c in (('chachaHead', cha), ('kayambaHead', kay)):
        s = max(c.size); sq = Image.new('RGBA', (s, s), (0, 0, 0, 0)); sq.paste(c, ((s - c.width) // 2, (s - c.height) // 2)); out[k] = uri(sq)
    # both heads, the section's icon: Cha-Cha behind on the left, Kayamba in front on the right, on a 44 px square
    both = Image.new('RGBA', (44, 44), (0, 0, 0, 0)); both.alpha_composite(cha, (0, 3)); both.alpha_composite(kay, (11, 16))
    out['shakalakaHeads'] = uri(both)
    return out


def tri_glyphs():
    s = open(TRI, encoding='utf8').read()
    m = re.search(r'"menuicons":(\{.*?\})', s)
    mi = json.loads(m.group(1))
    return {k: mi[k] for k in ('fleet', 'farm')}


if __name__ == '__main__':
    # quest list marks: tinted as MHTri draws its quest mark over a hunter who took a quest (MHTri decomp
    # menu_quest.cpp quest_board_accept / lobby_hud.cpp move_work_draw), on the same sheet drawing of 3U
    d = {'quest': quest_mark(), 'questKill': quest_mark((0xF0, 0x10, 0x10)), 'questCap': quest_mark((0xB4, 0xB4, 0xB4)),
         'questGather': quest_mark((0x10, 0xF0, 0x10)), **companion_heads(), **tri_glyphs()}
    json.dump(d, open(OUT, 'w'), separators=(',', ':'))
    print({k: len(v) for k, v in d.items()})
