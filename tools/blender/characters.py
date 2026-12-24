"""Genera tutti i pezzi modulari del personaggio -> assets/chars.bin + chars.json
   blender -b --python tools/blender/characters.py -- [filtro]"""
import sys, os, json, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from sdf import *
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
for o in list(bpy.data.objects): bpy.data.objects.remove(o)

Z = {k: i for i, k in enumerate('A B C GLOW DARK METAL SKIN HAIR EYE IRIS PUPIL LIP BROW WHITE GOLD SKIN2'.split())}
UA, FA = .24, .21; _d = .70710678; SX, SY = .312, 1.405
def _arm(L): return (round(SX + L * _d, 4), round(SY - L * _d, 4), 0)
def _r(c): return (-c[0], c[1], c[2])
BONES = [('hips', -1, (0, .95, 0)), ('spine', 0, (0, 1.07, 0)), ('chest', 1, (0, 1.22, -.005)), ('neck', 2, (0, 1.475, -.004)), ('head', 3, (0, 1.555, 0)),
 ('clavL', 2, (.05, 1.42, 0)), ('uarmL', 5, _arm(0)), ('farmL', 6, _arm(UA)), ('handL', 7, _arm(UA + FA)),
 ('clavR', 2, (-.05, 1.42, 0)), ('uarmR', 9, _r(_arm(0))), ('farmR', 10, _r(_arm(UA))), ('handR', 11, _r(_arm(UA + FA))),
 ('ulegL', 0, (.1035, .93, 0)), ('llegL', 13, (.1035, .50, 0)), ('footL', 14, (.1035, .085, 0)),
 ('ulegR', 0, (-.1035, .93, 0)), ('llegR', 16, (-.1035, .50, 0)), ('footR', 17, (-.1035, .085, 0)),
 ('tail0', 0, (0, .97, -.10)), ('tail1', 19, (0, .84, -.26)), ('tail2', 20, (0, .80, -.46)),
 ('cape0', 2, (0, 1.42, -.12)), ('cape1', 22, (0, 1.08, -.17)), ('cape2', 23, (0, .72, -.21)),
 ('wingL', 2, (.06, 1.34, -.13)), ('wingR', 2, (-.06, 1.34, -.13)), ('hairb', 4, (0, 1.72, -.12))]
B = {b[0]: i for i, b in enumerate(BONES)}
SH = V(SX, SY, 0); D = norm((1, -1, 0)); N = norm((-1, -1, 0)); T = V(0, 0, 1); EL = SH + D * UA; WL = UA + FA; WR = SH + D * WL
arm_s = lambda q: (q - SH) @ D     # 0 spalla, UA gomito, WL polso
RF = np.stack([D, N, T], 1); A3 = lambda a, n=0, z=0: SH + D * a + N * n + T * z      # riferimento del braccio: a verso la mano, n verso il corpo
abox = lambda p, a, n, z, h, r=.01: box(mx(p), A3(a, n, z), h, r, RF)
above = lambda p, y: y - p[..., 1]
below = lambda p, y: p[..., 1] - y

# ---------- corpo base: blocchi smussati ----------
AW = .075; LX, LW, LD = .1035, .1015, .108
def trunk(p): return box(p, (0, 1.1875, 0), (.210, .2875, .112), .022)
def neck(p): return cyl(p, (0, 1.44, -.004), (0, 1.60, -.004), .058, .006)
def arms(p, fat=0): return smin(abox(p, (UA - .066) / 2, 0, 0, ((UA + .066) / 2, AW, AW), .016), abox(p, UA + FA / 2, 0, 0, (FA / 2, AW, AW), .016), .016) - fat
def hand(p, g=0): return abox(p, WL + .048, 0, 0, (.048, AW - .003, AW - .003), .018) - g
def legs(p, fat=0): q = mx(p); return smin(box(q, (LX, .7025, 0), (LW, .2025, LD), .018), box(q, (LX, .3075, 0), (LW, .1925, LD), .018), .016) - fat
def foot(p, g=0): return smax(box(mx(p), (LX, .058, .012), (LW, .058, .121), .018) - g, -p[..., 1] + .002, .004)

# ---------- testa ----------
HS = 1.14; HC = V(0, 1.55, 0)
def H(*c): return tuple((V(*c) - HC) * HS + HC)      # punto in spazio testa -> mondo
def inhead(f): return lambda p: f((p - HC) / HS + HC) * HS
HR, HZ, HT, HB, HK = .102, -.004, 1.790, 1.566, .030      # cilindro della testa: raggio, centro z, cima, fondo, smusso
def drum(p, o=0): return cyl(p, (0, HB - o, HZ), (0, HT + o, HZ), HR + o, HK + o * .6)
_head = drum
headh = inhead(_head)
def human(p): return smin(headh(p), neck(p), .03)
def onface(x, y, f=_head, off=0):
    """punto (spazio testa) sulla superficie frontale"""
    z = .16
    for _ in range(60): z -= float(f(V([x, y, z]).reshape(1, 3))[0]) * .7
    return (x, y, z + off)
def facepath(p, pts, r, off=0, f=_head):
    q = [onface(x, y, f, off) for x, y in pts]; rs = r if isinstance(r, (list, tuple)) else [r] * len(q)
    return path(p, q, rs, .004)
def onhead(x, y, o): a = x / HR; return V((HR + o) * np.sin(a), y, HZ + (HR + o) * np.cos(a)), V(np.sin(a), 0, np.cos(a))
def flat(shapes, o=.0009, rings=3):
    """disegni piatti sulla faccia: ogni forma e' un contorno convesso [(x, y)] steso sul cilindro"""
    vs, ns, ts = [], [], []
    for P2 in shapes:
        P2 = np.array(P2, float); rings = 1 if len(P2) < 5 else 3; c = P2.mean(0); b = len(vs); n = len(P2)
        def put(q): v, m = onhead(q[0], q[1], o); vs.append(V(*H(*v))); ns.append(m)
        put(c)
        for k in range(1, rings + 1):
            for q in P2: put(c + (q - c) * k / rings)
        for i in range(n): ts.append((b, b + 1 + i, b + 1 + (i + 1) % n))
        for k in range(rings - 1):
            for i in range(n): a0 = b + 1 + k * n + i; a1 = b + 1 + k * n + (i + 1) % n; ts += [(a0, a0 + n, a1 + n), (a0, a1 + n, a1)]
    vs, ns, ts = np.array(vs), np.array(ns), np.array(ts); f = np.cross(vs[ts[:, 1]] - vs[ts[:, 0]], vs[ts[:, 2]] - vs[ts[:, 0]]); k = (f * ns[ts[:, 0]]).sum(1) < 0; ts[k] = ts[k][:, ::-1]
    return vs, ns, ts
def oval(x, y, a, b, n=22, r=0, sq=2.0):
    t = np.arange(n) / n * 2 * np.pi; c, s_ = np.cos(t), np.sin(t); X = a * np.sign(c) * np.abs(c) ** (2 / sq); Y = b * np.sign(s_) * np.abs(s_) ** (2 / sq); r = np.radians(r); return [(x + u * np.cos(r) - v * np.sin(r), y + u * np.sin(r) + v * np.cos(r)) for u, v in zip(X, Y)]
def both(*sh): return [q for h in sh for q in (h, [(-x, y) for x, y in h])]
def stroke(pts, w):
    """linea spessa con punte tonde, come tanti segmenti convessi"""
    pts = np.array(pts, float); t = np.linspace(0, len(pts) - 1, 15); i = np.minimum(t.astype(int), len(pts) - 2)
    P0 = np.vstack([2 * pts[0] - pts[1], pts, 2 * pts[-1] - pts[-2]]); u = (t - i)[:, None]; a, b, c, d = P0[i], P0[i + 1], P0[i + 2], P0[i + 3]
    Q = .5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u ** 2 + (3 * b - a - 3 * c + d) * u ** 3); W = np.interp(t, np.arange(len(pts)), w if isinstance(w, (list, tuple)) else [w] * len(pts)); g = np.gradient(Q, axis=0); g /= np.linalg.norm(g, axis=1, keepdims=True); m = np.stack([-g[:, 1], g[:, 0]], 1) * W[:, None]
    return [[Q[k] + m[k], Q[k] - m[k], Q[k + 1] - m[k + 1], Q[k + 1] + m[k + 1]] for k in range(len(Q) - 1)] + [oval(*Q[0], W[0], W[0], 10), oval(*Q[-1], W[-1], W[-1], 10)]
def lathe(seg=32):
    pr = [(0, HB), (HR - HK, HB)] + [(HR - HK + HK * np.sin(a), HB + HK - HK * np.cos(a)) for a in np.linspace(0, np.pi / 2, 5)[1:]] + [(HR - HK + HK * np.cos(a), HT - HK + HK * np.sin(a)) for a in np.linspace(0, np.pi / 2, 5)] + [(0, HT)]
    nr = [(0, -1), (0, -1)] + [(np.sin(a), -np.cos(a)) for a in np.linspace(0, np.pi / 2, 5)[1:]] + [(np.cos(a), np.sin(a)) for a in np.linspace(0, np.pi / 2, 5)] + [(0, 1)]
    vs, ns, ts = [], [], []; m = len(pr)
    for i in range(seg):
        a = i / seg * 2 * np.pi
        for (r, y), (nx, ny) in zip(pr, nr): vs.append(V(*H(r * np.sin(a), y, HZ + r * np.cos(a)))); ns.append(V(nx * np.sin(a), ny, nx * np.cos(a)))
        for k in range(m - 1):
            a0 = i * m + k; b0 = ((i + 1) % seg) * m + k
            if k < m - 2: ts.append((a0, b0 + 1, a0 + 1)) 
            else: ts.append((a0, b0, a0 + 1))
            if 0 < k < m - 2: ts.append((a0, b0, b0 + 1))
    return np.array(vs), np.array(ns), np.array(ts)

# ---------- pesi ----------
def w_auto(p, coat=False, side=None):
    """blocchi rigidi: le giunture sono nette, il busto si piega piano. side: 'arm' / 'trunk' quando il pezzo e' gia' stato separato"""
    W = np.zeros((len(p), len(BONES))); q = mx(p); X = p[:, 0]; y = q[:, 1]
    a = (q[:, 0] > ARMX).astype(float) if side is None else np.full(len(p), float(side == 'arm'))
    if coat: a = a * (y > .98)
    s1, s2, s3, s4 = ss(.97, 1.12, y), ss(1.12, 1.30, y), (y > 1.505).astype(float), (y > 1.56).astype(float)
    tr = [1 - s1, s1 * (1 - s2), s2 * (1 - s3), s3 * (1 - s4), s4]
    for i, t in enumerate(tr): W[:, i] = t * (1 - a)
    l = ((y < .908).astype(float) if not coat else ss(.97, .84, y) * .98) * (1 - a)
    hp = W[:, 0].copy(); W[:, 0] = hp * (1 - l); lw = hp * l
    kn = (y < .50).astype(float) if not coat else 0 * y; an = (y < .1155).astype(float)
    Ls = (X > 0).astype(float) if not coat else ss(-.06, .06, X); sa = arm_s(q); e = (sa > UA).astype(float); w = (sa > WL).astype(float)
    for sd, sh in (('L', Ls), ('R', 1 - Ls)):
        on = (X > 0) if sd == 'L' else (X <= 0)
        W[:, B['uarm' + sd]] = a * (1 - e) * on; W[:, B['farm' + sd]] = a * e * (1 - w) * on; W[:, B['hand' + sd]] = a * e * w * on
        W[:, B['uleg' + sd]] = lw * sh * (1 - kn); W[:, B['lleg' + sd]] = lw * sh * kn * (1 - an); W[:, B['foot' + sd]] = lw * sh * kn * an
    return W
ARMX = .2112
def rigid(*names):
    def f(p):
        W = np.zeros((len(p), len(BONES)))
        if len(names) == 1: W[:, B[names[0]]] = 1
        else: W[:, B[names[0]]] = p[:, 0] > 0; W[:, B[names[1]]] = p[:, 0] <= 0
        return W
    return f
def chain(names, axis, cuts, soft=.06, sign=-1):
    """pesi lungo una catena: cuts = coordinate dei giunti; sign -1 = la catena scende lungo l'asse"""
    def f(p):
        W = np.zeros((len(p), len(BONES))); c = p[:, axis] * sign; prev = np.ones(len(p))
        for i, n in enumerate(names):
            nx = ss(cuts[i] * sign - soft, cuts[i] * sign + soft, c) if i < len(cuts) else 0
            W[:, B[n]] = prev * (1 - nx); prev = prev * nx
        return W
    return f
head_w = rigid('head')

# ---------- registro pezzi ----------
PIECES = {}; FILTER = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
class Piece:
    def __init__(s, name, **meta): s.name = name; s.meta = meta; s.parts = []; PIECES[name] = s
    def add(s, zone, f, lo, hi, h, tris, w=w_auto, mode=None):
        """i pezzi del busto e delle gambe si dividono per arto, cosi' ogni blocco si muove da solo"""
        if (lo, hi) in (UP, HD) and w is w_auto or mode: mode = mode or 'both'
        elif (lo, hi) in (LEG, FT): mode = 'legs'
        elif w is w_auto and s.name.startswith('torso_'): mode = 'trunk'      # decori del busto: mai attaccati al braccio
        s.parts.append(('sdf', zone, f, lo, hi, h, tris, w, mode)); return s
    def head(s, zone, f, tris, w=head_w, h=.0055, lo=(-.24, 1.40, -.30), hi=(.24, 2.14, .24)): return s.add(zone, inhead(f), lo, hi, h, tris, w)
    def raw(s, zone, v, n, t, w): s.parts.append(('raw', zone, v, n, t, w)); return s
P = Piece
UP = ((-.80, .84, -.24), (.80, 1.62, .24)); LEG = ((-.28, 0, -.18), (.28, 1.1, .24)); FT = ((-.26, -.01, -.18), (.26, .36, .32)); HD = ((-.80, .88, -.14), (.80, 1.30, .14))
P('body').add('SKIN', trunk, *UP, .009, 360, mode='trunk').add('SKIN', neck, (-.1, 1.42, -.1), (.1, 1.62, .1), .007, 160).add('SKIN', arms, *UP, .009, 640, mode='arm').add('SKIN', hand, *HD, .008, 480, lambda p: rigid('handL', 'handR')(p), mode='arm')\
 .add('SKIN', legs, *LEG, .010, 720).add('SKIN', foot, *FT, .009, 420, lambda p: rigid('footL', 'footR')(p))

# teste: tutte partono dallo stesso cilindro
def drumhead(name, **m): return P('head_' + name, **m).raw('SKIN', *lathe(), head_w)
drumhead('umano')
P('head_robot', noeyes=1, covers=[0]).head('SKIN', lambda p: smax(box(p, (0, 1.678, HZ), (.100, .110, .098), .018), -box(p, (0, 1.672, .115), (.080, .034, .035), .010), .003), 900, h=.0045).head('DARK', lambda p: box(p, (0, 1.672, .066), (.081, .035, .015), .004), 100)\
 .head('GLOW', lambda p: U(box(mx(p), (.038, 1.676, .080), (.020, .016, .006), .004), *[box(p, (x, 1.604, .094), (.007, .010, .004), .002) for x in (-.044, -.022, 0, .022, .044)]), 460, h=.0035)\
 .head('METAL', lambda p: U(cyl(mx(p), (.09, 1.675, HZ), (.124, 1.675, HZ), .030, .006), cyl(p, (0, 1.78, HZ), (0, 1.85, HZ), .006)), 460).head('GLOW', lambda p: sph(p, (0, 1.858, HZ), .017), 160).add('DARK', lambda p: neck(p) - .004, (-.1, 1.42, -.12), (.1, 1.62, .1), .008, 200)
drumhead('teschio', noeyes=1, covers=[0]).raw('DARK', *flat(both(oval(.041, 1.676, .026, .029, r=-8, sq=2.4)) + [[(0, 1.650), (-.0095, 1.630), (.0095, 1.630)]]), head_w).raw('DARK', *flat(stroke([(-.050, 1.603), (0, 1.600), (.050, 1.603)], .0024) + [q for x in (-.036, -.018, 0, .018, .036) for q in stroke([(x, 1.614), (x, 1.589)], .0018)]), head_w)\
 .raw('GLOW', *flat(both(oval(.041, 1.674, .009, .010)), .0018), head_w).add('SKIN', neck, (-.1, 1.42, -.12), (.1, 1.62, .1), .008, 160)
foxear = lambda p: smax(cap(mx(p), (.058, 1.765, -.01), (.086, 1.870, -.02), .036, .007), -ell(mx(p), (.072, 1.815, .020), (.018, .045, .020)), .006)
drumhead('volpe', noears=1).head('SKIN', foxear, 460).head('SKIN2', lambda p: ell(mx(p), (.071, 1.808, .001), (.015, .040, .010)), 120).head('SKIN2', lambda p: box(p, (0, 1.612, .108), (.046, .030, .040), .020), 340).head('DARK', lambda p: box(p, (0, 1.634, .150), (.015, .010, .009), .007), 140, h=.0045)
drumhead('rettile', noears=1).head('SKIN', lambda p: smax(box(p, (0, 1.612, .105), (.066, .030, .048), .020), -U(sph(mx(p), (.020, 1.634, .152), .006), box(p, (0, 1.605, .12), (.08, .0025, .06), .001)), .003), 700, h=.0045)\
 .head('SKIN2', lambda p: U(*[cap(p, (0, a, b), (0, a + c, b - .022), .018, .003) for a, b, c in ((1.782, .045, .045), (1.785, -.005, .055), (1.775, -.055, .050), (1.725, -.095, .030))]), 460)
P('head_pupazzo', noears=1, noeyes=1, covers=[0]).head('WHITE', lambda p: ell(p, (0, 1.680, HZ), (.118, .116, .116)), 900).add('WHITE', neck, (-.1, 1.42, -.12), (.1, 1.62, .1), .008, 160)\
 .head('C', lambda p: cap(p, (0, 1.672, .10), (.012, 1.662, .21), .020, .004), 160)\
 .head('DARK', lambda p: U(sph(mx(p), (.040, 1.712, .100), .014), *[sph(mx(p), (x, y, z), .0085) for x, y, z in ((0, 1.615, .092), (.025, 1.620, .090), (.047, 1.634, .084))]), 520)

# orecchie
def ear(p, tip=0):
    d = box(mx(p), (.104, 1.672, HZ), (.013, .024, .018), .011)
    return smin(d, cap(mx(p), (.110, 1.682, HZ - .004), (.165, 1.740, -.030), .017, .003), .012) if tip else d
P('ears_umane').head('SKIN', ear, 300, h=.0045)
P('ears_elfo').head('SKIN', lambda p: ear(p, 1), 420, h=.0045, hi=(.28, 2.1, .2), lo=(-.28, 1.4, -.3))
P('ears_gatto').head('HAIR', foxear, 480).head('SKIN2', lambda p: ell(mx(p), (.071, 1.808, .001), (.015, .040, .010)), 120)
bun = lambda p: path(mx(p), [(.038, 1.77, -.02), (.052, 1.88, -.030), (.058, 1.99, -.045)], [.022, .030, .016], .02)
P('ears_coniglio').head('HAIR', bun, 420, hi=(.24, 2.14, .2)).head('SKIN2', lambda p: path(mx(p), [(.043, 1.82, .008), (.052, 1.88, .000), (.057, 1.96, -.020)], [.010, .018, .008], .02), 160, hi=(.24, 2.14, .2))
P('ears_alce').head('A', lambda p: U(path(mx(p), [(.045, 1.77, -.01), (.10, 1.85, -.02), (.12, 1.95, -.02)], [.017, .015, .010], .01), cap(mx(p), (.095, 1.845, -.02), (.160, 1.89, .0), .013, .008), cap(mx(p), (.108, 1.90, -.02), (.070, 1.96, .0), .011, .007)), 620, hi=(.26, 2.1, .2))

# occhi disegnati: contorno scuro, iride colorata, pupilla, luccichio
EX, EY = .041, 1.673
def eyes(name, *layers):
    p = P('eyes_' + name)
    for k, (z, sh) in enumerate(layers): p.raw(z, *flat(both(*sh), .0008 + k * .0007), head_w)
def ov(a, b, dx=0, dy=0, r=0, sq=2.2): return oval(EX + dx, EY + dy, a, b, 24, r, sq)
def clip(sh, k, side=1):   # taglia sopra (side 1) o sotto una retta y = k0 + k1 x
    out = []; f = lambda q: (q[1] - k[0] - k[1] * q[0]) * side; n = len(sh)
    for i in range(n):
        a, b = sh[i], sh[(i + 1) % n]; fa, fb = f(a), f(b)
        if fa <= 0: out.append(a)
        if fa * fb < 0: t = fa / (fa - fb); out.append((a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t))
    return out
gl = [ov(.0040, .0052, -.0045, .0095)]
eyes('normali', ('PUPIL', [ov(.0135, .0215)]), ('IRIS', [ov(.0098, .0135, 0, -.0045)]), ('PUPIL', [ov(.0058, .0088, 0, -.0025)]), ('WHITE', gl))
K = (EY + .0030 - .42 * EX, .42); eyes('decisi', ('PUPIL', [clip(ov(.0165, .0200), K)]), ('IRIS', [clip(ov(.0100, .0125, -.001, -.0050), (K[0] - .003, K[1]))]), ('PUPIL', [ov(.0050, .0060, -.001, -.0055)]), ('WHITE', [ov(.0030, .0034, -.0050, -.0015)]))
K = (EY + .0010, 0); eyes('assonnati', ('PUPIL', [clip(ov(.0160, .0170), K)] + stroke([(EX - .0205, EY + .0015), (EX, EY + .0028), (EX + .0205, EY + .0005)], .0028)), ('IRIS', [clip(ov(.0100, .0115, 0, -.0030), (EY - .0020, 0))]), ('PUPIL', [clip(ov(.0052, .0075, 0, -.0030), (EY - .0020, 0))]), ('WHITE', [ov(.0026, .0026, -.005, -.0055)]))
eyes('spalancati', ('PUPIL', [ov(.0245, .0275)]), ('WHITE', [ov(.0215, .0245)]), ('IRIS', [ov(.0105, .0120)]), ('PUPIL', [ov(.0055, .0065)]), ('WHITE', [ov(.0024, .0028, -.0035, .0045)]))
eyes('felini', ('PUPIL', [ov(.0195, .0170, r=14, sq=1.75)]), ('IRIS', [ov(.0165, .0138, r=14, sq=1.8)]), ('PUPIL', [ov(.0034, .0125)]), ('WHITE', [ov(.0028, .0034, -.0055, .0060)]))
eyes('laser', ('DARK', [ov(.0240, .0130, sq=5)]), ('GLOW', [ov(.0200, .0088, sq=5)]), ('WHITE', [ov(.0130, .0030, sq=4)]))
K = (EY + .0030 - .55 * EX, .55); eyes('demone', ('DARK', [clip(ov(.0225, .0205), K)]), ('GLOW', [clip(ov(.0180, .0165), (K[0] - .0035, K[1]))]), ('DARK', [ov(.0026, .0062, 0, -.0060)]))
def brows(name, pts, r): P('brows_' + name).raw('BROW', *flat(both(*stroke(pts, r)), .0016), head_w)
brows('naturali', [(.024, 1.7060), (.041, 1.7110), (.058, 1.7050)], [.0036, .0042, .0026]); brows('folte', [(.021, 1.7060), (.041, 1.7120), (.062, 1.7050)], [.0066, .0072, .0050])
brows('arrabbiate', [(.018, 1.6935), (.040, 1.7070), (.062, 1.7150)], [.0056, .0054, .0034]); brows('sottili', [(.025, 1.7070), (.042, 1.7135), (.058, 1.7060)], [.0018, .0022, .0014])
brows('triste', [(.021, 1.7170), (.041, 1.7110), (.060, 1.6990)], [.0040, .0044, .0028])
MY = 1.6170
def mouth(name, *layers):
    p = P('mouth_' + name)
    for k, (z, sh) in enumerate(layers): p.raw(z, *flat(sh, .0008 + k * .0007), head_w)
mouth('neutra', ('LIP', stroke([(-.019, MY), (0, MY - .0006), (.019, MY)], .0024)))
SM = [(-.031, MY + .007), (-.016, MY - .0045), (0, MY - .0080), (.016, MY - .0045), (.031, MY + .007)]
mouth('sorriso', ('LIP', stroke(SM, [.0020, .0026, .0028, .0026, .0020])))
mouth('ghigno', ('LIP', stroke([(-.022, MY - .003), (0, MY - .005), (.018, MY), (.030, MY + .0095)], [.0018, .0026, .0028, .0024]) + stroke([(.0250, MY + .0120), (.0350, MY + .0072)], .0018)))
half = lambda w, d, y: [(x, y + .10 * d * (1 - (x / w) ** 2) * 0) for x in np.linspace(w, -w, 7)] + [(-w * np.cos(t), y - d * np.sin(t)) for t in np.linspace(0, np.pi, 17)[1:-1]]
mouth('denti', ('LIP', [half(.037, .0270, MY + .0100)]), ('WHITE', [half(.0335, .0225, MY + .0080)]), ('LIP', stroke([(-.031, MY - .0015), (0, MY - .0020), (.031, MY - .0015)], .0009)))
mouth('zanne', ('LIP', stroke(SM, .0025)), ('WHITE', both([(.0115, MY - .0060), (.0205, MY - .0020), (.0175, MY - .0165)])))

# barba
jaw = lambda p, o: smax(smax(_head(p) - o, below(p, 1.650), .008), U(below(p, 1.625), .060 - np.abs(p[..., 0])), .008)
nomouth = lambda p: box(p, (0, 1.6170, .11), (.036, .0150, .05), .012)
P('beard_corta').head('HAIR', lambda p: smax(smax(jaw(p, .006), -nomouth(p), .004), -p[..., 2] - .005, .006), 700, h=.0045)
P('beard_lunga').head('HAIR', lambda p: smax(smin(smax(jaw(p, .014), -p[..., 2] - .005, .006), box(p, (0, 1.545, .085), (.062, .055, .030), .022), .02), -nomouth(p), .005), 900)
stache = lambda p, k=0: U(*[cap(mx(p), onface(a, y1), onface(b, y2), r1, r2) for a, y1, b, y2, r1, r2 in ((.004, 1.6400, .022, 1.6400, .0095, .0090), (.022, 1.6400, .043, 1.6290 + k, .0090, .0050))])
P('beard_baffi').head('HAIR', stache, 340, h=.004); P('beard_manubrio').head('HAIR', lambda p: U(stache(p), cap(mx(p), onface(.043, 1.6290), onface(.056, 1.6480), .0055, .0028)), 420, h=.004)
P('beard_pizzetto').head('HAIR', lambda p: U(stache(p), box(p, (0, 1.578, .100), (.020, .020, .012), .008)), 460, h=.004)
P('beard_natale').head('WHITE', lambda p: smax(smin(smax(jaw(p, .020), -p[..., 2] - .01, .008), path(p, [(0, 1.560, .07), (0, 1.50, .085), (0, 1.43, .090)], [.070, .058, .028], .03), .02) + .004 * np.sin(p[..., 0] * 130) * np.sin(p[..., 1] * 110), -nomouth(p), .006), 1200, lo=(-.24, 1.28, -.2)).head('WHITE', lambda p: stache(p, -.006) - .004, 300, h=.0045)

# capelli
skul = drum
def tuft(p, L, k=.012):
    d = None
    for a, b, r in L:
        e = cap(p, a, b, r, .004); d = e if d is None else smin(d, e, k)
    return d
import hair; hair.install(globals())
hcap = lambda p, o: smax(skul(p, o), 1.735 - .09 * ss(.03, -.05, p[..., 2]) - p[..., 1], .008)
P('hair_fiamma').head('GLOW', lambda p: smin(hcap(p, .006), tuft(p, [((x, 1.77, z), (x * 1.5 + .012 * np.sin(i * 2.4), 1.90 + .055 * np.cos(i * 1.7), z * 1.2 - .03), .034) for i, (x, z) in enumerate([(0, .04), (.045, .01), (-.045, .01), (.03, -.05), (-.03, -.05), (0, -.09), (.065, -.04), (-.065, -.04)])], .02), .02), 1300, hi=(.24, 2.12, .24))

# cappelli (squash = schiaccia i capelli sopra questa quota, spazio testa)
P('hat_natale', squash=1.745).head('A', lambda p: smin(smax(ell(p, (0, 1.75, -.012), (.112, .10, .122)), above(p, 1.752), .01), path(p, [(0, 1.80, -.01), (.03, 1.90, -.03), (.10, 1.90, -.075), (.145, 1.80, -.10)], [.082, .05, .032, .012], .04), .03), 900).head('WHITE', lambda p: tor(p, (0, 1.757, -.012), .107, .023, 1, (1, 1.10)) + .003 * np.sin(p[..., 0] * 120) * np.sin(p[..., 2] * 120), 700).head('WHITE', lambda p: sph(p, (.150, 1.785, -.103), .029), 200)
P('hat_berretto', squash=1.75).head('A', lambda p: smax(skul(p, .020), above(p, 1.752), .008), 600).head('B', lambda p: smax(I(ell(p, (0, 1.757, .06), (.092, .02, .135))), -p[..., 2] + .04, .01), 300).head('C', lambda p: sph(p, (0, 1.812, -.016), .011), 60)
P('hat_lana', squash=1.735).head('A', lambda p: smax(skul(p, .024), above(p, 1.735), .01) + .0018 * np.sin(np.arctan2(p[..., 0], p[..., 2] + .016) * 40), 900).head('B', lambda p: tor(p, (0, 1.748, -.014), .099, .021, 1, (1, 1.13)) + .002 * np.sin(np.arctan2(p[..., 0], p[..., 2] + .016) * 40), 900).head('C', lambda p: sph(p, (0, 1.835, -.016), .036) + .005 * np.sin(p[..., 0] * 150) * np.sin(p[..., 1] * 150) * np.sin(p[..., 2] * 150), 380)
P('hat_elmetto', squash=1.70).head('A', lambda p: smax(smin(skul(p, .028), box(mx(p), (.10, 1.68, -.02), (.018, .038, .045), .014), .02), above(p, 1.735 - .09 * ss(.03, -.04, p[..., 2])), .008), 1000).head('B', lambda p: U(box(p, (0, 1.80, .092), (.026, .022, .02), .006), box(mx(p), (.114, 1.705, -.02), (.010, .02, .034), .005)), 260).head('DARK', lambda p: U(tor(mx(p), (.0, 1.60, .01), .088, .005, 2, (1, 1.05)), cyl(p, (0, 1.80, .10), (0, 1.80, .135), .013)), 460)
P('hat_futuro', squash=1.55, hideface=1, hideears=1).head('A', lambda p: smax(smin(skul(p, .034), ell(p, (0, 1.61, .015), (.090, .088, .108)), .05), -ell(p, (0, 1.662, .135), (.078, .040, .07)), .012), 1500).head('DARK', lambda p: ell(p, (0, 1.665, .012), (.100, .060, .114)), 500).head('GLOW', lambda p: U(facepath(mx(p), [(.0, 1.595), (.03, 1.60)], .004, .032), box(mx(p), (.120, 1.70, -.01), (.004, .004, .045), .003)), 260).head('B', lambda p: smax(I(np.abs(p[..., 0]) - .016, skul(p, .043)), above(p, 1.72), .004), 340)
P('hat_corona').head('GOLD', lambda p: I(smax(np.abs(np.sqrt(p[..., 0] ** 2 + (p[..., 2] + .014) ** 2) - .098 - .10 * (p[..., 1] - 1.78)) - .006, above(p, 1.765), .003), p[..., 1] - 1.805 - .030 * np.abs(np.sin(np.arctan2(p[..., 0], p[..., 2] + .014) * 4))), 1300, h=.0045).head('C', lambda p: U(*[sph(p, (np.sin(a) * .104, 1.79, -.014 + np.cos(a) * .104), .009) for a in np.arange(8) * np.pi / 4]), 420, h=.0045)
P('hat_corna').head('A', lambda p: path(mx(p), [(.05, 1.75, .03), (.105, 1.80, .035), (.125, 1.88, .02), (.095, 1.95, .005)], [.026, .022, .015, .002], .015) + .002 * np.sin(p[..., 1] * 220), 620).head('B', lambda p: tor(mx(p), (.058, 1.758, .031), .022, .007, 0, rot=rot('z', -40)), 200)
P('hat_strega', squash=1.75).head('A', lambda p: U(smax(ell(p, (0, 1.757, -.012), (.21, .012, .21)), -p[..., 1] + 1.70, .01), path(p, [(0, 1.76, -.012), (0, 1.86, -.02), (.02, 1.95, -.04), (.065, 1.99, -.075)], [.103, .062, .028, .004], .03)), 1000, hi=(.28, 2.14, .28), lo=(-.28, 1.6, -.30)).head('B', lambda p: tor(p, (0, 1.782, -.013), .099, .012), 260).head('GOLD', lambda p: smax(box(p, (0, 1.782, .098), (.018, .016, .006), .003), -box(p, (0, 1.782, .098), (.010, .009, .02), .002), .002), 160, h=.004)
P('hat_cowboy', squash=1.75).head('A', lambda p: U(np.abs(p[..., 1] - 1.757 - 2.6 * np.maximum(np.abs(p[..., 0]) - .07, 0) ** 2 * 3) * .75 - .006 + .5 * np.maximum(np.sqrt((p[..., 0] / 1.0) ** 2 + ((p[..., 2] + .012) / 1.08) ** 2) - .185, 0) * 1.6, smax(smax(ell(p, (0, 1.76, -.012), (.103, .115, .115)), above(p, 1.75), .01), -ell(p, (0, 1.89, -.01), (.018, .035, .10)), .02)), 1300, hi=(.28, 1.98, .28), lo=(-.28, 1.7, -.30)).head('B', lambda p: tor(p, (0, 1.782, -.012), .100, .009, 1, (1, 1.11)), 260)
P('hat_cuffie').head('A', lambda p: I(tor(p, (0, 1.70, -.014), .125, .011, 2), above(p, 1.68)), 400).head('B', lambda p: cyl(mx(p), (.092, 1.655, -.014), (.128, 1.655, -.014), .038, .012), 420).head('GLOW', lambda p: tor(mx(p), (.127, 1.655, -.014), .022, .004, 0), 200)
P('hat_cilindro', squash=1.75).head('A', lambda p: U(cyl(p, (0, 1.752, -.012), (0, 1.763, -.012), .155, .005), cyl(p, (0, 1.75, -.008), (0, 1.94, -.012), .108, .010, .114)), 700).head('B', lambda p: cyl(p, (0, 1.763, -.008), (0, 1.80, -.009), .1115, .004, .1125), 260)
P('hat_aureola').head('GLOW', lambda p: tor(p, (0, 1.895, -.02), .078, .009, 1, rot=rot('x', -8)), 420)
P('hat_ninja', squash=1.55, hideears=1).head('A', lambda p: smax(smin(_head(p) - .010, skul(p, .012), .02), -ell(p, (0, 1.668, .13), (.074, .021, .06)), .008), 1500).head('B', lambda p: smax(I(skul(p, .020), np.abs(p[..., 1] - 1.735) - .016), -p[..., 2] - .2, .004), 420).head('B', lambda p: path(p, [(.01, 1.735, -.13), (.05, 1.68, -.20), (.04, 1.60, -.24)], [.014, .018, .006], .01), 220, w=rigid('hairb'))
P('hat_elfo', squash=1.75).head('A', lambda p: smin(smax(skul(p, .024), above(p, 1.752), .01), path(p, [(0, 1.79, -.02), (0, 1.89, -.05), (0, 1.93, -.13), (0, 1.88, -.19)], [.07, .042, .024, .008], .03), .03), 800, lo=(-.24, 1.6, -.32)).head('B', lambda p: U(*[cap(p, (np.sin(a) * .108, 1.765, -.014 + np.cos(a) * .124), (np.sin(a) * .122, 1.735, -.014 + np.cos(a) * .14), .020, .004) for a in np.arange(12) * np.pi / 6]), 900).head('GOLD', lambda p: sph(p, (0, 1.865, -.198), .017), 120, lo=(-.24, 1.6, -.32))

# accessori viso
vis = lambda p, o: _head(p) - o
P('face_occhiali').head('DARK', lambda p: U(box(mx(p), (.037, 1.664, .108), (.028, .018, .005), .005, rot('y', 14)), box(p, (0, 1.670, .114), (.014, .003, .004), .003), box(mx(p), (.083, 1.669, .048), (.003, .004, .055), .002, rot('y', -12))), 460, h=.004).head('A', lambda p: box(mx(p), (.037, 1.664, .1115), (.024, .014, .004), .004, rot('y', 14)), 160, h=.004)
P('face_tondi').head('GOLD', lambda p: U(tor(mx(p), (.037, 1.664, .111), .024, .003, 2), box(p, (0, 1.670, .114), (.013, .002, .003), .002), box(mx(p), (.083, 1.669, .048), (.002, .003, .055), .002, rot('y', -12))), 520, h=.0035)
P('face_visore').head('A', lambda p: smax(vis(mx(p), .017), np.abs(p[..., 1] - 1.667) - .026, .006), 600).head('GLOW', lambda p: smax(I(vis(mx(p), .0195), -p[..., 2] + .05), np.abs(p[..., 1] - 1.667) - .014, .003), 360)
P('face_ninja').head('A', lambda p: smax(smax(vis(p, .008), below(p, 1.642), .005), above(p, 1.535), .01), 760)
P('face_gas').head('A', lambda p: smin(smax(smax(vis(p, .012), below(p, 1.70), .006), -p[..., 2] - .0, .008), cap(p, (0, 1.60, .09), (0, 1.588, .125), .030, .026), .015), 900).head('DARK', lambda p: U(cyl(mx(p), (.037, 1.664, .09), (.040, 1.664, .118), .024), cyl(p, (0, 1.588, .13), (0, 1.584, .152), .022)), 420).head('B', lambda p: cyl(mx(p), (.045, 1.592, .095), (.085, 1.582, .125), .023), 320).head('GLOW', lambda p: cyl(mx(p), (.0402, 1.664, .112), (.0408, 1.664, .120), .018, .002), 200, h=.004)
P('face_benda').head('DARK', lambda p: U(ell(p, (.037, 1.664, .092), (.027, .024, .012)), I(np.abs(vis(p, .004)) - .002, np.abs(p[..., 1] - 1.672 - p[..., 0] * .45) - .005)), 620, h=.0045)
P('face_hockey').head('A', lambda p: smax(smax(I(smin(_head(p), ell(p, (0, 1.65, .03), (.078, .11, .085)), .04) - .010, -p[..., 2] + .02), -ell(mx(p), (.036, 1.664, .13), (.017, .012, .05)), .004), -U(*[sph(mx(p), c, .0055) for c in ((.012, 1.61, .115), (.035, 1.60, .105), (.0, 1.59, .11), (.022, 1.585, .105))]), .002), 1300, h=.0045).head('C', lambda p: U(cap(p, (0, 1.735, .108), (0, 1.70, .118), .009, .002), cap(mx(p), (.062, 1.62, .083), (.045, 1.625, .094), .008, .002)), 200)
P('face_naso').head('GLOW', lambda p: sph(p, (0, 1.639, .122), .021), 200)
P('face_oni', hidebeard=1).head('A', lambda p: smax(smax(vis(p, .012), below(p, 1.65), .005), -p[..., 2] - .0, .01), 700).head('DARK', lambda p: facepath(p, [(-.04, 1.60), (0, 1.592), (.04, 1.60)], .011, .010), 200, h=.0045).head('WHITE', lambda p: U(cap(mx(p), (.030, 1.594, .098), (.034, 1.626, .110), .007, .002), *[box(mx(p), (x, 1.596, .113 - x * .35), (.004, .007, .004), .002) for x in (.005, .015)]), 320, h=.004)

# ---------- vestiti: busto (blocchi leggermente piu' grandi del corpo) ----------
FZ, TOP = .112, 1.475
def shirt(p, t, y0, s1):
    return U(smax(trunk(p) - t, above(p, y0), .003), smax(arms(p) - t, arm_s(mx(p)) - s1, .003))
collar = lambda p, w=.084, y=1.490, h=.014: smax(box(p, (0, y, HZ), (w, h, w - .004), .012), -cyl(p, (0, 1.44, HZ), (0, 1.56, HZ), .056, .002), .003)
hem = lambda p, t, y, h=.018: I(trunk(p) - t, np.abs(p[..., 1] - y) - h)
cuff = lambda p, t, s, w=.014: I(arms(p) - t, np.abs(arm_s(mx(p)) - s) - w)
def star(p, c, R, th, n=5, inner=.45):
    q = p - V(*c); a = np.arctan2(q[..., 0], q[..., 1]); r = np.sqrt(q[..., 0] ** 2 + q[..., 1] ** 2); k = np.abs(((a / (2 * np.pi) * n) % 1) - .5) * 2
    return I((r - R * (inner + (1 - inner) * k ** 1.3)) * .6, np.abs(q[..., 2]) - th)
front = lambda p, t, sh: I(trunk(p) - t, sh, .06 - p[..., 2])       # sagoma stampata sul davanti
rec = lambda p, x, y, w, h: np.maximum(np.abs(p[..., 0] - x) - w, np.abs(p[..., 1] - y) - h)
CH = ((-.24, .86, .03), (.24, 1.52, .20)); SL = WL - .004
P('torso_maglietta', covers=[1]).add('A', lambda p: shirt(p, .008, .905, .165), *UP, .009, 900).add('A', lambda p: collar(p, .076, 1.484, .010), (-.12, 1.44, -.12), (.12, 1.53, .12), .006, 200).add('B', lambda p: cuff(p, .0115, .158, .009), *UP, .008, 420).add('C', lambda p: front(p, .0105, star(p, (0, 1.27, .1), .085, .1)), *CH, .005, 420)
P('torso_canotta', covers=[]).add('A', lambda p: smax(smax(trunk(p) - .008, above(p, .905), .003), -box(mx(p), (.205, 1.46, 0), (.050, .080, .2), .02), .003), *UP, .008, 700, mode='trunk').add('B', lambda p: U(hem(p, .011, .925, .014), front(p, .0105, I(rec(p, 0, 1.44, .085, .05), -rec(p, 0, 1.46, .070, .055)))), CH[0], CH[1], .0055, 420)
hoodS = lambda p, t=.012: shirt(p, t, .905, SL)
P('torso_felpa', covers=[1, 3, 4]).add('A', hoodS, *UP, .009, 1000).add('B', lambda p: U(hem(p, .016, .925, .022), cuff(p, .016, WL - .022, .020)), *UP, .008, 620)\
 .add('A', lambda p: U(collar(p, .100, 1.497, .022), smax(box(p, (0, 1.445, -.150), (.120, .085, .045), .030), -box(p, (0, 1.535, -.130), (.085, .045, .040), .02), .006)), (-.2, 1.3, -.24), (.2, 1.58, .16), .007, 800, rigid('chest'))\
 .add('A', lambda p: smax(box(p, (0, 1.035, .122), (.120, .060, .014), .008), .72 * (np.abs(p[..., 0]) - .175 + 1.0 * (p[..., 1] - .985)), .004), (-.17, .95, .08), (.17, 1.12, .16), .006, 260).add('C', lambda p: U(box(mx(p), (.042, 1.405, .128), (.006, .070, .006), .004), box(mx(p), (.042, 1.330, .128), (.009, .012, .009), .004)), (-.1, 1.28, .09), (.1, 1.5, .16), .004, 360)
vest = lambda p, t, y0=1.0, y1=1.44: smax(I(trunk(p) - t, y0 - p[..., 1], p[..., 1] - y1), -box(mx(p), (.225, 1.44, 0), (.045, .090, .2), .02), .006)
P('torso_tattica', covers=[1, 3, 4]).add('A', hoodS, *UP, .009, 900).add('B', lambda p: vest(p, .030), *UP, .008, 800, mode='trunk')\
 .add('C', lambda p: U(*[box(p, (x, 1.085, .150), (.040, .052, .020), .008) for x in (-.096, 0, .096)], box(p, (.085, 1.285, .146), (.055, .036, .014), .007)), (-.2, .98, .1), (.2, 1.36, .20), .006, 700, rigid('spine'))\
 .add('DARK', lambda p: U(*[box(p, (x, 1.118, .160), (.041, .016, .013), .005) for x in (-.096, 0, .096)], box(p, (.085, 1.303, .152), (.056, .014, .011), .005), collar(p, .088)), (-.2, .98, -.12), (.2, 1.54, .20), .006, 700, rigid('chest')).add('METAL', lambda p: U(box(p, (-.105, 1.325, .150), (.028, .048, .016), .006), cyl(p, (-.122, 1.36, .150), (-.122, 1.45, .150), .005)), (-.16, 1.25, .1), (-.05, 1.48, .2), .005, 260, rigid('chest'))
P('torso_armatura', covers=[1, 3, 4]).add('B', lambda p: shirt(p, .006, .905, SL), *UP, .010, 700)\
 .add('A', lambda p: U(vest(p, .030, 1.215, 1.47), I(trunk(p) - .022, np.abs(p[..., 1] - 1.135) - .055), I(arms(p) - .018, np.abs(arm_s(mx(p)) - UA - FA * .5) - .070), I(arms(p) - .016, np.abs(arm_s(mx(p)) - .125) - .045)), *UP, .008, 2300)\
 .add('C', lambda p: U(I(trunk(p) - .028, np.abs(p[..., 1] - 1.045) - .018), I(trunk(p) - .034, np.abs(p[..., 1] - 1.222) - .010), I(arms(p) - .023, np.abs(np.abs(arm_s(mx(p)) - UA - FA * .5) - .066) - .008)), *UP, .008, 1300).add('C', lambda p: collar(p, .100, 1.492, .022), (-.14, 1.44, -.14), (.14, 1.55, .14), .007, 260).add('GLOW', lambda p: U(cyl(p, (0, 1.345, .12), (0, 1.345, .152), .034), box(mx(p), (.105, 1.375, .140), (.040, .006, .006), .003)), (-.17, 1.28, .1), (.17, 1.42, .18), .005, 460, rigid('chest'))
def skirt(p, y0, y1, w0, w1, d0, d1, r=.02):
    y = p[..., 1]; k = np.clip((y1 - y) / (y1 - y0), 0, 1); q = p / np.stack([1 + (w0 / w1 - 1) * k, np.ones_like(k), 1 + (d0 / d1 - 1) * k], -1); return box(q, (0, (y0 + y1) / 2, 0), (w1, (y1 - y0) / 2, d1), r) * .9
coatw = lambda p: w_auto(p, True, 'trunk')
P('torso_cappotto', covers=[1, 3, 4]).add('A', lambda p: shirt(p, .018, .96, SL), *UP, .009, 1000).add('A', lambda p: smax(skirt(p, .50, 1.02, .268, .228, .195, .132), -I(np.abs(p[..., 0]) - .010 - .09 * np.maximum(.98 - p[..., 1], 0), -p[..., 2]), .004), (-.32, .44, -.24), (.32, 1.08, .24), .009, 1800, coatw)\
 .add('B', lambda p: U(collar(p, .112, 1.500, .030), front(p, .026, np.abs(np.abs(p[..., 0]) - .040 - .22 * (p[..., 1] - 1.20)) - .024 * ss(1.18, 1.24, p[..., 1]) + (p[..., 1] < 1.19) * .1)), (-.2, 1.15, -.16), (.2, 1.56, .18), .006, 800, rigid('chest')).add('B', lambda p: cuff(p, .026, WL - .030, .026), *UP, .008, 320)\
 .add('DARK', lambda p: I(trunk(p) - .026, np.abs(p[..., 1] - 1.035) - .022), *UP, .008, 300, mode='trunk').add('GOLD', lambda p: U(smax(box(p, (0, 1.035, .142), (.030, .028, .008), .005), -box(p, (0, 1.035, .142), (.018, .016, .02), .003), .002), *[cyl(mx(p), (.055, y, .12), (.055, y, .138), .012) for y in (1.105, 1.175)]), (-.1, .99, .1), (.1, 1.22, .17), .005, 460, rigid('spine'))
vee = lambda p, w=.30, y=1.15: np.abs(p[..., 0]) - w * (p[..., 1] - y)
P('torso_completo', covers=[1, 3, 4]).add('A', lambda p: smax(smax(trunk(p) - .012, above(p, .885), .003), -I(vee(p), .05 - p[..., 2], below(p, 1.6)), .002), *UP, .0085, 700, mode='trunk').add('A', lambda p: smax(arms(p) - .012, arm_s(mx(p)) - SL + .012, .003), *UP, .009, 500, mode='arm')\
 .add('WHITE', lambda p: front(p, .006, I(np.abs(p[..., 0]) - .13, 1.10 - p[..., 1])), *CH, .007, 200).add('WHITE', lambda p: collar(p, .080, 1.492, .018), (-.12, 1.44, -.12), (.12, 1.54, .12), .006, 220).add('WHITE', lambda p: cuff(p, .009, SL - .006, .012), *UP, .008, 260)\
 .add('B', lambda p: front(p, .018, I(np.abs(vee(p) - .016) - .016 * ss(1.16, 1.24, p[..., 1]), 1.17 - p[..., 1])), *CH, .005, 460).add('C', lambda p: U(front(p, .012, I(np.abs(p[..., 0]) - .012 - .014 * ss(1.44, 1.20, p[..., 1]), 1.150 - p[..., 1] + np.abs(p[..., 0]) * .8, p[..., 1] - 1.45)), box(p, (0, 1.452, .118), (.017, .015, .012), .006)), *CH, .005, 360)\
 .add('GOLD', lambda p: U(*[cyl(p, (0, y, .115), (0, y, .130), .009) for y in (1.10, 1.02)]), (-.03, .98, .1), (.03, 1.14, .15), .004, 160, rigid('spine'))
P('torso_tuta', covers=[1, 3, 4]).add('A', lambda p: shirt(p, .008, .90, SL), *UP, .009, 900).add('B', lambda p: U(front(p, .016, rec(p, 0, 1.29, .130, .100)), I(arms(p) - .015, np.abs(arm_s(mx(p)) - .10) - .040), I(arms(p) - .015, np.abs(arm_s(mx(p)) - UA - .11) - .050), hem(p, .016, 1.03, .026)), *UP, .008, 1700).add('B', lambda p: collar(p, .104, 1.496, .026), (-.14, 1.44, -.14), (.14, 1.55, .14), .007, 260)\
 .add('GLOW', lambda p: U(front(p, .019, U(rec(mx(p), .100, 1.29, .006, .080), rec(p, 0, 1.33, .040, .026))), I(arms(p) - .018, np.abs(arm_s(mx(p)) - .10) - .006), I(arms(p) - .018, np.abs(arm_s(mx(p)) - UA - .11) - .006)), *UP, .006, 900)
def dots(p, y):   # motivo nordico a quadretti
    u = np.abs(((p[..., 0] / .060 + .5) % 1) - .5) * .060; v = np.abs(p[..., 1] - y); return U(np.maximum(u - .021, v - .007), np.maximum(u - .008, v - .020))
P('torso_maglione', covers=[1, 3, 4]).add('A', lambda p: hoodS(p, .014), *UP, .009, 1000).add('B', lambda p: U(hem(p, .019, .927, .024), cuff(p, .019, WL - .024, .022)), *UP, .008, 620).add('B', lambda p: collar(p, .092, 1.500, .026), (-.14, 1.44, -.14), (.14, 1.55, .14), .007, 260)\
 .add('B', lambda p: U(front(p, .0185, dots(p, 1.385)), front(p, .0185, dots(p, 1.035))), (-.26, .98, -.15), (.26, 1.45, .15), .0055, 1300).add('C', lambda p: U(I(trunk(p) - .0165, np.abs(np.abs(p[..., 1] - 1.21) - .125) - .006), front(p, .0170, star(p, (0, 1.21, .1), .085, .1, 6, .28))), (-.26, .98, -.15), (.26, 1.45, .15), .0055, 900)
P('torso_kimono', covers=[1, 3]).add('A', lambda p: U(smax(trunk(p) - .014, above(p, .94), .003), abox(p, .165, .035, 0, (.215, .125, .100), .012)), *UP, .009, 900).add('A', lambda p: skirt(p, .66, 1.00, .262, .224, .190, .128), (-.32, .60, -.24), (.32, 1.06, .24), .010, 500, coatw)\
 .add('B', lambda p: U(front(p, .021, I(np.abs(vee(p, .32, 1.13) - .018) - .018, 1.10 - p[..., 1])), I(trunk(p) - .026, np.abs(p[..., 1] - 1.05) - .046)), *UP, .007, 700, mode='trunk').add('SKIN', lambda p: front(p, .0165, I(vee(p, .32, 1.13), 1.15 - p[..., 1])), *CH, .006, 160).add('B', lambda p: abox(p, .375, .035, 0, (.012, .128, .103), .010), *UP, .008, 260, mode='arm')\
 .add('C', lambda p: U(I(trunk(p) - .031, np.abs(p[..., 1] - 1.05) - .010), box(p, (0, 1.07, -.165), (.085, .060, .030), .02)), (-.26, .98, -.22), (.26, 1.15, .16), .008, 520, mode='trunk')

# ---------- gambe ----------
hipz = lambda p, t, y1, tl=None: U(I(trunk(p) - min(t, .005), p[..., 1] - .985), smax(legs(p) - (t if tl is None else tl), above(p, y1), .003))
belt = lambda p, t=.0108: I(trunk(p) - t, np.abs(p[..., 1] - .968) - .019)
buckle = lambda p: smax(box(p, (0, .968, .1185), (.026, .022, .005), .004), -box(p, (0, .968, .1225), (.015, .012, .008), .002), .002)
bk = lambda pc, z='GOLD': pc.add(z, buckle, (-.05, .93, .10), (.05, 1.0, .15), .004, 260, rigid('hips'))
side = lambda p, t, w, y, h: I(legs(p) - t, np.abs(p[..., 2]) - w, np.abs(p[..., 1] - y) - h, .15 - mx(p)[..., 0])
bk(P('legs_jeans', covers=[6, 7]).add('A', lambda p: hipz(p, .006, .110), *LEG, .010, 700).add('B', lambda p: I(legs(p) - .013, np.abs(p[..., 1] - .135) - .026), *LEG, .009, 300).add('B', lambda p: U(I(legs(p) - .009, rec(mx(p), .135, .855, .040, .003), -p[..., 2]), I(legs(p) - .0095, rec(p, .11, .56, .040, .034), -p[..., 2])), *LEG, .005, 320).add('DARK', belt, *LEG, .009, 260))
bk(P('legs_cargo', covers=[6, 7]).add('A', lambda p: hipz(p, .010, .120), *LEG, .010, 700).add('B', lambda p: U(box(mx(p), (.216, .660, 0), (.020, .066, .066), .008), box(mx(p), (.220, .700, 0), (.021, .022, .070), .006), I(legs(p) - .020, rec(mx(p), LX, .500, .070, .060), -p[..., 2]), I(legs(p) - .016, np.abs(p[..., 1] - .140) - .022)), *LEG, .008, 1000).add('DARK', lambda p: belt(p), *LEG, .009, 260))
P('legs_corti', covers=[]).add('A', lambda p: hipz(p, .014, .600), *LEG, .009, 560).add('B', lambda p: U(I(legs(p) - .018, np.abs(p[..., 1] - .615) - .014), belt(p), side(p, .0175, .016, .76, .16)), *LEG, .008, 620)
P('legs_armatura', covers=[6, 7]).add('B', lambda p: hipz(p, .006, .110), *LEG, .010, 600).add('A', lambda p: U(I(legs(p) - .020, np.abs(p[..., 1] - .740) - .085), I(legs(p) - .020, np.abs(p[..., 1] - .285) - .130), box(mx(p), (LX, .500, .118), (.070, .058, .020), .012)), *LEG, .008, 1200).add('C', lambda p: U(I(legs(p) - .026, np.abs(p[..., 1] - .665) - .010), I(legs(p) - .026, np.abs(p[..., 1] - .405) - .010), box(mx(p), (LX, .500, .136), (.034, .028, .008), .006), belt(p)), *LEG, .007, 800)
bk(P('legs_eleganti', covers=[6, 7]).add('A', lambda p: hipz(p, .006, .095), *LEG, .010, 660).add('B', lambda p: side(p, .009, .012, .50, .39), *LEG, .007, 260).add('DARK', belt, *LEG, .009, 260))
P('legs_leggings', covers=[6, 7]).add('A', lambda p: hipz(p, .004, .110), *LEG, .010, 600).add('B', lambda p: U(I(legs(p) - .008, np.abs(p[..., 1] - .30) - .070), belt(p, .009)), *LEG, .008, 420).add('GLOW', lambda p: side(p, .010, .007, .52, .37), *LEG, .006, 260)
P('legs_kilt', covers=[]).add('A', lambda p: skirt(p, .57, .985, .270, .226, .190, .130, .008) + .006 * np.sin((p[..., 0] + p[..., 2] * .9) * 95) * ss(.95, .75, p[..., 1]), (-.32, .52, -.24), (.32, 1.05, .24), .009, 1400, lambda p: w_auto(p, True, 'trunk')).add('DARK', lambda p: belt(p), *LEG, .009, 260).add('GOLD', buckle, (-.05, .93, .10), (.05, 1.0, .15), .004, 260, rigid('hips'))\
 .add('B', lambda p: U(box(p, (0, .845, .165), (.048, .050, .016), .010), *[cap(p, (x, .800, .176), (x, .755, .182), .009, .006) for x in (-.026, 0, .026)]), (-.08, .72, .10), (.08, .92, .2), .006, 460, rigid('hips'))
P('legs_jogger', covers=[6, 7]).add('A', lambda p: hipz(p, .010, .150), *LEG, .010, 660).add('B', lambda p: U(side(p, .0135, .020, .53, .36)), *LEG, .007, 260).add('C', lambda p: U(I(legs(p) - .014, np.abs(p[..., 1] - .148) - .026), belt(p)), *LEG, .008, 460)

# ---------- scarpe ----------
fw = lambda p: rigid('footL', 'footR')(p)
sole = lambda p, g, y: smax(I(box(mx(p), (LX, .058, .012), (LW, .058, .121), .018) - g, below(p, y)), -p[..., 1] + .001, .002)
bootw = w_auto; shin = lambda p, g, y: I(box(mx(p), (LX, .3075, 0), (LW, .1925, LD), .018) - g, p[..., 1] - y)
P('shoes_sneakers', covers=[8]).add('A', lambda p: smax(foot(p, .010), below(p, .128), .004), *FT, .008, 460, fw).add('B', lambda p: U(sole(p, .018, .034), I(foot(p, .0145), .095 - p[..., 2], below(p, .075))), *FT, .007, 520, fw).add('C', lambda p: U(I(foot(p, .0145), np.abs(p[..., 2] - .01 - .6 * (p[..., 1] - .07)) - .016, p[..., 1] - .112, .038 - p[..., 1], .14 - mx(p)[..., 0]), *[box(mx(p), (LX, .128, .125 - i * .026), (.040, .006, .007), .003) for i in range(2)]), *FT, .006, 460, fw)
P('shoes_stivali', covers=[8]).add('A', lambda p: U(foot(p, .012), shin(p, .014, .290)), *FT, .009, 700, bootw).add('B', lambda p: U(sole(p, .021, .036), shin(p, .021, .294) + (p[..., 1] < .262) * .05), *FT, .008, 600, bootw).add('C', lambda p: U(*[box(mx(p), (LX, .150 + i * .034, .124), (.044, .007, .006), .003) for i in range(3)]), *FT, .006, 420, bootw)
P('shoes_corazzati', covers=[8]).add('B', lambda p: U(foot(p, .010), shin(p, .012, .290)), *FT, .009, 560, bootw).add('A', lambda p: U(I(foot(p, .022), .035 - p[..., 2]), I(shin(p, .024, .275), .150 - p[..., 1])), *FT, .008, 760, bootw).add('C', lambda p: U(sole(p, .028, .034), I(foot(p, .028), np.abs(p[..., 2] - .055) - .012), I(shin(p, .030, .280), .256 - p[..., 1])), *FT, .008, 700, bootw)
P('shoes_elfo', covers=[8]).add('A', lambda p: U(smax(foot(p, .010), below(p, .135), .004), path(mx(p), [(LX, .050, .12), (LX, .060, .205), (LX, .115, .245), (LX, .150, .215)], [.052, .036, .022, .012], .02)), *FT, .008, 900, fw).add('GOLD', lambda p: sph(mx(p), (LX, .158, .200), .020), *FT, .007, 240, fw).add('B', lambda p: U(*[cap(mx(p), (LX + x, .140, z), (LX + x * 1.25, .098, z * 1.22), .020, .004) for x, z in ((-.07, .08), (0, .10), (.07, .08), (.09, 0), (-.07, -.08), (0, -.10), (.07, -.08))]), *FT, .007, 700, fw)
P('shoes_hover', covers=[8]).add('A', lambda p: U(smax(foot(p, .012), .030 - p[..., 1], .003), shin(p, .012, .260)), *FT, .009, 640, bootw).add('B', lambda p: U(box(mx(p), (LX, .075, -.125), (.070, .045, .025), .010), I(foot(p, .020), .070 - p[..., 2], below(p, .085), .030 - p[..., 1])), *FT, .008, 560, fw).add('GLOW', lambda p: U(sole(p, .006, .026), box(mx(p), (LX, .075, -.150), (.045, .020, .006), .004)), *FT, .007, 460, fw)

# ---------- guanti ----------
hw = lambda p: np.where((arm_s(mx(p)) > WL - .002)[:, None], rigid('handL', 'handR')(p), rigid('farmL', 'farmR')(p))
P('gloves_pelle', covers=[5]).add('A', lambda p: U(hand(p, .006), cuff(p, .017, WL - .020, .024)), *HD, .008, 640, hw, mode='arm').add('B', lambda p: cuff(p, .022, WL - .040, .007), *HD, .007, 260, hw, mode='arm')
P('gloves_mezzedita').add('A', lambda p: U(I(hand(p, .006), arm_s(mx(p)) - WL - .055), cuff(p, .017, WL - .012, .013)), *HD, .008, 560, hw, mode='arm').add('B', lambda p: U(*[abox(p, WL + .030, -AW - .004, z, (.012, .006, .011), .004) for z in (-.045, -.015, .015, .045)]), *HD, .005, 460, hw, mode='arm')
P('gloves_corazza', covers=[5]).add('B', lambda p: hand(p, .005), *HD, .008, 420, hw, mode='arm').add('A', lambda p: U(cuff(p, .024, WL - .060, .055), abox(p, WL + .045, -AW - .006, 0, (.036, .014, .062), .008)), *HD, .008, 640, hw, mode='arm').add('GLOW', lambda p: U(abox(p, WL + .045, -AW - .021, 0, (.020, .004, .008), .002), abox(p, WL - .060, -AW - .025, 0, (.034, .004, .008), .002)), *HD, .005, 260, hw, mode='arm')
P('gloves_artigli', covers=[5]).add('A', lambda p: U(hand(p, .007), cuff(p, .017, WL - .030, .030)), *HD, .008, 560, hw, mode='arm').add('METAL', lambda p: U(*[path(mx(p), [A3(WL + .060, -AW, z), A3(WL + .130, -AW - .012, z), A3(WL + .200, -AW + .012, z)], [.012, .011, .002]) for z in (-.042, 0, .042)]), (-.86, .80, -.14), (.86, 1.30, .14), .006, 700, hw, mode='arm')

# ---------- spalle (seguono il braccio) ----------
clavw = rigid('uarmL', 'uarmR'); SB = ((-.60, 1.16, -.18), (.60, 1.74, .18)); sadd = lambda pc, z, f, h, n: pc.add(z, f, *SB, h, n, clavw, mode='arm')
sadd(sadd(P('shoulders_placche'), 'A', lambda p: U(abox(p, -.030, -.012, 0, (.052, .094, .096), .016), abox(p, .055, -.010, 0, (.032, .086, .087), .012)), .008, 760), 'C', lambda p: U(abox(p, .022, -.012, 0, (.007, .099, .101), .005), abox(p, .088, -.010, 0, (.006, .090, .091), .005)), .007, 460)
sadd(sadd(P('shoulders_spuntoni'), 'A', lambda p: abox(p, -.022, -.010, 0, (.058, .092, .094), .016), .008, 460), 'METAL', lambda p: U(*[cap(mx(p), A3(-.070, -.045, z), A3(-.185, -.080, z * 1.25), .026, .002) for z in (-.055, .055)], cap(mx(p), A3(-.030, -.09, 0), A3(-.075, -.215, 0), .028, .002)), .007, 620)
sadd(sadd(P('shoulders_sfere'), 'A', lambda p: smax(abox(p, -.030, -.010, 0, (.056, .094, .096), .018), -sph(mx(p), A3(-.080, -.040, 0), .066), .004), .007, 700), 'GLOW', lambda p: sph(mx(p), A3(-.072, -.036, 0), .062), .008, 460)
sadd(P('shoulders_pelliccia'), 'A', lambda p: abox(p, -.025, -.008, 0, (.058, .100, .104), .035) + .009 * np.sin(p[..., 0] * 105 + 2 * np.sin(p[..., 1] * 60)) * np.sin(p[..., 2] * 95 + p[..., 1] * 60), .008, 1400)
sadd(sadd(P('shoulders_spalline'), 'A', lambda p: abox(p, -.074, -.006, 0, (.012, .086, .074), .006), .007, 300), 'GOLD', lambda p: U(*[abox(p, -.030, -AW - .018, z, (.042, .010, .009), .005) for z in np.linspace(-.060, .060, 5)], abox(p, -.074, -AW - .012, 0, (.015, .012, .076), .005)), .006, 900)

# ---------- schiena ----------
BK = ((-.26, .86, -.42), (.26, 1.60, -.04)); cw = rigid('chest')
straps = lambda p, t=.030: I(trunk(p) - t, np.abs(np.abs(p[..., 0]) - .10) - .014, above(p, 1.14))
P('back_zaino').add('A', lambda p: smin(box(p, (0, 1.23, -.185), (.125, .16, .065), .040), box(p, (0, 1.40, -.18), (.115, .045, .068), .03), .02), *BK, .009, 900, cw).add('B', lambda p: U(box(p, (0, 1.17, -.255), (.085, .07, .028), .018), box(mx(p), (.135, 1.16, -.18), (.026, .065, .040), .016), cyl(p, (-.14, 1.485, -.175), (.14, 1.485, -.175), .042, .012)), *BK, .009, 900, cw).add('C', lambda p: U(straps(p), box(mx(p), (.06, 1.41, -.252), (.009, .05, .008), .004)), (-.2, 1.08, -.30), (.2, 1.52, .2), .008, 900)
P('back_jetpack').add('A', lambda p: U(path(mx(p), [(.075, 1.10, -.19), (.075, 1.38, -.19), (.075, 1.45, -.19)], [.060, .062, .025], .02), box(p, (0, 1.27, -.17), (.05, .10, .04), .015)), *BK, .009, 1100, cw).add('METAL', lambda p: U(cyl(mx(p), (.075, 1.06, -.19), (.075, .99, -.19), .032, .005, .052), tor(mx(p), (.075, 1.36, -.19), .061, .008)), *BK, .007, 800, cw).add('GLOW', lambda p: U(cap(mx(p), (.075, 1.0, -.19), (.075, .90, -.19), .036, .004), box(p, (0, 1.31, -.212), (.022, .012, .006), .004)), *BK, .008, 340, cw).add('C', straps, (-.2, 1.08, -.30), (.2, 1.52, .2), .008, 700)
def wing(p, fs, k): return U(*[I(ell(p, c, r, R)) for c, r, R in fs])
def feathers():
    L = []
    for row, (n, ln, y0) in enumerate(((9, .21, 0), (8, .13, .01), (7, .08, .02))):
        for i in range(n):
            t = i / (n - 1); a = np.radians(-98 + 62 * t); root = V(.10 + .30 * t, 1.36 + .20 * t - .05 * t * t, -.17 - .012 * row * 0 - .05 * t); d = V(np.cos(a) * .75, np.sin(a), -.12)
            d = norm(d); l = ln * (.75 + .55 * t); s = norm(np.cross(d, V(0, 0, 1))); o = np.cross(d, s); L.append((root + d * l * .8 + V(0, 0, .010 * row), (.044, l, .0085), np.stack([s, d, o], 1)))
    return L
FE = feathers(); WG = ((-.86, .80, -.36), (.86, 1.78, -.06)); ww = rigid('wingL', 'wingR')
P('back_ali_angelo').add('A', lambda p: U(*[ell(mx(p), *f) for f in FE]), *WG, .0085, 3600, ww).add('B', lambda p: path(mx(p), [(.06, 1.33, -.13), (.12, 1.40, -.165), (.28, 1.55, -.20), (.42, 1.53, -.22)], [.028, .032, .026, .012], .03), *WG, .009, 500, ww)
def bat(p):
    q = mx(p); x, y, z = q[..., 0], q[..., 1], q[..., 2]; zz = z + .16 + .16 * np.maximum(x - .08, 0)
    top = 1.40 + .75 * (x - .06) - .95 * np.maximum(x - .30, 0) - .5 * np.maximum(x - .30, 0); bot = 1.12 - .12 * (x - .1) + .10 * np.abs(np.sin((x - .05) * 13.5)) - .1
    return I((y - top) * .7, (bot - y) * .7, np.abs(zz) - .004, x - .66, .05 - x) - .002
P('back_ali_drago').add('A', bat, *WG, .0085, 1700, ww).add('B', lambda p: U(path(mx(p), [(.06, 1.36, -.14), (.30, 1.59, -.195), (.66, 1.30, -.26)], [.024, .022, .006]), *[path(mx(p), [(.30, 1.58, -.195), (x, y, -.16 - .16 * (x - .08))], [.014, .004]) for x, y in ((.12, 1.04), (.30, 1.01), (.50, 1.02))], cap(mx(p), (.30, 1.59, -.195), (.32, 1.69, -.18), .016, .002)), *WG, .0075, 1200, ww)
P('back_ali_meccaniche').add('A', lambda p: U(*[box(mx(p), V(.17 + i * .085, 1.42 + .075 * i - .012 * i * i, -.17 - i * .012), (.034, .23 - .016 * i, .008), .006, rot('z', 28 - i * 6)) for i in range(5)]), *WG, .008, 1000, ww).add('METAL', lambda p: U(path(mx(p), [(.05, 1.33, -.14), (.15, 1.50, -.175), (.52, 1.60, -.23)], [.024, .020, .010]), sph(mx(p), (.15, 1.50, -.175), .032)), *WG, .009, 460, ww).add('GLOW', lambda p: U(*[box(mx(p), V(.17 + i * .085, 1.42 + .075 * i - .012 * i * i, -.17 - i * .012) + V(.030, 0, 0), (.0055, .19 - .016 * i, .011), .003, rot('z', 28 - i * 6)) for i in range(5)]), *WG, .0065, 800, ww)
def cape(p, o=0):
    x, y, z = p[..., 0], p[..., 1], p[..., 2]; t = np.clip((1.45 - y) / 1.1, 0, 1); w = .15 + .16 * t; zc = -.135 - .10 * t - .25 * t * (1 - t) * .5 + 1.2 * x * x * (1 - t) + .014 * np.sin(x * 38) * t
    return I(np.abs(z - zc - o) * .8 - .006, (np.abs(x) - w) * .8, y - 1.46, .36 - y) - .002
capew = chain(['cape0', 'cape1', 'cape2'], 1, [1.08, .72], .14); CP = ((-.36, .32, -.36), (.36, 1.52, .12))
P('back_mantello').add('A', cape, *CP, .010, 1500, capew).add('B', lambda p: cape(p, .010), *CP, .011, 900, capew).add('GOLD', lambda p: U(sph(mx(p), (.115, 1.455, .035), .020), I(tor(p, (0, 1.46, -.02), .115, .009, 1, (1.05, .75)), -p[..., 2] - .05)), (-.2, 1.38, -.12), (.2, 1.52, .12), .006, 420, cw)
def katana_b(p, s):
    d = norm((s * .62, .78, 0)); c = V(0, 1.22, -.165 - .02 * s); return c, d
P('back_katane').add('A', lambda p: U(*[cap(p, c - d * .34, c + d * .24, .017) for c, d in (katana_b(p, 1), katana_b(p, -1))]), (-.36, .90, -.24), (.36, 1.62, -.10), .008, 700, cw).add('B', lambda p: U(*[cap(p, c + d * .27, c + d * .43, .0145) for c, d in (katana_b(p, 1), katana_b(p, -1))]), (-.36, .90, -.24), (.36, 1.62, -.10), .007, 360, cw).add('GOLD', lambda p: U(*[cyl(p, c + d * .245, c + d * .258, .032, .004) for c, d in (katana_b(p, 1), katana_b(p, -1))]), (-.36, .90, -.24), (.36, 1.62, -.10), .006, 260, cw).add('DARK', lambda p: straps(p, .024), (-.2, 1.08, -.2), (.2, 1.52, .2), .009, 500)
P('back_sacco').add('A', lambda p: smin(ell(p, (.02, 1.20, -.27), (.19, .21, .165)), path(p, [(.02, 1.36, -.25), (.06, 1.50, -.20), (.08, 1.55, -.19)], [.08, .040, .058], .03), .05) + .004 * np.sin(p[..., 0] * 40 + p[..., 1] * 30), (-.26, .92, -.48), (.28, 1.66, -.06), .010, 1300, cw).add('GOLD', lambda p: tor(p, (.06, 1.495, -.20), .043, .011, 1, rot=rot('x', 14)), (-.1, 1.42, -.3), (.2, 1.58, -.1), .006, 240, cw).add('B', lambda p: box(p, (.045, 1.60, -.20), (.035, .035, .035), .006, rot('y', 25)), (-.1, 1.54, -.3), (.2, 1.68, -.1), .006, 200, cw)
P('back_scudo').add('A', lambda p: smax(ell(p, (0, 1.22, -.13), (.225, .225, .065)), p[..., 2] + .135, .006), *BK, .009, 700, cw).add('METAL', lambda p: tor(p, (0, 1.22, -.142), .222, .012, 2), *BK, .008, 700, cw).add('GOLD', lambda p: star(p, (0, 1.22, -.185), .11, .017), *BK, .007, 460, cw)

# ---------- code ----------
TB = ((-.16, .55, -.80), (.16, 1.20, -.04)); tw = chain(['tail0', 'tail1', 'tail2'], 2, [-.26, -.46], .07)
P('tail_volpe').add('A', lambda p: path(p, [(0, .97, -.09), (0, .85, -.24), (0, .80, -.40), (0, .86, -.55)], [.030, .062, .085, .055], .05), *TB, .010, 900, tw).add('B', lambda p: smin(sph(p, (0, .868, -.548), .060), cap(p, (0, .88, -.56), (0, .98, -.655), .050, .006), .03), *TB, .009, 360, tw)
P('tail_drago').add('A', lambda p: path(p, [(0, .98, -.08), (0, .84, -.24), (0, .76, -.45), (0, .84, -.68)], [.062, .046, .030, .010], .04), *TB, .009, 900, tw).add('B', lambda p: U(*[cap(p, (0, a, b), (0, a + .07, b - .035), .015, .002) for a, b in ((.96, -.17), (.885, -.255), (.83, -.345), (.79, -.44), (.795, -.53))], cap(p, (0, .84, -.68), (0, .92, -.76), .030, .003)), *TB, .008, 620, tw)
P('tail_gatto').add('A', lambda p: path(p, [(0, .97, -.09), (0, .80, -.24), (0, .74, -.42), (0, .86, -.56), (0, 1.0, -.58)], [.020, .020, .019, .018, .016], .05), *TB, .009, 620, tw).add('B', lambda p: cap(p, (0, .97, -.578), (0, 1.02, -.578), .020, .014), *TB, .008, 160, tw)
P('tail_robot').add('A', lambda p: U(*[box(p, (0, .955 - .20 * t + .22 * t * t * t, -.12 - .54 * t), (.032 - .016 * t, .026 - .012 * t, .021), .008) for t in np.linspace(0, 1, 11)]), *TB, .008, 1300, tw).add('GLOW', lambda p: U(path(p, [(0, .955, -.12), (0, .87, -.30), (0, .85, -.48), (0, .97, -.66)], [.012, .010, .008, .006]), cap(p, (0, .98, -.67), (0, 1.03, -.74), .018, .003)), *TB, .008, 420, tw)

# ---------- costruzione ----------
def region(v):
    q = mx(v); y = q[:, 1]; s = arm_s(q); a = q[:, 0] > ARMX
    r = np.where(y > 1.50, 0, 1); r = np.where((v[:, 1] > 1.43) & (np.abs(v[:, 0]) < .064) & (np.abs(v[:, 2]) < .068), 0, r); r = np.where(y < .908, 6, r); r = np.where(y < .50, 7, r); r = np.where(y < .1155, 8, r)
    return np.where(a, np.where(s > WL, 5, np.where(s > UA, 4, 3)), r)
HEADBOX = ((-.24, 1.40, -.30), (.24, 2.14, .24))
def flatn(v, t):
    """normali pesate sull'area: le facce dei blocchi restano piatte, si arrotonda solo lo smusso"""
    e = np.cross(v[t[:, 1]] - v[t[:, 0]], v[t[:, 2]] - v[t[:, 0]]); u = e / np.maximum(length(e), 1e-12)[:, None]; n = np.zeros_like(v); first = np.zeros_like(v); big = np.zeros(len(v)); a = length(e)
    for k in range(3): o = np.argsort(a); first[t[o, k]] = np.where((a[o] > big[t[o, k]])[:, None], u[o], first[t[o, k]]); big[t[o, k]] = np.maximum(a[o], big[t[o, k]])
    for k in range(3): ok = (u * first[t[:, k]]).sum(1) > .55; np.add.at(n, t[ok, k], e[ok])
    return n / np.maximum(length(n), 1e-12)[:, None]
_sculpt = sculpt
def sculpt(f, lo, hi, h, tr): return _sculpt(f, tuple(a - h * k for a, k in zip(lo, (.37, .23, .41))), hi, h, tr)      # griglia sfasata: le facce piatte non cadono mai sui nodi
def mirror(v, n, t): k = V(-1, 1, 1); return v * k, n * k, t[:, ::-1]
def pieces(prt):
    """[(v, n, t, w)] per un pezzo scolpito"""
    _, z, f, lo, hi, h, tr, w, mode = prt; W = lambda side: (lambda p: w_auto(p, side=side)) if w is w_auto else w
    if mode is None: v, n, t = sculpt(f, lo, hi, h, tr); n = n if (lo, hi) == HEADBOX else flatn(v, t); return [(v, n, t, w)]
    out = []; near = (lambda p: trunk(p) - arms(p)) if mode == 'both' else (lambda p: -np.ones(p.shape[:-1])); probe = np.stack(np.meshgrid(*[np.linspace(a, b, k) for a, b, k in zip(lo, hi, (121, 61, 41))], indexing='ij'), -1).reshape(-1, 3); ins = probe[f(probe) < h * .4]; isarm = near(ins) > 0 if mode == 'both' else np.full(len(ins), mode != 'trunk'); na = isarm.sum() * 1.7; nt = (~isarm).sum()
    if mode in ('both', 'trunk') and nt:
        v, n, t = sculpt(lambda p: I(f(p), near(p)), (max(lo[0], -.34), lo[1], lo[2]), (min(hi[0], .34), hi[1], hi[2]), h, max(60, tr * nt / (na + nt) if mode == 'both' else tr)); out.append((v, flatn(v, t), t, W('trunk')))
    if mode in ('both', 'arm', 'legs') and na:
        g_ = lambda p: I(f(p), .0006 - p[..., 0], -near(p) if mode == 'both' else -1.); k = max(40, (tr * na / (na + nt) if mode == 'both' else tr) / 2); ins = ins[isarm & (ins[:, 0] > 0)]
        if w is not w_auto: segs = [(None, None, w)]
        elif mode == 'legs': c = lambda p: -p[..., 1]; segs = [(-1.2, -.903, rigid('hips')), (-.907, -.485, rigid('ulegL', 'ulegR')), (-.515, -.108, rigid('llegL', 'llegR')), (-.122, .1, rigid('footL', 'footR'))]
        else: c = lambda p: arm_s(p); segs = [(-.4, UA + .016, rigid('uarmL', 'uarmR')), (UA - .016, WL + .004, rigid('farmL', 'farmR')), (WL + .004, 1., rigid('handL', 'handR'))]
        for a, b, ww_ in segs:      # un blocco per ogni osso, con un filo di sovrapposizione alle giunture
            sh = 1.
            if a is None: e_ = g_
            else:
                ci = c(ins); sh = ((ci > a) & (ci < b)).mean() if len(ins) else 0
                if not ((ci > a + .012) & (ci < b - .012)).any(): continue
                e_ = lambda p, a=a, b=b: smax(g_(p), U(-np.minimum(c(p) - a, b - c(p))), .010)
            kk = max(70, k * (.25 + .75 * sh))
            if mode == 'legs': v, n, t = sculpt(e_, (-.02, lo[1], lo[2]), hi, h, kk)
            else: v, n, t = sculpt(lambda u: e_(SH + u @ RF.T), (-.24, -.28, lo[2]), (.70, .22, hi[2]), h, kk); v = SH + v @ RF.T; t = t[:, ::-1]      # griglia allineata al braccio
            v[:, 0] = np.maximum(v[:, 0], .0002); n = flatn(v, t); out += [(v, n, t, ww_), (*mirror(v, n, t), ww_)]
    return out
def build(pc):
    vs, ns, ts, zs, ws = [], [], [], [], []; b = 0
    for prt in pc.parts:
        try:
            z = prt[1]; L = pieces(prt) if prt[0] == 'sdf' else [prt[2:]]
        except Exception as e: print('!!', pc.name, prt[1], e); continue
        for v, n, t, w in L: vs.append(v); ns.append(n); ts.append(t + b); zs.append(np.full(len(v), Z[z])); ws.append(w(v)); b += len(v)
    return dict(v=np.concatenate(vs), n=np.concatenate(ns), t=np.concatenate(ts), z=np.concatenate(zs), w=np.concatenate(ws))
if __name__ == '__main__':
    t0 = time.time(); base = build(PIECES['body']); hb = build(PIECES['head_umano']); bt = [bvh(base['v'], base['t']), bvh(hb['v'], hb['t'])]
    head = {'zones': list(Z), 'bones': [[n, p, list(c)] for n, p, c in BONES], 'pieces': {}}; blob = bytearray()
    def put(a):
        while len(blob) % 4: blob.append(0)
        o = len(blob); blob.extend(a.tobytes()); return o
    tot = 0
    for name, pc in PIECES.items():
        if FILTER and not any(name.startswith(f) for f in FILTER): continue
        g = build(pc); own = bvh(g['v'], g['t'])
        occ = [own] + ([] if name.startswith('head_') else [bt[1]]) + ([bt[0]] if name != 'body' else [])
        A = ao(g['v'], g['n'], occ); W = g['w']; o = np.argsort(-W, 1)[:, :4]; wt = np.take_along_axis(W, o, 1); wt /= np.maximum(wt.sum(1, keepdims=True), 1e-6)
        wi = np.round(wt * 255).astype(int); wi[:, 0] += 255 - wi.sum(1)
        n = len(g['v']); assert n < 65535
        e = dict(n=n, i=len(g['t']) * 3, pos=put(np.round(g['v'] * 16000).astype('<i2')), nor=put(np.round(g['n'] * 127).astype('i1')), zone=put(g['z'].astype('u1')), ao=put(np.clip((.42 + .58 * A) * 255, 0, 255).astype('u1')),
                 jo=put(o.astype('u1')), we=put(wi.astype('u1')), idx=put(g['t'].astype('<u2')))
        if name == 'body': e['reg'] = put(region(g['v']).astype('u1'))
        e.update(pc.meta); head['pieces'][name] = e; tot += len(g['t']); print(f"{name}: {n} v {len(g['t'])} t  [{time.time() - t0:.0f}s]", flush=True)
    out = 'chars' if not FILTER else 'chars_test'
    d = os.path.join(ROOT, 'assets') if not FILTER else os.environ.get('OUT', ROOT)
    open(os.path.join(d, out + '.bin'), 'wb').write(blob); json.dump(head, open(os.path.join(d, out + '.json'), 'w'), separators=(',', ':'))
    print('TOT', tot, 'tri', len(blob) // 1024, 'KB')
