"""Decoder of the MT Framework 3DS textures ('TEX\\0', version 0xA5) used by MH3U -> PIL images.
Header (0x14 bytes): u32 magic, u32 version/flags, u32 a: mip count (bits 0-5), width (bits 6-18), height
(bits 19-31), u32 b: format (bits 8-15). Formats seen: 0x0C ETC1A4, 0x0B ETC1, 0x10 A8?/L8, 0x07 RGBA5551 ...
3DS layout: 8x8 tiles in Morton order; ETC1 blocks of 4x4 grouped by 2x2 inside each tile."""
import struct
from PIL import Image

TAB = [[2, 8, -2, -8], [5, 17, -5, -17], [9, 29, -9, -29], [13, 42, -13, -42],
       [18, 60, -18, -60], [24, 80, -24, -80], [33, 106, -33, -106], [47, 183, -47, -183]]


def clamp(v): return 0 if v < 0 else 255 if v > 255 else v


def etc1_block(w):
    """64-bit ETC1 word -> 16 RGB tuples, index = x*4 + y (ETC1 pixel order)."""
    hi, lo = w >> 32, w & 0xFFFFFFFF
    diff, flip = (hi >> 1) & 1, hi & 1
    t1, t2 = (hi >> 5) & 7, (hi >> 2) & 7
    if diff:
        r1, g1, b1 = (hi >> 27) & 31, (hi >> 19) & 31, (hi >> 11) & 31
        dr, dg, db = [((hi >> s) & 7) - (8 if (hi >> s) & 4 else 0) for s in (24, 16, 8)]
        r2, g2, b2 = r1 + dr, g1 + dg, b1 + db
        ex = lambda c: (c << 3) | (c >> 2)
        c1 = (ex(r1), ex(g1), ex(b1)); c2 = (ex(r2 & 31), ex(g2 & 31), ex(b2 & 31))
    else:
        ex = lambda c: c * 17
        c1 = (ex((hi >> 28) & 15), ex((hi >> 20) & 15), ex((hi >> 12) & 15))
        c2 = (ex((hi >> 24) & 15), ex((hi >> 16) & 15), ex((hi >> 8) & 15))
    out = [None] * 16
    for i in range(16):
        x, y = i // 4, i % 4
        sub = (y >= 2) if flip else (x >= 2)
        base, t = (c2, t2) if sub else (c1, t1)
        idx = ((lo >> i) & 1) | (((lo >> (16 + i)) & 1) << 1)
        d = TAB[t][[0, 1, 2, 3][idx]] if False else TAB[t][{0: 0, 1: 1, 2: 2, 3: 3}[idx]]
        out[i] = (clamp(base[0] + d), clamp(base[1] + d), clamp(base[2] + d))
    return out


def _etc(data, w, h, alpha):
    img = Image.new('RGBA', (w, h)); px = img.load()
    o = 0
    for ty in range(0, h, 8):
        for tx in range(0, w, 8):
            for by in (0, 4):
                for bx in (0, 4):
                    a = None
                    if alpha:
                        a = struct.unpack_from('<Q', data, o)[0]; o += 8
                    word = struct.unpack_from('<Q', data, o)[0]; o += 8
                    cols = etc1_block(word)
                    for i in range(16):
                        x, y = i // 4, i % 4
                        al = ((a >> (4 * i)) & 15) * 17 if alpha else 255
                        X, Y = tx + bx + x, ty + by + y
                        if X < w and Y < h: px[X, Y] = cols[i] + (al,)
    return img


def morton(i):
    x = (i & 1) | ((i >> 1) & 2) | ((i >> 2) & 4)
    y = ((i >> 1) & 1) | ((i >> 2) & 2) | ((i >> 3) & 4)
    return x, y


def _raw(data, w, h, bpp, conv):
    img = Image.new('RGBA', (w, h)); px = img.load()
    o = 0; step = bpp // 8 if bpp >= 8 else 0
    for ty in range(0, h, 8):
        for tx in range(0, w, 8):
            for i in range(64):
                x, y = morton(i)
                if bpp == 4:
                    v = (data[o + i // 2] >> (4 * (i & 1))) & 15
                    c = conv(v)
                else:
                    c = conv(int.from_bytes(data[o + i * step:o + (i + 1) * step], 'little'))
                if tx + x < w and ty + y < h: px[tx + x, ty + y] = c
            o += 64 * bpp // 8
    return img


FMT = {
    0x0C: ('etc1a4', None), 0x0B: ('etc1', None),
    0x01: ('raw', (32, lambda v: ((v >> 24) & 255, (v >> 16) & 255, (v >> 8) & 255, v & 255))),          # RGBA8888
    0x02: ('raw', (16, lambda v: (((v >> 11) & 31) * 255 // 31, ((v >> 6) & 31) * 255 // 31, ((v >> 1) & 31) * 255 // 31, 255 if v & 1 else 0))),  # RGBA5551
    0x03: ('raw', (16, lambda v: (((v >> 11) & 31) * 255 // 31, ((v >> 5) & 63) * 255 // 63, (v & 31) * 255 // 31, 255))),  # RGB565
    0x04: ('raw', (16, lambda v: (((v >> 12) & 15) * 17, ((v >> 8) & 15) * 17, ((v >> 4) & 15) * 17, (v & 15) * 17))),  # RGBA4444
    0x07: ('raw', (8, lambda v: (255, 255, 255, v))),                                                     # A8
    0x10: ('raw', (8, lambda v: (v, v, v, 255))),                                                         # L8
    0x11: ('raw', (8, lambda v: ((v >> 4) * 17, (v >> 4) * 17, (v >> 4) * 17, (v & 15) * 17))),          # LA44
    0x0E: ('raw', (4, lambda v: (255, 255, 255, v * 17))),                                                # A4
}


def header(b):
    assert b[:4] == b'TEX\0', b[:4]
    a, f = struct.unpack_from('<II', b, 8)
    return {'mips': a & 0x3F, 'w': (a >> 6) & 0x1FFF, 'h': (a >> 19) & 0x1FFF, 'fmt': (f >> 8) & 0xFF, 'f': f}


def decode(b, fmt=None):
    hd = header(b); fm = fmt if fmt is not None else hd['fmt']
    data = b[0x10 + 4 * max(1, hd['mips']):]   # after the header, one u32 offset per mip level
    kind, arg = FMT[fm]
    if kind == 'etc1a4': return _etc(data, hd['w'], hd['h'], True)
    if kind == 'etc1': return _etc(data, hd['w'], hd['h'], False)
    return _raw(data, hd['w'], hd['h'], *arg)
