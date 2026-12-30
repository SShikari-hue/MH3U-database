"""Monster pictures with the part map of the Damage tab -> app/img/mon/emNNN.png + data/monrender.json
{em: {img, w, h, rle, under}}, drawn as MHTri-weakness / MHTri-database draw theirs: the model posed on a frame of
its own animation, seen from the side with the head on the left, hitzone rows of the parts on every pixel and the
parts the picture cannot show (inside the body or under another part) in a second layer, drawn striped by the app.

Model: romfs enemy/emNNN/mod/emNNN (MT Framework 3DS MOD 0xE6). Header: u16 bones at 6, u16 meshes at 8, u32
palettes at 0x24, offsets at 0x20 (bones, ?, ?, groups, materials, meshes, vertices, indices: off[2] bones,
off[5] meshes, off[6] vertex buffer, off[7] index buffer), bounding box minimum at 0x50.
Bones: 24-byte infos {u8 id, u8 parent index (255 root), u8, u8, f32 radius, f32 length, f32 x3 offset}, 64-byte
local matrices (row vectors; in the bind pose a translation only), 64-byte matrices IW = D x inverse(bind world),
D = dequantisation (scale, then + box minimum), a 256-byte id -> index table, then the palettes: {u32 count,
24 bone indices}. Mesh (0x30 bytes): u16 shader (0xE6C8 / 0xE6D8 = outline shell, left out), stride at 0xA, index
start / count at 0x18 / 0x1C, palette at 0x25. Vertex: f32 x3 position 0..1, s8 x4 normal, f32 x2 uv, bone
(palette slot) 0 / 1 and weights 0 / 1 at 24..27, tangent, bones / weights 2 / 3 at 32..35 (weights add up to 255).
Skinned position = sum w * (q * IW_b) * W_b, W_b the posed world matrix of the bone.
Motion: romfs enemy/emNNN/mot/mot_emNNN_000 (LMT version 0x42): u16 count at 6, u32 offsets from 8; motion 0x40
bytes {u32 tracks offset, u32 track count, u32 frames, ...}; track 0x24 bytes {u8 buffer type, u8 use (0 local
rotation quaternion, 1 local position, 2 local scale, 4 root motion), u8, u8 bone id, f32 weight, u32 buffer size,
u32 buffer offset, f32 x4 reference value, u32 bounds offset}. The picture uses the reference values: the motion's
first frame (bone local = scale x rotation x translation, row vectors; a bone without track keeps its bind
translation). The skeleton and the picture were checked on Rathalos, Great Jaggi, Deviljho and Rathian.
Parts: romfs enemy/emNNN/em_body ('BDD'): 44-byte shapes {u16 bone, u16 bone 2, u16 kind (2 = capsule between the
two bones), u16 hitzone row, u32, u32, f32 radius, f32 x3 offset on the first bone, f32 x3 on the second}; the
shapes follow their bones into the pose. Every triangle takes the row of the shape closest to its centre
(distance - radius); the rows the picture shows on less than 5 % of their hitboxes' area are drawn under the
covering part (as MHTri-weakness draw.hidden_layer).
Drawing: every mesh takes the albedo texture of its material (mesh u32 at 4, bits 12-23; see textures()), alpha
tested on the 'A' materials, with mipmaps; state / effect layers (OVERLAY) are left out; soft Lambert light on the
skinned vertex normals (s8 x3 at 12), at most the texture's own colour; drawn at 3x and box-filtered down."""
import sys, struct, glob, os, math, json, base64, zlib, re
import rom, tex3ds
from PIL import Image
A = os.path.join(rom.ARCX, 'enemy', 'em%03d') + '/'

# ---------------------------------------------------------------- 4x4 row-vector matrices (flat lists of 16)
def mul(P, Q): return [sum(P[r*4+k]*Q[k*4+c] for k in range(4)) for r in range(4) for c in range(4)]
def xf(v, M): x, y, z = v; return (x*M[0]+y*M[4]+z*M[8]+M[12], x*M[1]+y*M[5]+z*M[9]+M[13], x*M[2]+y*M[6]+z*M[10]+M[14])
def inv(M):
    a = [M[r*4:r*4+4]+[1.0 if r == c else 0.0 for c in range(4)] for r in range(4)]
    for c in range(4):
        p = max(range(c, 4), key=lambda r: abs(a[r][c])); a[c], a[p] = a[p], a[c]; d = a[c][c]
        a[c] = [x/d for x in a[c]]
        for r in range(4):
            if r != c: f = a[r][c]; a[r] = [x-f*y for x, y in zip(a[r], a[c])]
    return [a[r][4+c] for r in range(4) for c in range(4)]
def local(q, t, s):
    x, y, z, w = q
    R = [1-2*(y*y+z*z), 2*(x*y+z*w), 2*(x*z-y*w), 0, 2*(x*y-z*w), 1-2*(x*x+z*z), 2*(y*z+x*w), 0,
         2*(x*z+y*w), 2*(y*z-x*w), 1-2*(x*x+y*y), 0, 0, 0, 0, 1]
    for r in range(3):
        for c in range(3): R[r*4+c] *= s[r]
    R[12], R[13], R[14] = t; return R

# ---------------------------------------------------------------- model, motion, pose
def load_mod(em):
    d = open(A % em + 'mod/em%03d.58a15856' % em, 'rb').read()
    nb, nm = struct.unpack_from('<HH', d, 6); npal = struct.unpack_from('<I', d, 0x24)[0]; off = struct.unpack_from('<8I', d, 0x20)
    b = off[2]; info = [d[b+24*i:b+24*i+4] for i in range(nb)]
    L = [list(struct.unpack_from('<16f', d, b+24*nb+64*i)) for i in range(nb)]
    IW = [list(struct.unpack_from('<16f', d, b+24*nb+64*nb+64*i)) for i in range(nb)]
    R = b+24*nb+128*nb; remap = {i: v for i, v in enumerate(d[R:R+256]) if v != 255}; P0 = R+256
    pals = [list(d[P0+0x1c*k+4:P0+0x1c*k+4+struct.unpack_from('<I', d, P0+0x1c*k)[0]]) for k in range(npal)]
    meshes = []
    for k in range(nm):
        p = off[5]+0x30*k; i0, cnt = struct.unpack_from('<II', d, p+0x18)
        meshes.append(dict(shader=struct.unpack_from('<H', d, p)[0], pal=d[p+0x25], st=d[p+0xa], i0=i0, cnt=cnt))
        meshes[-1]['mat'] = struct.unpack_from('<I', d, p+4)[0] >> 12 & 0xfff
    mn = struct.unpack_from('<3f', d, 0x50)
    nmat = struct.unpack_from('<H', d, 0xa)[0]; mats = [d[off[4]+0x80*k:off[4]+0x80*k+0x80].split(b'\0')[0] for k in range(nmat)]
    return dict(d=d, nb=nb, info=info, L=L, IW=IW, remap=remap, pals=pals, meshes=meshes, vb=off[6], ib=off[7], mn=mn, mats=mats)
def textures(em, M):
    """Albedo texture and alpha test of every material: the material names of the MOD hash (jamcrc) to the materials of
    emNNN.mrl (2749c8a8: u32 material count at 8, texture count at 0xC, texture / material offsets at 0x14 / 0x18;
    texture 0x4C bytes {u32 type (0x241F5DEB texture), u32 x2, path}; material 0x3C bytes {u32 type, u32 name hash,
    u32 command size, ..., u32 command offset at 0x34}); in the commands the texture after the albedo sampler
    0x6C8010FB is the 1-based texture index two words on. 'A' among the flags before '__' = alpha tested (wings)."""
    D = A % em + 'mod/'; f = glob.glob(D + 'em%03d.2749c8a8' % em); H = {}
    if f:
        m = open(f[0], 'rb').read(); nm, nt = struct.unpack_from('<II', m, 8); to, mo = struct.unpack_from('<II', m, 0x14)
        tex = [m[to+0x4c*k+12:to+0x4c*k+0x4c].split(b'\0')[0].decode().split('\\')[-1] if struct.unpack_from('<I', m, to+0x4c*k)[0] == 0x241f5deb else None for k in range(nt)]
        for k in range(nm):
            h = struct.unpack_from('<15I', m, mo+0x3c*k); w = struct.unpack_from('<%dI' % (h[2]//4), m, h[13])
            i = w.index(0x6c8010fb) if 0x6c8010fb in w else None
            if i is not None and w[i+2]: H[h[1]] = tex[w[i+2]-1]
    fall = glob.glob(D+'em%03d_01_BM.*' % em) or glob.glob(D+'*_BM.*'); cache = {}; out = []
    for n in M['mats']:
        t = H.get(zlib.crc32(n) ^ 0xffffffff); tf = (glob.glob(D + t + '.*') if t else None) or fall
        if tf[0] not in cache:
            im = tex3ds.decode(open(tf[0], 'rb').read()).convert('RGBA'); lv = []   # mipmaps: box-filtered halves
            while True:
                lv.append((im.size[0], im.size[1], im.load()))
                if min(im.size) <= 8: break
                im = im.reduce(2)
            cache[tf[0]] = lv
        out.append((cache[tf[0]], b'A' in n.split(b'__')[0][3:]))
    return out
def first_frame(em, motion=None):
    """{bone id: {use: reference value}} of the motion (default: the first one of mot_000)."""
    f = glob.glob(A % em + 'mot/mot_em%03d_000.*' % em)
    if not f: return {}
    d = open(f[0], 'rb').read()
    if d[:3] != b'LMT': return {}
    cnt = struct.unpack_from('<H', d, 6)[0]; offs = struct.unpack_from('<%dI' % cnt, d, 8)
    o = offs[motion] if motion is not None else next((x for x in offs if x), 0)
    if not o: return {}
    to, tc = struct.unpack_from('<2I', d, o); T = {}
    for k in range(tc):
        t = to+0x24*k; T.setdefault(d[t+3], {})[d[t+1]] = struct.unpack_from('<4f', d, t+0x10)
    return T
def world(M, T=None):
    W = [None]*M['nb']
    for i in range(M['nb']):
        Lb = M['L'][i]; tr = (T or {}).get(M['info'][i][0], {})
        loc = Lb if not tr else local(tr.get(0, (0, 0, 0, 1)), tr.get(1, Lb[12:15])[:3], tr.get(2, (1, 1, 1))[:3])
        p = M['info'][i][1]; W[i] = loc if p == 255 else mul(loc, W[p])
    return W
# materials drawn over the body only in some states or as effects, left out of the picture (the mesh under them is
# complete): glows (ray, thornray, light, add), Agnaktor's heat (hot01-06), Gigginox's sac (mayu, rankai), inflated
# throat / chest sacs (bust, fukuro), Nibelsnarf's sand camouflage (gitai), Deviljho's alpha layer (body_a)
OVERLAY = re.compile(rb'ray|hot\d|_add|light|mayu|rankai|bust|fukuro|gitai|body_a$')
def skinned(M, W, Wb):
    d = M['d']; S = [mul(M['IW'][i], W[i]) for i in range(M['nb'])]; tris = []
    N = [mul(inv(Wb[i]), W[i]) for i in range(M['nb'])]   # bind -> pose, for the normals
    for m in M['meshes']:
        if m['shader'] in (0xE6C8, 0xE6D8) or OVERLAY.search(M['mats'][m['mat']]): continue
        pal = M['pals'][m['pal']] if m['pal'] < len(M['pals']) else list(range(M['nb'])); st = m['st']
        idx = struct.unpack_from('<%dH' % m['cnt'], d, M['ib']+2*m['i0']); cache = {}
        def V(i):
            if i in cache: return cache[i]
            o = M['vb']+st*i; q = struct.unpack_from('<3f', d, o); uv = struct.unpack_from('<2f', d, o+16); n0 = struct.unpack_from('<3b', d, o+12)
            bi = [d[o+24], d[o+25]] + ([d[o+32], d[o+33]] if st >= 36 else []); bw = [d[o+26], d[o+27]] + ([d[o+34], d[o+35]] if st >= 36 else [])
            tot = sum(bw) or 1; x = y = z = 0.0; nx = ny = nz = 0.0
            for b, w in zip(bi, bw):
                if not w: continue
                k = pal[b] if b < len(pal) else b; p = xf(q, S[k]); f = w/tot; x += p[0]*f; y += p[1]*f; z += p[2]*f
                Q = N[k]; nx += f*(n0[0]*Q[0]+n0[1]*Q[4]+n0[2]*Q[8]); ny += f*(n0[0]*Q[1]+n0[1]*Q[5]+n0[2]*Q[9]); nz += f*(n0[0]*Q[2]+n0[1]*Q[6]+n0[2]*Q[10])
            nl = math.sqrt(nx*nx+ny*ny+nz*nz) or 1
            cache[i] = ((x, y, z), uv, (nx/nl, ny/nl, nz/nl)); return cache[i]
        for j in range(m['cnt']-2):
            a, b, c = idx[j], idx[j+1], idx[j+2]
            if a == b or b == c or a == c: continue
            tris.append((V(a), V(b), V(c), m['mat']))
    return tris
def body(em, M, Wb, Wp):
    """Part capsules (row, radius, a, b) moved with their bones from the bind pose into the pose."""
    f = glob.glob(A % em + 'em_body*')
    if not f: return []
    d = open(f[0], 'rb').read(); n = struct.unpack_from('<I', d, 8)[0]; out = []
    s = math.sqrt(sum(x*x for x in mul(M['IW'][0], Wb[0])[0:3]))   # dequantisation scale
    def bindpos(bi, loc):   # bone-local offset (quantised units, as the old renderer read it) -> model space
        Mx = M['IW'][bi]; Q = [[Mx[r*4+c]/s for c in range(3)] for r in range(3)]; t = Mx[12:15]
        v = [loc[k]-t[k] for k in range(3)]
        return tuple(sum(v[c]*Q[r][c] for c in range(3))+M['mn'][r] for r in range(3))
    follow = {}
    for k in range(n):
        o = 0x10+44*k; a, b, typ, zone, fl, _ = struct.unpack_from('<4H2I', d, o); r, x1, y1, z1, x2, y2, z2 = struct.unpack_from('<7f', d, o+16)
        if a not in M['remap']: continue
        ia = M['remap'][a]; ib = M['remap'][b] if typ == 2 and b in M['remap'] else ia
        for i in (ia, ib):
            if i not in follow: follow[i] = mul(inv(Wb[i]), Wp[i])
        p1 = xf(bindpos(ia, (x1, y1, z1)), follow[ia]); p2 = xf(bindpos(ib, (x2, y2, z2)), follow[ib]) if ib != ia or typ == 2 else p1
        out.append((zone, r, p1, p2))
    return out

# ---------------------------------------------------------------- drawing
def dseg(p, a, b):
    ab = [b[i]-a[i] for i in range(3)]; ap = [p[i]-a[i] for i in range(3)]; L = sum(x*x for x in ab)
    t = 0 if L == 0 else max(0, min(1, sum(ab[i]*ap[i] for i in range(3))/L))
    return math.sqrt(sum((ap[i]-t*ab[i])**2 for i in range(3)))
def render(em, W=440, yaw=-70, pitch=15, out=None, motion=None):
    M = load_mod(em); Wb = world(M); Wp = world(M, first_frame(em, motion))
    tris = skinned(M, Wp, Wb); B = body(em, M, Wb, Wp); TX = textures(em, M)
    cy, sy = math.cos(math.radians(yaw)), math.sin(math.radians(yaw)); cp, sp = math.cos(math.radians(pitch)), math.sin(math.radians(pitch))
    def R(v):
        x, y, z = v; x, z = cy*x+sy*z, -sy*x+cy*z; y, z = cp*y-sp*z, sp*y+cp*z; return x, y, z
    P = []
    for t in tris:
        c = tuple(sum(v[0][i] for v in t[:3])/3 for i in range(3))
        zone = min(B, key=lambda s: dseg(c, s[2], s[3])-s[1])[0] if B else 255
        P.append(([(R(v[0]), v[1], R(v[2])) for v in t[:3]], zone, TX[t[3]] if t[3] < len(TX) else TX[0]))
    xs = [q[0][0] for t, *_ in P for q in t]; ys = [q[0][1] for t, *_ in P for q in t]
    x0, x1, y0, y1 = min(xs), max(xs), min(ys), max(ys); sc = (W-8)/max(x1-x0, y1-y0); H = int((y1-y0)*sc)+8; Wd = int((x1-x0)*sc)+8
    SS = 3 if W > 200 else 1   # supersampling: drawn at 3x, then box-filtered down (the part map takes the centre sample)
    Z = [[-1e30]*Wd*SS for _ in range(H*SS)]; ZB = [[255]*Wd*SS for _ in range(H*SS)]; img = Image.new('RGBA', (Wd*SS, H*SS), (0, 0, 0, 0)); px = img.load()
    Lt = (-0.35, 0.55, 0.75); ln = math.sqrt(sum(a*a for a in Lt)); Lt = tuple(a/ln for a in Lt)
    def lit(n):   # soft two-sided Lambert on the smooth vertex normal, never above the texture's own colour
        if n[2] < 0: n = (-n[0], -n[1], -n[2])
        return 0.5+0.5*max(0.0, n[0]*Lt[0]+n[1]*Lt[1]+n[2]*Lt[2])
    for t, zone, (mips, alpha) in P:
        (a, ua, na), (b, ub, nb), (c, uc, nc) = t; la, lb, lc = lit(na), lit(nb), lit(nc)
        S = [(((q[0]-x0)*sc+4)*SS, ((y1-q[1])*sc+4)*SS, q[2]) for q in (a, b, c)]
        px2 = abs((S[1][0]-S[0][0])*(S[2][1]-S[0][1])-(S[2][0]-S[0][0])*(S[1][1]-S[0][1])) or 1e-9
        tx2 = abs((ub[0]-ua[0])*(uc[1]-ua[1])-(uc[0]-ua[0])*(ub[1]-ua[1]))*mips[0][0]*mips[0][1]
        TW, TH, tp = mips[max(0, min(len(mips)-1, round(0.5*math.log2(tx2/px2)) if tx2 > px2 else 0))]
        mnx, mxx = max(0, int(min(p[0] for p in S))), min(Wd*SS-1, int(max(p[0] for p in S))+1)
        mny, mxy = max(0, int(min(p[1] for p in S))), min(H*SS-1, int(max(p[1] for p in S))+1)
        (Ax, Ay, Az), (Bx, By, Bz), (Cx, Cy, Cz) = S
        den = (By-Cy)*(Ax-Cx)+(Cx-Bx)*(Ay-Cy)
        if abs(den) < 1e-9: continue
        for yy in range(mny, mxy+1):
            for xx in range(mnx, mxx+1):
                w0 = ((By-Cy)*(xx-Cx)+(Cx-Bx)*(yy-Cy))/den; w1 = ((Cy-Ay)*(xx-Cx)+(Ax-Cx)*(yy-Cy))/den; w2 = 1-w0-w1
                if w0 < -0.01 or w1 < -0.01 or w2 < -0.01: continue
                z = w0*Az+w1*Bz+w2*Cz
                if z <= Z[yy][xx]: continue
                u = w0*ua[0]+w1*ub[0]+w2*uc[0]; v = w0*ua[1]+w1*ub[1]+w2*uc[1]
                r, g, bb, al = tp[int(u % 1*TW) % TW, int((1-v % 1)*TH) % TH]
                if alpha and al < 128: continue
                Z[yy][xx] = z; ZB[yy][xx] = zone; sh = w0*la+w1*lb+w2*lc
                px[xx, yy] = (int(r*sh), int(g*sh), int(bb*sh), 255)
    img = img.convert('RGBa').reduce(SS).convert('RGBA'); ZN = [[ZB[y*SS+SS//2][x*SS+SS//2] for x in range(Wd)] for y in range(H)]
    if out: img.save(out)
    # hidden rows (MHTri-weakness draw.hidden_layer): project every capsule (2D capsule under this orthographic view)
    caps = []
    for zone, r, p1, p2 in B:
        a, b = R(p1), R(p2)
        caps.append((zone, ((a[0]-x0)*sc+4, (y1-a[1])*sc+4, a[2]), ((b[0]-x0)*sc+4, (y1-b[1])*sc+4, b[2]), r*sc))
    area, vis = {}, {}; cover = {}
    for yy in range(H):
        for xx in range(Wd):
            if ZN[yy][xx] != 255: vis[ZN[yy][xx]] = vis.get(ZN[yy][xx], 0)+1
    for zone, (ax, ay, az), (bx, by, bz), r in caps:
        dx, dy = bx-ax, by-ay; L = dx*dx+dy*dy
        for yy in range(max(0, int(min(ay, by)-r)), min(H, int(max(ay, by)+r)+2)):
            for xx in range(max(0, int(min(ax, bx)-r)), min(Wd, int(max(ax, bx)+r)+2)):
                if ZN[yy][xx] == 255: continue
                qx, qy = xx+.5, yy+.5; t = 0 if L == 0 else max(0, min(1, ((qx-ax)*dx+(qy-ay)*dy)/L))
                if (qx-ax-t*dx)**2+(qy-ay-t*dy)**2 <= r*r:
                    z = az+t*(bz-az); c = cover.setdefault((xx, yy), {})
                    if zone not in c or z > c[zone]: c[zone] = z
    for c in cover.values():
        for zone in c: area[zone] = area.get(zone, 0)+1
    hidden = {z for z, a in area.items() if a > 50 and vis.get(z, 0) < 0.05*a}
    U = [[255]*Wd for _ in range(H)]
    for (xx, yy), c in cover.items():
        hz = [(z, d) for z, d in c.items() if z in hidden and ZN[yy][xx] != z]
        if hz: U[yy][xx] = max(hz, key=lambda e: e[1])[0]
    return img.size, ZN, U, B, hidden

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
# em: (yaw, pitch) where the default does not show the parts well: Barioth side on, Gigginox from a little below (its
# red belly, as MHTri-weakness draws it)
VIEW = {5: (-90, 10), 53: (-90, 10), 4: (-90, -5), 52: (-90, -5)}
# em: motion index of mot_000 where the first motion is not a clear pose: Ceadeus, Goldbeard Ceadeus, Abyssal
# Lagiacrus (swimming), Dire Miralis (crouched), Rathian (gliding -> standing, wings folded), Agnaktor (diving -> head
# up), Barioth (walking), Lagiacrus (tail stretched out)
MOTION = {20: 19, 70: 19, 69: 33, 75: 2, 1: 36, 62: 36, 63: 36, 19: 6, 57: 6, 5: 12, 53: 12, 15: 27, 68: 27}
def rle(Z):
    flat = [v for row in Z for v in row]; o = bytearray(); k = 0
    while k < len(flat):
        v = flat[k]; n = 1
        while k + n < len(flat) and flat[k + n] == v and n < 255: n += 1
        o += bytes([v, n]); k += n
    return base64.b64encode(bytes(o)).decode()
def main(only=None):
    os.makedirs(os.path.join(OUT, 'app', 'img', 'mon'), exist_ok=True)
    path = os.path.join(OUT, 'data', 'monrender.json')
    out = json.load(open(path)) if only and os.path.exists(path) else {}
    for m in json.load(open(os.path.join(OUT, 'data', 'monsters.json'))):
        em = m['id']
        if only and em not in only: continue
        if not os.path.exists(A % em + 'mod/em%03d.58a15856' % em): continue
        try:
            yaw, pitch = VIEW.get(em, (-70, 15))
            p = os.path.join(OUT, 'app', 'img', 'mon', 'em%03d.png' % em)
            (w, h), Z, U, B, hid = render(em, yaw=yaw, pitch=pitch, out=p, motion=MOTION.get(em))
        except Exception as e:
            print('em%03d' % em, 'skipped:', e); continue
        nz = len(m.get('zones', []))
        Z = [[v if v < nz else 255 for v in row] for row in Z]; U = [[v if v < nz else 255 for v in row] for row in U]
        has_u = any(v != 255 for row in U for v in row)
        out[str(em)] = {'img': 'img/mon/em%03d.png' % em, 'w': w, 'h': h, 'rle': rle(Z) if B and nz else None,
                        'under': rle(U) if B and nz and has_u else None}
        print('em%03d' % em, w, h, 'hidden rows', sorted(hid), flush=True)
    json.dump(out, open(path, 'w'))
    print(len(out), 'pictures', sum(1 for v in out.values() if v['rle']), 'with part maps')
if __name__ == '__main__': main([int(x) for x in sys.argv[1:]] or None)
