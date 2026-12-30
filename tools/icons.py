"""Item / equipment icon atlas of MH3U -> data/icons.json
GUI/Texture/common/td_icon_ID (TEX 0xA5, 512x512 ETC1A4, decoded by tex3ds.py): grayscale icons in cells of 22x22,
10 per row; the item table's icon byte is the cell. Equipment cells by equipment kind: table at USA 0xb9154f
(kind 1 body .. 5 helm, 6 talisman, 7.. weapon types). The game tints the cells with the item colour; the colour
table of 3U is not located yet, the app uses the Tri palette for the same colour numbers."""
import base64, io, json, os
from PIL import Image
import rom, tex3ds

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data')
CELL, COLS, ROWS = 22, 10, 13
KINDS = ['Body', 'Arm', 'Waist', 'Leg', 'Helm', 'talisman', 'GS', 'SnS', 'Hammer', 'Lance', 'HBG', None, 'LBG', 'LS',
         'SwAxe', 'GL', 'Bow', 'DB', 'HH']


def main():
    b = open(os.path.join(rom.ARCX, 'GUI', 'Texture', 'common', 'td_icon_ID.241f5deb'), 'rb').read()
    img = tex3ds.decode(b).crop((0, 0, CELL * COLS, CELL * ROWS))
    bio = io.BytesIO(); img.save(bio, 'PNG', optimize=True)
    eq = {k: rom.u8(0xb9154f + i) for i, k in enumerate(KINDS) if k}
    # monster icons: GUI/Texture/common/td_icon_m_ID_eng (512x512 ETC1A4), 9 x 9 cells of 54 px; cell of monster em =
    # u16 table at USA 0xb91572[em]
    mb = open(os.path.join(rom.ARCX, 'GUI', 'Texture', 'common', 'td_icon_m_ID_eng.241f5deb'), 'rb').read()
    mi = tex3ds.decode(mb)
    mon = {}
    for em in range(1, 86):
        cell = rom.u16(0xb91572 + 2 * em)
        if not cell and em not in (27,): continue
        ic = mi.crop(((cell % 9) * 54, (cell // 9) * 54, (cell % 9) * 54 + 54, (cell // 9) * 54 + 54))
        bio2 = io.BytesIO(); ic.save(bio2, 'PNG', optimize=True)
        mon[em] = 'data:image/png;base64,' + base64.b64encode(bio2.getvalue()).decode()
    json.dump({'cell': CELL, 'cols': COLS, 'atlas': 'data:image/png;base64,' + base64.b64encode(bio.getvalue()).decode(),
               'eq': eq, 'mon': mon}, open(os.path.join(OUT, 'icons.json'), 'w'))
    print('atlas', len(bio.getvalue()), 'bytes; equipment cells', eq)


if __name__ == '__main__':
    main()
