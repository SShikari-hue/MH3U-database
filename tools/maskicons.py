"""Cha-Cha and Kayamba's Masks as pictures -> app/img/mask/<model folder>.svg, listed in data/maskicons.json
{model folder: path} (files, not inside data.js, so the app loads a picture only when a page shows it)

The game has no 2D art of the Masks (its menus show the 3D model), so each Mask is drawn from its own model:
romfs ainpc/maskNN/mod/maskNN (MT Framework 3DS 'MOD', version 0xE6) with its base texture maskNN_BM (TEX, tex3ds.py; its alpha is not transparency, the model draws opaque).
MOD: header u16 version, u16 bones, u16 primitives, u16 materials, u32 vertices, u32 indices, ...; offsets at 0x28:
  bones, ?, materials (names), primitives (0x30 bytes: +0 u16 shader (0xE6C8 / 0xE6D8 = the black outline shell, skipped), +2 u16 vertex count, +0x0A u8 vertex stride, +0x0B u8 4, +0x0C u32 first vertex (the indices are absolute),
  +0x18 u32 first index, +0x1C u32 index count; triangle strips), vertex buffer, index buffer (u16).
  Vertex of stride 28: f32 x3 position, s8 x4 normal, f32 x2 uv (v from the bottom), u8 x4 bones/weights.
Drawn as in MHTri-database tools/disc/maskicons.js: front and a little from the side, lit from the upper left,
flat-coloured triangles split to about 4 units of a 64 viewBox, coloured by their texels, hidden ones dropped by a
depth buffer, in paths grouped by colour. Which model a Mask uses: the app's own list (MASK_MODEL in chacha data)."""
import base64, glob, json, math, os, struct
import rom, tex3ds

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'maskicons.json')
IMG = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'app', 'img', 'mask')


def read_model(folder):
    f = glob.glob(os.path.join(rom.ARCX, 'ainpc', folder, 'mod', folder + '.58a15856'))[0]
    d = open(f, 'rb').read()
    assert d[:4] == b'MOD\0' and struct.unpack_from('<H', d, 4)[0] == 0xE6
    nprim = struct.unpack_from('<H', d, 8)[0]
    off = struct.unpack_from('<8I', d, 0x20)
    vb, ib = off[6], off[7]
    t = glob.glob(os.path.join(rom.ARCX, 'ainpc', folder, 'mod', folder + '_BM.*'))
    tex = tex3ds.decode(open(t[0], 'rb').read()).convert('RGBA') if t else None
    tris = []
    for k in range(nprim):
        p = off[5] + 0x30 * k
        if struct.unpack_from('<H', d, p)[0] in (0xE6C8, 0xE6D8): continue   # the black outline shell (toon edge)
        stride, v0 = d[p + 0x0A], struct.unpack_from('<I', d, p + 0x0C)[0]
        i0, n = struct.unpack_from('<II', d, p + 0x18)
        assert stride == 28, stride
        vert = lambda i: (struct.unpack_from('<3f', d, vb + 28 * i), struct.unpack_from('<2f', d, vb + 28 * i + 16))
        idx = struct.unpack_from('<%dH' % n, d, ib + 2 * i0)
        for j in range(n - 2):
            a, b, c = idx[j], idx[j + 1], idx[j + 2]
            if a == b or b == c or a == c: continue
            tri = (vert(a), vert(b), vert(c)) if j % 2 == 0 else (vert(b), vert(a), vert(c))
            tris.append(tri)
    return tris, tex


def draw(tris, tex, yaw=0.35, pitch=-0.12, V=64, E=4.0, Z=12):
    cy, sy, cp, sp = math.cos(yaw), math.sin(yaw), math.cos(pitch), math.sin(pitch)
    def rot(v):
        x, y, z = v
        x, z = cy * x + sy * z, -sy * x + cy * z
        y, z = cp * y - sp * z, sp * y + cp * z
        return x, y, z
    R = [[rot(p) for p, _ in t] for t in tris]
    xs = [v[0] for t in R for v in t]; ys = [v[1] for t in R for v in t]
    sc = V * 0.94 / max(max(xs) - min(xs), max(ys) - min(ys)); mx = (min(xs) + max(xs)) / 2; my = (min(ys) + max(ys)) / 2
    L = [a / math.sqrt(0.98) for a in (0.3, 0.5, 0.8)]
    px = tex.load() if tex else None; TW, TH = (tex.size if tex else (1, 1))
    def texel(u, v):
        return px[int(math.floor(u * TW)) % TW, int(math.floor((1 - v) * TH)) % TH]
    pieces = []
    def split(a, b, c, sh):
        e = max(math.hypot(a[0] - b[0], a[1] - b[1]), math.hypot(b[0] - c[0], b[1] - c[1]), math.hypot(c[0] - a[0], c[1] - a[1]))
        if e > E:
            m = lambda p, q: tuple((x + y) / 2 for x, y in zip(p, q))
            ab, bc, ca = m(a, b), m(b, c), m(c, a)
            for t in ((a, ab, ca), (ab, b, bc), (ca, bc, c), (ab, bc, ca)): split(*t, sh)
            return
        col = (170, 150, 120)
        if px:
            acc = [0, 0, 0]; n = 0
            for w1, w2 in ((1 / 3, 1 / 3), (2 / 3, 1 / 6), (1 / 6, 2 / 3), (1 / 6, 1 / 6)):
                w0 = 1 - w1 - w2; t = texel(w0 * a[3] + w1 * b[3] + w2 * c[3], w0 * a[4] + w1 * b[4] + w2 * c[4])
                acc = [acc[k] + t[k] for k in range(3)]; n += 1
            col = tuple(x / n for x in acc)
        pieces.append(((a, b, c), (a[2] + b[2] + c[2]) / 3, tuple(min(255, round(x * sh / Z) * Z) for x in col)))
    for t, p in zip(tris, R):
        a = [p[1][k] - p[0][k] for k in range(3)]; b = [p[2][k] - p[0][k] for k in range(3)]
        n = (a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]); nl = math.sqrt(sum(q * q for q in n)) or 1
        sh = 0.45 + 0.55 * abs(sum(n[k] * L[k] for k in range(3)) / nl)
        v = [((q[0] - mx) * sc + V / 2, V / 2 - (q[1] - my) * sc, q[2] * sc, uv[0], uv[1]) for q, (_, uv) in zip(p, t)]
        split(v[0], v[1], v[2], sh)
    S = V * 8; zb = [-1e30] * (S * S); idb = [-1] * (S * S)
    for qi, (tri, _, _) in enumerate(pieces):
        (X0, Y0, Z0), (X1, Y1, Z1), (X2, Y2, Z2) = [(q[0] * 8, q[1] * 8, q[2]) for q in tri]
        den = (Y1 - Y2) * (X0 - X2) + (X2 - X1) * (Y0 - Y2)
        if abs(den) < 1e-9: continue
        for y in range(max(0, int(min(Y0, Y1, Y2))), min(S - 1, int(max(Y0, Y1, Y2)) + 1) + 1):
            Y = y + .5
            for x in range(max(0, int(min(X0, X1, X2))), min(S - 1, int(max(X0, X1, X2)) + 1) + 1):
                X = x + .5
                w0 = ((Y1 - Y2) * (X - X2) + (X2 - X1) * (Y - Y2)) / den
                if w0 < 0: continue
                w1 = ((Y2 - Y0) * (X - X2) + (X0 - X2) * (Y - Y2)) / den
                if w1 < 0 or w0 + w1 > 1: continue
                z = w0 * Z0 + w1 * Z1 + (1 - w0 - w1) * Z2; i = y * S + x
                if z > zb[i]: zb[i] = z; idb[i] = qi
    vis = sorted((pieces[i] for i in set(idb) if i >= 0), key=lambda q: q[1])
    f = lambda x: ('%.1f' % x).rstrip('0').rstrip('.')
    groups = {}
    for tri, _, col in vis:
        c = '#%02x%02x%02x' % col
        groups.setdefault(c, []).append('M' + 'L'.join(f(q[0]) + ' ' + f(q[1]) for q in tri) + 'z')
    body = ''.join('<path fill="%s" stroke="%s" d="%s"/>' % (c, c, ''.join(d)) for c, d in groups.items())
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d"><g stroke-width=".25" stroke-linejoin="round">%s</g></svg>' % (V, V, body), len(vis)


if __name__ == '__main__':
    out = {}
    for folder in sorted(os.path.basename(p) for p in glob.glob(os.path.join(rom.ARCX, 'ainpc', 'mask*'))):
        tris, tex = read_model(folder)
        svg, n = draw(tris, tex)
        os.makedirs(IMG, exist_ok=True)
        open(os.path.join(IMG, folder + '.svg'), 'w').write(svg)
        out[folder] = 'img/mask/' + folder + '.svg'
        print(folder, len(tris), 'triangles ->', n, 'pieces', '%.1f KB' % (len(svg) / 1024))
    json.dump(out, open(OUT, 'w'))
