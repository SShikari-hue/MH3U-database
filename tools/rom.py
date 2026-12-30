"""Access to the MH3U (USA) ROM: code.bin tables and GMD texts.
Paths: MH3U_ROM (romfs + code.bin, default ~/Progetti/mhtri-to-3u/rom3u), MH3U_ARCX (ARCs extracted, default
~/Progetti/mh3u-work/arcx). Code addresses are virtual (file offset + 0x100000)."""
import os, struct, glob
from textfmt import read_gmd

ROM = os.environ.get('MH3U_ROM', os.path.expanduser('~/Progetti/mhtri-to-3u/rom3u'))
ARCX = os.environ.get('MH3U_ARCX', os.path.expanduser('~/Progetti/mh3u-work/arcx'))
CODE = open(os.path.join(ROM, 'code.bin'), 'rb').read()
BASE = 0x100000
LANGS = {'en': 'eng', 'it': 'ita', 'fr': 'fre', 'es': 'spa', 'de': 'ger'}


def b(addr, n): return CODE[addr - BASE:addr - BASE + n]
def u8(a): return CODE[a - BASE]
def s8(a): return struct.unpack_from('<b', CODE, a - BASE)[0]
def u16(a): return struct.unpack_from('<H', CODE, a - BASE)[0]
def s16(a): return struct.unpack_from('<h', CODE, a - BASE)[0]
def u32(a): return struct.unpack_from('<I', CODE, a - BASE)[0]
def f32(a): return struct.unpack_from('<f', CODE, a - BASE)[0]


_T = {}
def text(name, lang='en', sub='GUI/font'):
    """List of strings of GMD file <name>_<lang> (lang = en/it/fr/es/de)."""
    k = (name, lang, sub)
    if k not in _T:
        f = glob.glob(os.path.join(ARCX, sub, '%s_%s.*' % (name, LANGS[lang])))
        assert f, (name, lang, sub)
        _T[k] = [s.replace('\r', '') for s in read_gmd(f[0])]
    return _T[k]


def texts(name, i, sub='GUI/font'):
    """{lang: string} for row i of GMD file <name>."""
    return {l: text(name, l, sub)[i].strip() for l in LANGS}
