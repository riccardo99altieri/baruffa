"""Genera tutti i pezzi modulari del personaggio -> assets/chars.bin + chars.json
   blender -b --python tools/blender/characters.py -- [filtro]"""
import sys, os, json, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from sdf import *
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
for o in list(bpy.data.objects): bpy.data.objects.remove(o)

Z = {k: i for i, k in enumerate('A B C GLOW DARK METAL SKIN HAIR EYE IRIS PUPIL LIP BROW WHITE GOLD SKIN2'.split())}
BONES = [('hips', -1, (0, .95, 0)), ('spine', 0, (0, 1.07, 0)), ('chest', 1, (0, 1.22, -.005)), ('neck', 2, (0, 1.475, -.015)), ('head', 3, (0, 1.555, 0)),
 ('clavL', 2, (.05, 1.42, 0)), ('uarmL', 5, (.185, 1.415, -.01)), ('farmL', 6, (.3795, 1.2205, -.01)), ('handL', 7, (.5598, 1.0402, -.01)),
 ('clavR', 2, (-.05, 1.42, 0)), ('uarmR', 9, (-.185, 1.415, -.01)), ('farmR', 10, (-.3795, 1.2205, -.01)), ('handR', 11, (-.5598, 1.0402, -.01)),
 ('ulegL', 0, (.095, .93, 0)), ('llegL', 13, (.115, .50, .005)), ('footL', 14, (.125, .085, -.02)),
 ('ulegR', 0, (-.095, .93, 0)), ('llegR', 16, (-.115, .50, .005)), ('footR', 17, (-.125, .085, -.02)),
 ('tail0', 0, (0, .97, -.10)), ('tail1', 19, (0, .84, -.26)), ('tail2', 20, (0, .80, -.46)),
 ('cape0', 2, (0, 1.42, -.12)), ('cape1', 22, (0, 1.08, -.17)), ('cape2', 23, (0, .72, -.21)),
 ('wingL', 2, (.06, 1.34, -.13)), ('wingR', 2, (-.06, 1.34, -.13)), ('hairb', 4, (0, 1.72, -.12))]
B = {b[0]: i for i, b in enumerate(BONES)}
SH, EL, WR = V(.185, 1.415, -.01), V(.3795, 1.2205, -.01), V(.5598, 1.0402, -.01)
D = norm((1, -1, 0)); N = norm((-1, -1, 0)); T = V(0, 0, 1)
arm_s = lambda q: (q - SH) @ D     # 0 spalla, .275 gomito, .53 polso
above = lambda p, y: y - p[..., 1]
below = lambda p, y: p[..., 1] - y

# ---------- corpo base ----------
def trunk(p):
    q = mx(p)
    d = smin(ell(q, (0, .965, 0), (.145, .105, .102)), ell(q, (0, 1.10, 0), (.122, .15, .09)), .06)
    d = smin(d, ell(q, (0, 1.285, -.005), (.158, .17, .108)), .06)
    d = smin(d, cap(q, (0, 1.40, -.015), (.15, 1.405, -.012), .06, .056), .05)
    d = smin(d, ell(q, (.07, 1.325, .068), (.08, .055, .04)), .03)
    d = smin(d, cap(q, (0, 1.49, -.03), (.15, 1.432, -.02), .042, .036), .05)
    return smin(d, ell(q, (.07, .93, -.05), (.083, .085, .068)), .04)
def neck(p): return cap(p, (0, 1.40, -.02), (0, 1.58, -.004), .056, .050)
def arms(p, fat=0):
    q = mx(p)
    m = EL + (WR - EL) * .3 + V(0, 0, -.004)
    d = smin(sph(q, SH + V(.000, -.018, 0), .058), cap(q, SH + V(0, -.008, 0), EL, .052, .042), .03)
    d = smin(d, ell(q, SH + D * .15 + V(0, 0, .014), (.05, .05, .043)), .03)
    d = smin(d, smin(cap(q, EL, m, .042, .045), cap(q, m, WR, .045, .031), .02), .02)
    return d - fat
def hand(p, g=0):
    q = mx(p); w = WR; F = lambda a, b, c: w + D * a + N * b + T * c
    R = np.stack([D, N, T], 1)
    d = box(q, F(.055, .004, 0), (.048, .019, .044), .017, R)
    d = smin(d, cap(q, F(-.02, 0, 0), F(.02, 0, 0), .031, .029), .03)
    for i in range(4):
        z = -.036 + .0235 * i; b = F(.095, .004, z); c = F(.132, .024, z); e = F(.127, .058, z); f = F(.104, .066, z)
        d = smin(d, path(q, [b, c, e, f], [.0135, .013, .012, .011]), .008)
    d = smin(d, path(q, [F(.025, .006, .036), F(.055, .028, .056), F(.09, .046, .044)], [.017, .0145, .012]), .012)
    return d - g
def legs(p, fat=0):
    q = mx(p)
    d = smin(cap(q, (.092, .90, -.004), (.113, .53, .004), .086, .054), cap(q, (.115, .51, .004), (.118, .35, -.016), .051, .054), .04)
    d = smin(d, cap(q, (.118, .35, -.016), (.125, .09, -.02), .054, .036), .03)
    return d - fat
def foot(p, g=0):
    q = mx(p)
    d = smin(cap(q, (.124, .045, -.045), (.136, .034, .10), .042, .036), ell(q, (.138, .03, .135), (.045, .032, .05)), .03)
    d = smin(d, cap(q, (.125, .14, -.02), (.126, .06, -.015), .036, .04), .03)
    return smax(d - g, -q[..., 1] + .002, .008)

# ---------- testa ----------
HS = 1.14; HC = V(0, 1.55, 0)
def H(*c): return tuple((V(*c) - HC) * HS + HC)      # punto in spazio testa -> mondo
def inhead(f): return lambda p: f((p - HC) / HS + HC) * HS
def _head(p):
    q = mx(p)
    d = smin(ell(q, (0, 1.688, -.014), (.086, .10, .102)), ell(q, (0, 1.612, .018), (.064, .066, .070)), .05)
    d = smin(d, ell(q, (.046, 1.633, .046), (.03, .026, .03)), .035)
    d = smin(d, ell(q, (0, 1.566, .062), (.03, .02, .024)), .03)
    d = smin(d, cap(q, (.012, 1.697, .080), (.055, 1.697, .062), .015, .014), .025)
    d = smax(d, -ell(q, (.037, 1.664, .108), (.026, .021, .030)), .018)
    d = smin(d, cap(q, (0, 1.684, .088), (0, 1.640, .114), .0095, .0135), .014)
    d = smin(d, sph(q, (.0125, 1.634, .102), .0095), .01)
    d = smin(d, ell(q, (0, 1.602, .080), (.026, .014, .012)), .016)
    return d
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
EYE = (.0365, 1.6645, .066); ER = .0265

# ---------- pesi ----------
def w_auto(p, coat=False):
    W = np.zeros((len(p), len(BONES))); q = mx(p); X = p[:, 0]; y = q[:, 1]
    dT = U(ell(q, (0, 1.25, 0), (.15, .24, .11)), cap(q, (0, 1.41, -.015), (.12, 1.41, -.012), .06), ell(q, (0, 1.0, 0), (.16, .2, .13)))
    dA = path(q, [SH + D * .02, EL, WR, WR + D * .1], [.06, .045, .035, .035])
    a = ss(-.012, .055, dT - dA) * (q[:, 0] > .09)
    if coat: a = a * (y > .9 + (1 - np.clip(q[:, 0] / .3, 0, 1)) * .3)
    yy = y + .45 * np.maximum(p[:, 2], 0) * (y > 1.5)
    s1, s2, s3, s4 = ss(1.0, 1.10, y), ss(1.13, 1.26, y), ss(1.45, 1.51, y), ss(1.53, 1.585, yy)
    tr = [1 - s1, s1 * (1 - s2), s2 * (1 - s3), s3 * (1 - s4), s4]
    for i, t in enumerate(tr): W[:, i] = t * (1 - a)
    c = ss(.05, .16, q[:, 0]) * ss(1.28, 1.39, y) * .65 * W[:, 2]; W[:, 2] -= c
    l = (ss(.96, .84, y) if not coat else ss(.98, .60, y) * .75) * (1 - a)
    hp = W[:, 0].copy(); W[:, 0] = hp * (1 - l); lw = hp * l
    kn = ss(.555, .455, y) * (1 if not coat else .35); an = ss(.135, .065, y)
    Ls = ss(-.03, .03, X) if not coat else ss(-.12, .12, X)
    e = ss(-.04, .04, (q - EL) @ D); w = ss(-.022, .02, (q - WR) @ D)
    for side, sh in (('L', Ls), ('R', 1 - Ls)):
        on = (X > 0) if side == 'L' else (X <= 0)
        W[:, B['clav' + side]] = c * on
        W[:, B['uarm' + side]] = a * (1 - e) * on; W[:, B['farm' + side]] = a * e * (1 - w) * on; W[:, B['hand' + side]] = a * e * w * on
        W[:, B['uleg' + side]] = lw * sh * (1 - kn); W[:, B['lleg' + side]] = lw * sh * kn * (1 - an); W[:, B['foot' + side]] = lw * sh * kn * an
    return W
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
    def add(s, zone, f, lo, hi, h, tris, w=w_auto): s.parts.append(('sdf', zone, f, lo, hi, h, tris, w)); return s
    def head(s, zone, f, tris, w=head_w, h=.0055, lo=(-.24, 1.40, -.30), hi=(.24, 2.14, .24)): return s.add(zone, inhead(f), lo, hi, h, tris, w)
    def raw(s, zone, v, n, t, w): s.parts.append(('raw', zone, v, n, t, w)); return s
P = Piece
UP = ((-.72, .84, -.24), (.72, 1.56, .24)); LEG = ((-.26, 0, -.18), (.26, 1.1, .24)); FT = ((-.24, -.01, -.14), (.24, .36, .30)); HD = ((-.72, .84, -.12), (.72, 1.16, .12))
ARM = ((-.62, .95, -.16), (.62, 1.54, .16))
def disc(c, r, ang, off, n=18, rings=3, slit=1.0, up=0, side=0):
    """calotta sferica (iride/pupilla) su entrambi gli occhi"""
    vs, ns, ts = [], [], []
    for sx in (1, -1):
        b = len(vs); dirv = lambda a, t: V(np.sin(a) * np.cos(t) * slit, np.sin(a) * np.sin(t), np.cos(a))
        Ry = rot('y', 5 * sx + side * sx); Rx = rot('x', -up); C = V(c[0] * sx, c[1], c[2])
        def put(u): u = Rx @ (Ry @ norm(u)); vs.append(V(*H(*(C + u * (r + off))))); ns.append(u)
        put(V(0, 0, 1))
        for k in range(1, rings + 1):
            for i in range(n): put(dirv(ang * k / rings, 2 * np.pi * i / n))
        for i in range(n): ts.append((b, b + 1 + i, b + 1 + (i + 1) % n))
        for k in range(rings - 1):
            for i in range(n):
                a0 = b + 1 + k * n + i; a1 = b + 1 + k * n + (i + 1) % n; ts += [(a0, a0 + n, a1 + n), (a0, a1 + n, a1)]
    return np.array(vs), np.array(ns), np.array(ts)

body = lambda p: smin(smin(trunk(p), arms(p), .035), legs(p), .03)
P('body').add('SKIN', lambda p: smin(smin(smin(body(p), neck(p), .03), hand(p), .015), foot(p), .02), (-.72, -.01, -.2), (.72, 1.56, .22), .008, 5200)

# teste
P('head_umano').head('SKIN', _head, 1900)
def robot(p):
    q = mx(p); d = smin(box(q, (0, 1.67, -.005), (.082, .092, .092), .038), box(q, (0, 1.60, .02), (.058, .05, .068), .022), .02)
    d = smax(d, -box(q, (0, 1.667, .105), (.068, .026, .035), .014), .006)
    return smax(d, -U(*[box(q, (0, 1.592 + i * .013, .10), (.026, .0032, .03), .002) for i in range(3)]), .002)
P('head_robot', noeyes=1, covers=[0]).head('SKIN', robot, 1500).head('GLOW', lambda p: U(box(mx(p), (.034, 1.667, .072), (.021, .0085, .008), .006)), 160)\
 .head('DARK', lambda p: box(p, (0, 1.665, .035), (.07, .03, .035), .01), 120).head('METAL', lambda p: U(cyl(mx(p), (.07, 1.66, -.01), (.10, 1.66, -.01), .026), cyl(mx(p), (.093, 1.66, -.02), (.093, 1.80, -.035), .0035)), 420)\
 .head('GLOW', lambda p: sph(mx(p), (.093, 1.805, -.0357), .008), 80).add('DARK', lambda p: U(neck(p) + .008, *[tor(p, (0, 1.47 + i * .022, -.012), .046, .009) for i in range(4)]), (-.1, 1.42, -.12), (.1, 1.62, .1), .006, 500)
def skull(p):
    q = mx(p); d = smin(ell(q, (0, 1.69, -.012), (.088, .098, .104)), ell(q, (0, 1.618, .032), (.052, .05, .056)), .03)
    d = smin(d, cap(q, (.06, 1.642, .055), (.075, 1.648, .0), .014), .015); d = smin(d, ell(q, (0, 1.575, .045), (.044, .02, .042)), .015)
    d = smax(d, -ell(q, (.036, 1.662, .096), (.026, .025, .042)), .008); d = smax(d, -ell(q, (.007, 1.628, .098), (.007, .014, .03)), .004)
    d = smax(d, -ell(q, (.066, 1.61, .045), (.016, .02, .03)), .01); d = smax(d, -box(q, (0, 1.594, .09), (.04, .0022, .05), .001), .003)
    return smax(d, -U(*[box(q, (x, 1.595, .10), (.0013, .012, .02), .001) for x in (0, .011, .022, .032)]), .003)
P('head_teschio', noeyes=1, covers=[0]).head('SKIN', skull, 2200, h=.0045).head('DARK', lambda p: U(ell(mx(p), (.036, 1.662, .055), (.024, .022, .02)), ell(p, (0, 1.625, .06), (.014, .016, .02))), 200)\
 .head('GLOW', lambda p: sph(mx(p), (.036, 1.660, .074), .0085), 120).add('SKIN', lambda p: U(*[box(p, (0, 1.45 + i * .026, -.015), (.024, .009, .022), .008) for i in range(6)]), (-.1, 1.40, -.12), (.1, 1.64, .1), .006, 420)
def fox(p):
    q = mx(p); d = smin(ell(q, (0, 1.675, -.01), (.09, .092, .095)), ell(q, (.05, 1.63, .02), (.055, .048, .05)), .04)
    d = smin(d, cap(q, (0, 1.635, .06), (0, 1.618, .145), .040, .017), .035); d = smax(d, -ell(q, (.040, 1.672, .104), (.024, .02, .028)), .015)
    return d
foxear = lambda p: smax(cap(mx(p), (.052, 1.74, -.01), (.085, 1.85, -.02), .036, .006), -ell(mx(p), (.068, 1.785, .018), (.018, .05, .018)), .008)
P('head_volpe', noears=1).head('SKIN', lambda p: smin(fox(p), foxear(p), .012), 2100).head('SKIN2', lambda p: I(fox(p) - .003, smax(below(p, 1.622), ell(mx(p), (0, 1.60, .08), (.09, .035, .09)), .01)), 460)\
 .head('DARK', lambda p: ell(p, (0, 1.628, .160), (.012, .009, .010)), 90).head('SKIN2', lambda p: ell(mx(p), (.068, 1.782, .001), (.014, .042, .010)), 120)
def liz(p):
    q = mx(p); d = smin(ell(q, (0, 1.68, -.02), (.083, .085, .10)), ell(q, (0, 1.625, .06), (.058, .036, .075)), .05)
    d = smin(d, cap(q, (.02, 1.708, .07), (.062, 1.715, .02), .016), .02); d = smax(d, -ell(q, (.0435, 1.672, .092), (.022, .02, .032)), .012)
    d = smax(d, -box(q, (0, 1.612, .12), (.07, .0025, .07), .001), .005)
    for i in range(6): d = smin(d, cap(q, (0, 1.765 - i * .012 * i * .5, .03 - i * .032), (0, 1.80 - i * .012 * i * .5, .012 - i * .036), .014, .003), .008)
    return smax(d, -sph(q, (.018, 1.642, .135), .005), .003)
P('head_rettile', noears=1).head('SKIN', liz, 2300, h=.005).head('SKIN2', lambda p: I(liz(p) - .003, below(p, 1.609), -p[..., 2] + .0), 300)
P('head_pupazzo', noears=1, noeyes=1, covers=[0]).head('WHITE', lambda p: ell(p, (0, 1.675, 0), (.105, .108, .105)), 900).add('WHITE', neck, (-.1, 1.44, -.12), (.1, 1.62, .1), .008, 160)\
 .head('C', lambda p: cap(p, (0, 1.665, .09), (.012, 1.655, .20), .019, .004), 160)\
 .head('DARK', lambda p: U(sph(mx(p), (.038, 1.70, .093), .013), *[sph(mx(p), (x, y, z), .0075) for x, y, z in ((0, 1.612, .088), (.022, 1.617, .087), (.042, 1.63, .082))]), 520)

# orecchie
def ear(p, tip=0):
    q = mx(p); c = (.090, 1.655, -.014); R = rot('y', 25)
    d = ell(q, c, (.011, .031, .021), R); 
    if tip: d = smin(d, cap(q, (.092, 1.667, -.018), (.118 + tip * .3, 1.70 + tip * .35, -.05 - tip * .3), .017, .003), .015)
    return smax(d, -ell(q, (.102, 1.657, -.006), (.009, .02, .012), R), .006)
P('ears_umane').head('SKIN', ear, 340, h=.004, lo=(-.16, 1.55, -.12), hi=(.16, 1.82, .1))
P('ears_elfo').head('SKIN', lambda p: ear(p, .1), 420, h=.004, lo=(-.24, 1.55, -.18), hi=(.24, 1.86, .1))
P('ears_gatto').head('HAIR', foxear, 480).head('SKIN2', lambda p: ell(mx(p), (.068, 1.782, .001), (.014, .042, .010)), 120)
bun = lambda p: path(mx(p), [(.035, 1.76, -.02), (.055, 1.86, -.035), (.06, 1.96, -.06)], [.020, .027, .012], .02)
P('ears_coniglio').head('HAIR', bun, 420, hi=(.24, 2.1, .2)).head('SKIN2', lambda p: path(mx(p), [(.04, 1.79, 0), (.055, 1.86, -.012), (.06, 1.94, -.040)], [.007, .016, .005], .02), 160, hi=(.24, 2.1, .2))
P('ears_alce').head('A', lambda p: U(path(mx(p), [(.045, 1.77, -.01), (.10, 1.85, -.02), (.12, 1.95, -.02)], [.015, .013, .006], .01), cap(mx(p), (.095, 1.845, -.02), (.155, 1.89, .0), .011, .005), cap(mx(p), (.108, 1.90, -.02), (.075, 1.96, .0), .009, .004)), 620, hi=(.26, 2.1, .2))

# occhi
def lids(cut, ang, low=-.6):
    def f(p):
        q = mx(p) - V(*EYE); a = np.radians(ang); s = length(q) - (ER + .0035)
        up = -(q[..., 1] * np.cos(a) - (q[..., 0]) * np.sin(a) - ER * cut); lo = q[..., 1] - ER * low
        return smax(s, -smax(-up, -lo, .001), .002)
    return f
def eyes(name, cut, ang, low=-.62, iris=.62, pup=.30, slit=1, izone='IRIS', pz='PUPIL', white='EYE'):
    p = P('eyes_' + name)
    p.head(white, lambda p: sph(mx(p), EYE, ER), 420, h=.004, lo=(-.1, 1.62, 0), hi=(.1, 1.76, .16))
    p.head('SKIN', lids(cut, ang, low), 700, h=.0036, lo=(-.1, 1.62, 0), hi=(.1, 1.76, .16))
    p.raw(izone, *disc(EYE, ER, iris, .0008), head_w); p.raw(pz, *disc(EYE, ER, pup, .0016, slit=slit, n=14, rings=2), head_w)
    p.raw('WHITE', *disc(EYE, ER, .11, .0024, n=8, rings=1, up=17, side=-14), head_w)
eyes('normali', .48, 0); eyes('decisi', .34, 20); eyes('assonnati', .10, -6); eyes('spalancati', .85, 0, -.85, .55, .24); eyes('felini', .42, 14, -.55, .74, .52, .28)
eyes('laser', .40, 12, -.5, .60, .26, 1, 'GLOW', 'WHITE', 'DARK'); eyes('demone', .36, 18, -.6, .66, .5, .22, 'GLOW', 'DARK', 'DARK')
def brows(name, pts, r): P('brows_' + name).head('BROW', lambda p: facepath(mx(p), pts, r, .003), 260, h=.004, lo=(-.12, 1.64, 0), hi=(.12, 1.80, .16))
brows('naturali', [(.016, 1.703), (.040, 1.712), (.062, 1.702)], [.0058, .0060, .0035]); brows('folte', [(.013, 1.703), (.040, 1.713), (.066, 1.702)], [.0095, .0100, .005])
brows('arrabbiate', [(.012, 1.694), (.040, 1.710), (.066, 1.722)], [.0085, .0075, .003]); brows('sottili', [(.018, 1.708), (.042, 1.722), (.064, 1.710)], [.003, .0036, .002])
brows('triste', [(.014, 1.719), (.040, 1.712), (.064, 1.698)], [.0065, .006, .003])
def mouth(name, pts, r, teeth=None):
    p = P('mouth_' + name).head('LIP', lambda p: facepath(p, pts, r, .0), 260, h=.0035, lo=(-.08, 1.55, 0), hi=(.08, 1.66, .16))
    if teeth: p.head('WHITE', lambda p: facepath(p, teeth[0], teeth[1], .002), 160, h=.003, lo=(-.08, 1.55, 0), hi=(.08, 1.66, .16))
mouth('neutra', [(-.027, 1.601), (0, 1.603), (.027, 1.601)], [.003, .0062, .003]); mouth('sorriso', [(-.034, 1.611), (-.018, 1.601), (0, 1.598), (.018, 1.601), (.034, 1.611)], [.003, .005, .006, .005, .003])
mouth('ghigno', [(-.024, 1.599), (0, 1.600), (.022, 1.605), (.036, 1.615)], [.003, .0055, .0052, .003]); mouth('denti', [(-.036, 1.612), (-.018, 1.602), (0, 1.599), (.018, 1.602), (.036, 1.612)], [.004, .0095, .0108, .0095, .004], ([(-.024, 1.606), (0, 1.602), (.024, 1.606)], [.004, .0055, .004]))
mouth('zanne', [(-.030, 1.599), (0, 1.603), (.030, 1.599)], [.003, .0075, .003], ([(.017, 1.604), (.018, 1.588)], [.004, .0012]))

# barba
jaw = lambda p, o: smax(_head(p) - o, below(p, 1.625), .012)
nomouth = lambda p: ell(p, (0, 1.602, .10), (.026, .0095, .04))
P('beard_corta').head('HAIR', lambda p: smax(smax(jaw(p, .006), -nomouth(p), .006), -p[..., 2] - .005, .01), 700)
P('beard_lunga').head('HAIR', lambda p: smax(smin(smax(jaw(p, .013), -p[..., 2] - .005, .01), path(p, [(0, 1.575, .062), (0, 1.52, .085), (0, 1.455, .085)], [.055, .045, .008], .03), .03) + .0025 * np.sin(p[..., 0] * 330 + p[..., 1] * 60), -nomouth(p), .006), 1100)
stache = lambda p, k=0: facepath(mx(p), [(.003, 1.619), (.022, 1.617), (.040 + k * .4, 1.606 + k)], [.0085, .008, .0025], .004)
P('beard_baffi').head('HAIR', stache, 300, h=.004); P('beard_manubrio').head('HAIR', lambda p: facepath(mx(p), [(.003, 1.619), (.024, 1.614), (.044, 1.612), (.054, 1.628)], [.0085, .008, .005, .002], .006), 360, h=.004)
P('beard_pizzetto').head('HAIR', lambda p: U(stache(p), cap(p, (0, 1.580, .078), (0, 1.553, .086), .015, .006)), 420, h=.004)
P('beard_natale').head('WHITE', lambda p: smax(smin(smax(jaw(p, .018), -p[..., 2] - .01, .01), path(p, [(0, 1.575, .05), (0, 1.52, .075), (.012, 1.44, .085), (-.01, 1.39, .10)], [.070, .062, .035, .006], .03), .03) + .004 * np.sin(p[..., 0] * 160 + 30 * p[..., 1]) * np.sin(p[..., 1] * 130), -nomouth(p), .006), 1200, lo=(-.24, 1.30, -.2)).head('WHITE', lambda p: stache(p, -.012) - .004, 260, h=.004)

# capelli
skul = lambda p, o: ell(p, (0, 1.690, -.016), (.088 + o, .102 + o, .104 + o))
def hairline(p, y=1.735, back=1.62):   # negativo dove ci sono i capelli
    z = p[..., 2]; return (back + (y - back) * ss(-.055, .045, z)) - p[..., 1]
def hcap(p, o=.010, y=1.735, back=1.62): return smax(skul(mx(p), o), hairline(p, y, back), .012)
def tuft(p, L, k=.012):
    d = None
    for a, b, r in L:
        e = cap(p, a, b, r, .004); d = e if d is None else smin(d, e, k)
    return d
P('hair_rasati').head('HAIR', lambda p: hcap(p, .0035), 600)
P('hair_corti').head('HAIR', lambda p: smin(hcap(p, .014), tuft(p, [((x * .5, 1.785, .03), (x + .015, 1.80 - abs(x) * .4, .088), .026) for x in (-.05, -.02, .015, .05)]), .02), 1000)
P('hair_ciuffo').head('HAIR', lambda p: smin(hcap(p, .009), path(p, [(-.045, 1.765, .05), (-.02, 1.825, .075), (.03, 1.835, .06), (.07, 1.80, .02)], [.026, .036, .032, .012], .03), .025) + .0018 * np.sin(p[..., 0] * 260 + p[..., 1] * 90), 1200)
P('hair_mohawk').head('HAIR', lambda p: smin(hcap(p, .002), smax(np.abs(p[..., 0]) - .016 + .10 * np.maximum(p[..., 1] - 1.80, 0) + .5 * np.maximum(1.775 - p[..., 1], 0) * (p[..., 2] > .03), U(sph(p, (0, 1.73, -.03), .155) + .6 * np.maximum(p[..., 2] - .04, 0) * (p[..., 1] < 1.80)) + .012 * np.sin(np.arctan2(p[..., 1] - 1.73, p[..., 2] + .03) * 16), .01), .01), 1300)
rng = np.random.default_rng(4)
def spikes():
    L = []
    for th in np.linspace(-2.9, 2.9, 11):
        for el, ln in ((.35, .055), (.85, .085), (1.3, .09)):
            if abs(th) < .8 and el < .5: continue
            a = th + (.25 if el > .5 else 0); d = V(np.sin(a) * np.cos(el), np.sin(el), np.cos(a) * np.cos(el)); c = V(0, 1.695, -.016)
            L.append((c + d * .085, c + d * (.10 + ln) + V(0, -.01, -.02), .030))
    return L
SPK = spikes(); P('hair_spettinati').head('HAIR', lambda p: smin(hcap(p, .010), tuft(p, SPK, .010), .015), 1900)
def bob(p, y0, o=.022, fr=1.742):
    q = mx(p); d = smin(skul(q, o), smax(ell(q, (0, 1.66, -.03), (.108, .16, .095)), above(p, y0), .015), .03)
    face = I(-(p[..., 2] - .012), above(p, y0 - .2)); cut = smax(ell(q, (0, 1.63, .10), (.078, .118, .115)), below(p, fr), .012)
    return smax(d, -cut, .012) + .0016 * np.sin(np.arctan2(p[..., 0], p[..., 2]) * 34)
P('hair_caschetto').head('HAIR', lambda p: bob(p, 1.575), 1500)
P('hair_lunghi').head('HAIR', lambda p: smin(bob(p, 1.56, .020, 1.755), smax(ell(p, (0, 1.50, -.075), (.105, .24, .042)), below(p, 1.70), .03) + .003 * np.sin(p[..., 0] * 190), .03), 2000, w=chain(['head', 'hairb'], 1, [1.56], .09), lo=(-.24, 1.18, -.30))
P('hair_coda').head('HAIR', lambda p: hcap(p, .010, 1.74, 1.635), 800).head('HAIR', lambda p: path(p, [(0, 1.755, -.10), (0, 1.77, -.165), (0, 1.66, -.20), (0, 1.50, -.185)], [.022, .034, .036, .005], .03) + .002 * np.sin(p[..., 0] * 260), 800, w=rigid('hairb'), lo=(-.1, 1.35, -.34)).head('C', lambda p: tor(p, (0, 1.762, -.128), .02, .008, 2), 160)
P('hair_chignon').head('HAIR', lambda p: hcap(p, .010, 1.74, 1.635) + .0015 * np.sin(p[..., 0] * 300), 900).head('HAIR', lambda p: sph(p, (0, 1.815, -.07), .046) + .003 * np.sin(p[..., 1] * 260 + p[..., 0] * 160), 500).head('C', lambda p: tor(p, (0, 1.785, -.055), .034, .007, 1, rot=rot('x', 28)), 200)
P('hair_ricci').head('HAIR', lambda p: smax(smin(hcap(p, .02), ell(p, (0, 1.735, -.035), (.150, .135, .135)), .03) + .009 * np.sin(p[..., 0] * 95) * np.sin(p[..., 1] * 95 + 1) * np.sin(p[..., 2] * 95), -ell(p, (0, 1.63, .11), (.085, .108, .12)), .02), 2000)
def braid(q): return U(*[ell(q, (.085 + .006 * i, 1.60 - i * .034, .012 + .006 * i), (.020 - .0012 * i, .024, .019 - .001 * i)) for i in range(8)])
P('hair_trecce').head('HAIR', lambda p: smax(hcap(p, .011, 1.745, 1.60), .004 - np.abs(p[..., 0]) - .0, .008), 1000).head('HAIR', lambda p: braid(mx(p)), 1000, w=chain(['head', 'hairb'], 1, [1.52], .1), lo=(-.2, 1.25, -.1)).head('C', lambda p: tor(mx(p), (.127, 1.36, .054), .008, .006), 160, w=chain(['head', 'hairb'], 1, [1.52], .1), lo=(-.2, 1.25, -.1))
P('hair_dread').head('HAIR', lambda p: hcap(p, .012, 1.745, 1.62), 700).head('HAIR', lambda p: U(*[path(p, [(np.sin(a) * .08, 1.75, -.02 + np.cos(a) * .08), (np.sin(a) * .122, 1.66, -.03 + np.cos(a) * .115), (np.sin(a) * .128, 1.52 - .03 * (i % 2), -.04 + np.cos(a) * .115)], [.014, .014, .008]) for i, a in enumerate(np.linspace(1.15, 5.13, 12))]), 2000, w=chain(['head', 'hairb'], 1, [1.60], .1), lo=(-.24, 1.33, -.30))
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
P('hat_cilindro', squash=1.75).head('A', lambda p: U(cyl(p, (0, 1.752, -.012), (0, 1.763, -.012), .155, .005), cyl(p, (0, 1.75, -.012), (0, 1.93, -.02), .098, .010, .108)), 700).head('B', lambda p: cyl(p, (0, 1.763, -.012), (0, 1.80, -.013), .1015, .004, .1025), 260)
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

# ---------- vestiti: busto ----------
fold = lambda p, k=1: k * .0032 * np.sin(p[..., 1] * 85 + 14 * np.sin(p[..., 0] * 13) + p[..., 2] * 25) * ss(1.36, 1.1, p[..., 1])
def sleeve(p, t, s0, s1, flare=0): q = mx(p); s = arm_s(q); return smax(smax(arms(p) - t - flare * np.clip(s, 0, 1), s - s1, .006), s0 - s, .01)
def shirt(p, t, y0, s1, flare=.02, ynk=1.468, k=1):
    return smin(smax(smax(trunk(p) - t + fold(p, k), above(p, y0), .006), below(p, ynk - .10 * ss(.0, .12, p[..., 2]) * ss(.1, .0, np.abs(p[..., 0]))), .006), sleeve(p, t, -.04, s1, flare), .03)
collar = lambda p, y=1.468, R=.066, r=.011: tor(p, (0, y, -.012), R, r, 1, (1.02, 1.0), rot('x', 14))
hem = lambda p, t, y, h=.018: I(trunk(p) - t, np.abs(p[..., 1] - y) - h)
cuff = lambda p, t, s, w=.014: I(arms(p) - t, np.abs(arm_s(mx(p)) - s) - w)
def star(p, c, R, th, n=5, inner=.45):
    q = p - V(*c); a = np.arctan2(q[..., 0], q[..., 1]); r = np.sqrt(q[..., 0] ** 2 + q[..., 1] ** 2); k = np.abs(((a / (2 * np.pi) * n) % 1) - .5) * 2
    return I((r - R * (inner + (1 - inner) * k ** 1.3)) * .6, np.abs(q[..., 2]) - th)
onchest = lambda f, t: lambda p: I(trunk(p) - t, f(p), -p[..., 2])
P('torso_maglietta', covers=[1, 2]).add('A', lambda p: shirt(p, .012, .905, .175, .05), *UP, .009, 2300).add('B', lambda p: U(collar(p, 1.462), cuff(p, .0225, .170, .008)), *UP, .008, 620).add('C', onchest(lambda p: star(p, (0, 1.30, .1), .055, .1), .0145), (-.1, 1.2, 0), (.1, 1.4, .2), .005, 300)
P('torso_canotta', covers=[2]).add('A', lambda p: smax(smax(trunk(p) - .009 + fold(p), above(p, .905), .006), -U(ell(mx(p), (.20, 1.40, 0), (.075, .13, .2)), ell(p, (0, 1.49, .05), (.075, .10, .12))), .012), *UP, .009, 1500).add('B', lambda p: hem(p, .013, .925, .012), *UP, .009, 300)
hoodS = lambda p, t=.026: shirt(p, t, .93, .50, .012, 1.47, 1.6)
P('torso_felpa', covers=[1, 2, 3]).add('A', hoodS, *UP, .010, 2600).add('B', lambda p: U(hem(p, .028, .925, .022), cuff(p, .020, .512, .020)), *UP, .009, 800)\
 .add('A', lambda p: smax(smin(tor(p, (0, 1.475, -.02), .083, .030, 1, (1.05, 1.1), rot('x', 20)), ell(p, (0, 1.43, -.115), (.10, .085, .05)), .04), -ell(p, (0, 1.53, -.01), (.07, .075, .085)), .02), (-.2, 1.3, -.22), (.2, 1.6, .16), .008, 900, rigid('chest'))\
 .add('B', lambda p: I(trunk(p) - .036, box(p, (0, 1.045, .1), (.092, .052, .1), .02)), (-.15, .95, 0), (.15, 1.15, .2), .008, 300).add('C', lambda p: U(path(mx(p), [(.035, 1.425, .105), (.038, 1.33, .152), (.036, 1.27, .150)], [.005, .005, .006])), (-.1, 1.2, 0), (.1, 1.5, .2), .005, 300)
vest = lambda p, t: smax(smax(smax(trunk(p) - t, above(p, 1.0), .008), below(p, 1.425), .01), -ell(mx(p), (.215, 1.38, 0), (.075, .13, .2)), .015)
P('torso_tattica', covers=[1, 2, 3]).add('A', lambda p: shirt(p, .013, .93, .50, .008), *UP, .010, 2000).add('B', lambda p: smax(vest(p, .036), -ell(p, (0, 1.47, .06), (.07, .07, .1)), .01), *UP, .009, 1300)\
 .add('C', lambda p: U(*[I(trunk(p) - .062, box(p, (x, 1.09, .1), (.030, .046, .1), .010)) for x in (-.075, 0, .075)], I(trunk(p) - .054, box(p, (.055, 1.27, .1), (.036, .03, .1), .008))), (-.2, .98, 0), (.2, 1.36, .26), .007, 900)\
 .add('DARK', lambda p: U(collar(p, 1.468, .064, .014), hem(p, .040, 1.012, .012), box(mx(p), (.085, 1.435, -.01), (.022, .012, .07), .006)), *UP, .009, 700).add('METAL', lambda p: cyl(p, (-.07, 1.30, .115), (-.07, 1.40, .10), .012), (-.12, 1.25, .05), (0, 1.45, .2), .006, 160, rigid('chest'))
P('torso_armatura', covers=[1, 2, 3]).add('B', lambda p: shirt(p, .008, .93, .50, .004), *UP, .010, 1500)\
 .add('A', lambda p: U(smax(vest(p, .034) - .012 * ss(.05, .0, np.abs(p[..., 0])) * ss(.0, .06, p[..., 2]), above(p, 1.165), .006), I(trunk(p) - .026, np.abs(p[..., 1] - 1.085) - .032), I(arms(p) - .020, np.abs(arm_s(mx(p)) - .40) - .075)), *UP, .009, 2200)\
 .add('C', lambda p: U(I(trunk(p) - .034, np.abs(p[..., 1] - 1.03) - .012), I(arms(p) - .025, np.abs(np.abs(arm_s(mx(p)) - .40) - .072) - .007), collar(p, 1.455, .078, .016)), *UP, .009, 1000).add('GLOW', lambda p: U(cyl(p, (0, 1.30, .10), (0, 1.30, .166), .030), box(mx(p), (.075, 1.35, .13), (.030, .004, .03), .003, rot('z', -20))), (-.15, 1.2, .05), (.15, 1.42, .2), .006, 400, rigid('chest'))
P('torso_cappotto', covers=[1, 2, 3]).add('A', lambda p: smax(smin(shirt(p, .024, .95, .50, .02, 1.47, .6), smax(smax(cyl(p * V(1, 1, 1.25), (0, .47, -.01), (0, 1.12, 0), .235, .01, .150), above(p, .48), .01), below(p, 1.12), .02), .03), -I(p[..., 1] * 0 + np.abs(p[..., 0]) - .012 - .10 * np.maximum(1.0 - p[..., 1], 0), -p[..., 2], below(p, 1.02)), .01), (-.72, .42, -.26), (.72, 1.56, .26), .010, 2900, lambda p: w_auto(p, True))\
 .add('B', lambda p: U(smax(tor(p, (0, 1.485, -.018), .082, .026, 1, (1.05, 1.05), rot('x', 22)), -ell(p, (0, 1.50, .11), (.045, .08, .07)), .01), cuff(p, .040, .485, .024), I(trunk(p) - .034, np.abs(np.abs(p[..., 0]) - .055 + .16 * (1.44 - p[..., 1])) - .018, -p[..., 2], np.abs(p[..., 1] - 1.36) - .09)), *UP, .009, 1300)\
 .add('DARK', lambda p: hem(p, .036, 1.05, .018), *UP, .009, 420).add('GOLD', lambda p: U(box(p, (0, 1.05, .125), (.022, .021, .012), .004), *[sph(mx(p), (.045, y, .127 - abs(y - 1.2) * .1), .009) for y in (1.12, 1.19, 1.26)]), (-.1, 1.0, .05), (.1, 1.32, .2), .005, 460)
P('torso_completo', covers=[1, 2, 3]).add('A', lambda p: smax(shirt(p, .017, .885, .495, .010, 1.465, .4), -I(np.abs(p[..., 0]) - .26 * (p[..., 1] - 1.16), -p[..., 2]), .004), *UP, .009, 2400)\
 .add('WHITE', lambda p: U(smax(I(trunk(p) - .010, np.abs(p[..., 0]) - .10, -p[..., 2]), above(p, 1.10), .004), tor(p, (0, 1.478, -.012), .061, .014, 1, rot=rot('x', 14)), cuff(p, .013, .508, .010)), *UP, .008, 900)\
 .add('B', lambda p: I(trunk(p) - .0235, np.abs(np.abs(p[..., 0]) - .022 - .26 * (p[..., 1] - 1.16)) - .020 * ss(1.14, 1.22, p[..., 1]), -p[..., 2], above(p, 1.15), below(p, 1.455)), (-.2, 1.1, 0), (.2, 1.5, .2), .0065, 500).add('C', lambda p: U(I(trunk(p) - .020, np.abs(p[..., 0]) - .010 - .012 * ss(1.42, 1.18, p[..., 1]), -p[..., 2], above(p, 1.13), below(p, 1.45)), box(p, (0, 1.448, .062), (.014, .013, .010), .005), box(p, (.085, 1.345, .115), (.018, .010, .012), .003, rot('x', -20))), (-.15, 1.1, 0), (.15, 1.5, .2), .006, 420).add('GOLD', lambda p: U(*[sph(p, (0, y, .122 - (1.12 - y) * .02), .008) for y in (1.03, 1.11)]), (-.05, 1, .05), (.05, 1.2, .2), .005, 100)
P('torso_tuta', covers=[1, 2, 3]).add('A', lambda p: shirt(p, .008, .90, .515, .004, 1.50, 0), *UP, .010, 1900).add('B', lambda p: U(smax(I(trunk(p) - .017, np.abs(np.abs(p[..., 0]) - .11) - .035), np.abs(p[..., 1] - 1.22) - .16, .01), I(arms(p) - .015, np.abs(arm_s(mx(p)) - .14) - .05), I(arms(p) - .015, np.abs(arm_s(mx(p)) - .40) - .05), tor(p, (0, 1.49, -.014), .062, .016)), *UP, .009, 1600)\
 .add('GLOW', lambda p: U(I(trunk(p) - .019, np.abs(np.abs(p[..., 0]) - .070) - .0035, np.abs(p[..., 1] - 1.21) - .16), I(arms(p) - .019, np.abs(np.abs(arm_s(mx(p)) - .27) - .075) - .0035), I(trunk(p) - .016, box(p, (0, 1.30, .1), (.022, .022, .1), .003, rot('z', 45)), -p[..., 2])), *UP, .0065, 1300)
def zig(p, y, a=.016, w=.0085, f=9): t = np.arctan2(p[..., 0], p[..., 2]) * f / np.pi; return np.abs(p[..., 1] - y - a * (2 * np.abs((t % 1) - .5) * 2 - 1)) - w
P('torso_maglione', covers=[1, 2, 3]).add('A', lambda p: hoodS(p, .022), *UP, .010, 2300).add('B', lambda p: U(hem(p, .026, .925, .022), cuff(p, .018, .512, .020), tor(p, (0, 1.485, -.014), .064, .022), I(trunk(p) - .0245, zig(p, 1.33), np.abs(p[..., 0]) - .19), I(trunk(p) - .0245, zig(p, 1.09), np.abs(p[..., 0]) - .19)), *UP, .0075, 2200)\
 .add('C', lambda p: U(I(trunk(p) - .0245, np.abs(p[..., 1] - 1.375) - .005, np.abs(p[..., 0]) - .17), I(trunk(p) - .0245, np.abs(p[..., 1] - 1.045) - .005, np.abs(p[..., 0]) - .17), onchest(lambda q: star(q, (0, 1.21, .1), .05, .1, 6, .3), .0255)(p), I(arms(p) - .0265, np.abs(np.abs(arm_s(mx(p)) - .26) - .02) - .005)), *UP, .007, 1500)
P('torso_kimono', covers=[1, 2]).add('A', lambda p: smax(smin(shirt(p, .018, .90, .40, .11, 1.47, .8), smax(smax(cyl(p * V(1, 1, 1.25), (0, .70, 0), (0, 1.0, 0), .195, .01, .150), above(p, .72), .01), below(p, 1.0), .02), .03), -ell(p, (0, 1.50, .06), (.05, .15, .08)), .01), (-.72, .66, -.26), (.72, 1.56, .26), .010, 2600, lambda p: w_auto(p, True))\
 .add('B', lambda p: U(I(trunk(p) - .025, np.abs(np.abs(p[..., 0]) - .012 - .23 * (p[..., 1] - 1.13)) - .014, -p[..., 2], above(p, 1.08), below(p, 1.47)), hem(p, .035, 1.05, .040)), *UP, .008, 900).add('C', lambda p: U(hem(p, .041, 1.05, .008), ell(p, (0, 1.05, -.165), (.07, .05, .035))), *UP, .008, 520)

# ---------- gambe ----------
hipz = lambda p, t, y1: smax(smin(smax(trunk(p) - t, below(p, 1.0), .006), smax(legs(p) - t, below(p, .97), .01), .03), above(p, y1), .006)
belt = lambda p, t=.017: I(smin(trunk(p), legs(p), .03) - t, np.abs(p[..., 1] - .985) - .017)
buckle = lambda p: box(p, (0, .985, .118), (.022, .018, .010), .005)
P('legs_jeans', covers=[2, 6, 7]).add('A', lambda p: hipz(p, .010 + .010 * ss(.45, .1, p[..., 1]), .095) + fold(p * V(1, .8, 1) + V(0, .45, 0), .8) * ss(.7, .2, p[..., 1]), *LEG, .010, 1900).add('B', lambda p: I(legs(p) - .028, np.abs(p[..., 1] - .118) - .022), *LEG, .009, 420).add('DARK', belt, *LEG, .009, 360).add('GOLD', buckle, (-.05, .94, .08), (.05, 1.03, .15), .005, 100, rigid('hips'))
P('legs_cargo', covers=[2, 6, 7]).add('A', lambda p: hipz(p, .022, .12) + fold(p * V(1, .8, 1) + V(0, .45, 0), 1.3), *LEG, .010, 2000).add('B', lambda p: U(I(legs(p) - .044, box(mx(p), (.19, .66, 0), (.05, .062, .055), .010)), I(legs(p) - .032, box(mx(p), (.114, .50, .08), (.045, .05, .06), .02)), I(legs(p) - .030, np.abs(p[..., 1] - .135) - .016)), *LEG, .008, 1200).add('DARK', lambda p: U(belt(p, .028), I(legs(p) - .030, np.abs(p[..., 1] - .79) - .009, -p[..., 0])), *LEG, .009, 520).add('METAL', buckle, (-.05, .94, .08), (.05, 1.03, .16), .005, 100, rigid('hips'))
P('legs_corti', covers=[2]).add('A', lambda p: hipz(p, .016 + .030 * ss(.9, .55, p[..., 1]), .565) + fold(p + V(0, .45, 0)), *LEG, .010, 1500).add('B', lambda p: U(I(legs(p) - .0475, np.abs(p[..., 1] - .578) - .012), belt(p, .020)), *LEG, .009, 520)
P('legs_armatura', covers=[2, 6, 7]).add('B', lambda p: hipz(p, .008, .10), *LEG, .011, 1100).add('A', lambda p: U(I(legs(p) - .030, np.abs(p[..., 1] - .70) - .095, -p[..., 2] - .035), I(legs(p) - .026, np.abs(p[..., 1] - .27) - .13), I(smin(trunk(p), legs(p), .03) - .034, box(mx(p), (.13, .90, .02), (.07, .062, .10), .02))), *LEG, .009, 1700).add('C', lambda p: U(ell(mx(p), (.115, .505, .045), (.05, .058, .045)), belt(p, .026)), *LEG, .009, 620).add('GLOW', lambda p: U(I(legs(p) - .033, np.abs(np.abs(mx(p)[..., 0] - .115)) - .005, -p[..., 2], np.abs(p[..., 1] - .70) - .06), I(legs(p) - .029, np.abs(mx(p)[..., 0] - .12) - .005, -p[..., 2], np.abs(p[..., 1] - .28) - .08)), *LEG, .0065, 360)
P('legs_eleganti', covers=[2, 6, 7]).add('A', lambda p: hipz(p, .011 + .012 * ss(.5, .1, p[..., 1]), .085), *LEG, .011, 1400).add('B', lambda p: I(legs(p) - .0135 - .012 * ss(.5, .1, p[..., 1]), np.abs(p[..., 2]) - .008, np.abs(p[..., 1] - .5) - .41, -mx(p)[..., 0] + .11), *LEG, .008, 420).add('DARK', belt, *LEG, .009, 340).add('GOLD', buckle, (-.05, .94, .08), (.05, 1.03, .15), .005, 100, rigid('hips'))
P('legs_leggings', covers=[2, 6, 7]).add('A', lambda p: hipz(p, .006, .10), *LEG, .011, 1300).add('B', lambda p: U(I(legs(p) - .010, np.abs(p[..., 1] - .47) - .07, -p[..., 2]), belt(p, .012)), *LEG, .009, 460).add('GLOW', lambda p: I(legs(p) - .010, np.abs(p[..., 2] + .005) - .004, np.abs(p[..., 1] - .5) - .37, -mx(p)[..., 0] + .11), *LEG, .007, 420)
P('legs_kilt', covers=[2]).add('A', lambda p: smax(cyl(p * V(1, 1, 1.22), (0, .55, 0), (0, 1.0, 0), .215, .006, .150), above(p, .56), .005) + .006 * np.sin(np.arctan2(p[..., 0], p[..., 2]) * 22) * ss(.95, .6, p[..., 1]), (-.27, .52, -.24), (.27, 1.05, .24), .009, 2200, lambda p: w_auto(p, True)).add('DARK', lambda p: belt(p, .024), *LEG, .009, 340).add('B', lambda p: box(p, (0, .85, .165), (.04, .05, .018), .015), (-.08, .75, .1), (.08, .93, .22), .007, 200, rigid('hips')).add('GOLD', lambda p: box(p, (0, .985, .125), (.024, .018, .010), .005), (-.05, .94, .08), (.05, 1.03, .15), .005, 100, rigid('hips'))
P('legs_jogger', covers=[2, 6, 7]).add('A', lambda p: hipz(p, .020 + .008 * np.sin(p[..., 1] * 14), .13) + fold(p + V(0, .45, 0), 1.2), *LEG, .010, 1800).add('B', lambda p: I(legs(p) - .0235 - .008 * np.sin(p[..., 1] * 14), np.abs(p[..., 2]) - .013, np.abs(p[..., 1] - .55) - .38, -mx(p)[..., 0] + .11), *LEG, .008, 460).add('C', lambda p: U(I(legs(p) - .016, np.abs(p[..., 1] - .128) - .02), belt(p, .024)), *LEG, .009, 460)

# ---------- scarpe ----------
fw = lambda p: rigid('footL', 'footR')(p)
sole = lambda p, g, y: smax(smax(foot(p, g), below(p, y), .004), -p[..., 1] + .001, .003)
bootw = w_auto
P('shoes_sneakers', covers=[8]).add('A', lambda p: smax(foot(p, .010), below(p, .125), .012), *FT, .007, 1100, fw).add('B', lambda p: sole(p, .018, .030), *FT, .006, 700, fw).add('C', lambda p: U(I(foot(p, .013), np.abs(p[..., 2] - .02 - .5 * (p[..., 1] - .05)) - .010, below(p, .085), above(p, .03)), I(foot(p, .013), np.abs(p[..., 1] - .115) - .010)), *FT, .0065, 520, fw).add('WHITE', lambda p: U(*[box(mx(p), (.131, .090 - i * .011, .035 + i * .022), (.022, .004, .005), .003) for i in range(4)]), *FT, .006, 420, fw)
boot = lambda p, g: smin(foot(p, g), smax(legs(p) - g - .004, below(p, .29), .01), .02)
P('shoes_stivali', covers=[8]).add('A', lambda p: boot(p, .013), *FT, .008, 1500, bootw).add('B', lambda p: U(sole(p, .022, .034), I(boot(p, .020), np.abs(p[..., 1] - .275) - .014)), *FT, .007, 900, bootw).add('C', lambda p: U(*[box(mx(p), (.127, .10 + i * .03, .065 - i * .012), (.022, .004, .012), .003) for i in range(6)]), *FT, .006, 520, bootw)
P('shoes_corazzati', covers=[8]).add('A', lambda p: U(I(boot(p, .026), np.abs(p[..., 1] - .20) - .085), I(foot(p, .020), -p[..., 2] + .03)), *FT, .008, 1300, bootw).add('B', lambda p: boot(p, .010), *FT, .009, 800, bootw).add('C', lambda p: U(sole(p, .028, .030), I(foot(p, .026), np.abs(p[..., 2] - .06) - .010)), *FT, .007, 800, fw).add('GLOW', lambda p: I(foot(p, .030), np.abs(p[..., 1] - .034) - .004), *FT, .0065, 420, fw)
P('shoes_elfo', covers=[8]).add('A', lambda p: smin(smax(foot(p, .010), below(p, .16), .01), path(mx(p), [(.138, .035, .15), (.14, .045, .215), (.14, .095, .235), (.14, .115, .205)], [.036, .022, .014, .007], .02), .02), *FT, .007, 1300, fw).add('GOLD', lambda p: sph(mx(p), (.14, .118, .198), .015), *FT, .006, 160, fw).add('B', lambda p: U(*[cap(mx(p), (.125 + np.sin(a) * .045, .150, -.018 + np.cos(a) * .045), (.125 + np.sin(a) * .068, .118, -.018 + np.cos(a) * .068), .017, .004) for a in np.arange(7) * np.pi * 2 / 7]), *FT, .007, 900, fw)
P('shoes_hover', covers=[8]).add('A', lambda p: boot(p, .014), *FT, .008, 1100, bootw).add('B', lambda p: U(box(mx(p), (.128, .05, -.075), (.040, .045, .030), .014), I(foot(p, .024), -p[..., 2] + .06, below(p, .06))), *FT, .007, 620, fw).add('GLOW', lambda p: U(sole(p, .012, .012), box(mx(p), (.128, .05, -.105), (.022, .022, .008), .006), I(boot(p, .018), np.abs(p[..., 1] - .22) - .006)), *FT, .0065, 700, bootw)

# ---------- guanti ----------
P('gloves_pelle', covers=[5]).add('A', lambda p: smax(smin(hand(p, .005), arms(p) - .009, .012), .475 - arm_s(mx(p)), .006), *HD, .0065, 1500).add('B', lambda p: cuff(p, .017, .482, .013), *HD, .007, 300)
P('gloves_mezzedita').add('A', lambda p: smax(smax(smin(hand(p, .005), arms(p) - .008, .012), .49 - arm_s(mx(p)), .006), arm_s(mx(p)) - .640, .004), *HD, .0065, 1000).add('B', lambda p: U(cuff(p, .014, .50, .012), *[sph(mx(p), WR + D * .092 + N * -.012 + T * (-.036 + .0235 * i), .010) for i in range(4)]), *HD, .006, 620)
P('gloves_corazza', covers=[5]).add('B', lambda p: smax(smin(hand(p, .004), arms(p) - .008, .012), .49 - arm_s(mx(p)), .006), *HD, .007, 1000).add('A', lambda p: U(I(arms(p) - .030, np.abs(arm_s(mx(p)) - .455) - .055), box(mx(p), WR + D * .055 - N * .018, (.040, .010, .040), .007, np.stack([D, N, T], 1))), *HD, .0075, 800).add('C', lambda p: U(cuff(p, .034, .405, .008), cuff(p, .034, .508, .006)), *HD, .007, 420)
P('gloves_artigli', covers=[5]).add('A', lambda p: smax(smin(hand(p, .005), arms(p) - .010, .012), .44 - arm_s(mx(p)), .006), *HD, .007, 1200).add('METAL', lambda p: U(*[path(mx(p), [WR + D * .085 - N * .014 + T * z, WR + D * .15 - N * .022 + T * z, WR + D * .225 - N * .004 + T * z], [.008, .008, .0015]) for z in (-.026, 0, .026)]), (-.80, .78, -.1), (.80, 1.1, .1), .0065, 700, rigid('handL', 'handR'))

# ---------- spalle ----------
clavw = lambda p: (lambda W: W)(np.where(np.arange(len(BONES))[None, :] == np.where(p[:, 0] > 0, B['uarmL'], B['uarmR'])[:, None], .7, 0) + np.where(np.arange(len(BONES))[None, :] == np.where(p[:, 0] > 0, B['clavL'], B['clavR'])[:, None], .3, 0))
SB = ((-.42, 1.22, -.16), (.42, 1.68, .16)); pad = lambda p, g=0: smax(ell(mx(p), (.215, 1.425, -.01), (.098 + g, .085 + g, .100 + g), rot('z', -35)), -ell(mx(p), (.19, 1.385, -.01), (.085, .075, .088), rot('z', -35)), .006)
P('shoulders_placche').add('A', lambda p: U(pad(p), pad(p + V(0, .045, 0), -.004)), *SB, .008, 1300, clavw).add('C', lambda p: I(pad(p, .006), np.abs((mx(p) - V(.215, 1.425, -.01)) @ norm((.6, -.8, 0)) - .03) - .008), *SB, .007, 420, clavw)
P('shoulders_spuntoni').add('A', pad, *SB, .008, 900, clavw).add('METAL', lambda p: U(*[cap(mx(p), (.225, 1.49, z), (.27 + abs(z) * .2, 1.60 - abs(z) * .8, z * 1.6), .022, .002) for z in (-.055, -.01, .035)], cap(mx(p), (.285, 1.45, -.01), (.37, 1.50, -.01), .020, .002)), *SB, .007, 620, clavw)
P('shoulders_sfere').add('A', lambda p: smax(sph(mx(p), (.225, 1.44, -.01), .092), -sph(mx(p), (.27, 1.46, -.01), .058), .008), *SB, .008, 800, clavw).add('GLOW', lambda p: sph(mx(p), (.255, 1.453, -.01), .058), *SB, .008, 360, clavw)
P('shoulders_pelliccia').add('A', lambda p: smin(ell(mx(p), (.17, 1.45, -.02), (.12, .058, .10), rot('z', -22)), tor(p, (0, 1.465, -.03), .10, .032, 1, (1.1, 1)), .03) + .010 * np.sin(p[..., 0] * 105 + 2 * np.sin(p[..., 1] * 60)) * np.sin(p[..., 2] * 105 + p[..., 1] * 60), *SB, .0085, 2000, lambda p: w_auto(p) * .5 + rigid('clavL', 'clavR')(p) * .5)
P('shoulders_spalline').add('A', lambda p: box(mx(p), (.185, 1.482, -.01), (.062, .010, .042), .008, rot('z', -20)), *SB, .007, 360, clavw).add('GOLD', lambda p: U(*[cap(mx(p), (.243 + .004 * np.cos(z * 60), 1.455, z), (.262, 1.395, z), .007, .006) for z in np.linspace(-.05, .03, 7)], tor(mx(p), (.186, 1.492, -.01), .032, .006, 1, (1.5, 1), rot('z', -20))), *SB, .006, 1000, clavw)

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
    q = mx(v); y = q[:, 1]; s = arm_s(q); W = w_auto(v); a = W[:, [6, 7, 8, 10, 11, 12]].sum(1)
    r = np.where(y > 1.47, 0, np.where(y > 1.12, 1, 2)); r = np.where(y < .93, 6, r); r = np.where(y < .53, 7, r); r = np.where(y < .125, 8, r)
    r = np.where(a > .5, 3, r); r = np.where((a > .5) & (s > .27), 4, r); return np.where((a > .5) & (s > .515), 5, r)
def build(pc):
    vs, ns, ts, zs, ws = [], [], [], [], []; b = 0
    for prt in pc.parts:
        try:
            if prt[0] == 'sdf': _, z, f, lo, hi, h, tr, w = prt; v, n, t = sculpt(f, lo, hi, h, tr)
            else: _, z, v, n, t, w = prt
        except Exception as e: print('!!', pc.name, prt[1], e); continue
        vs.append(v); ns.append(n); ts.append(t + b); zs.append(np.full(len(v), Z[z])); ws.append(w(v)); b += len(v)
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
        e = dict(n=n, i=len(g['t']) * 3, pos=put(np.round(g['v'] * 16000).astype('<i2')), nor=put(np.round(g['n'] * 127).astype('i1')), zone=put(g['z'].astype('u1')), ao=put(np.clip(A * 255, 0, 255).astype('u1')),
                 jo=put(o.astype('u1')), we=put(wi.astype('u1')), idx=put(g['t'].astype('<u2')))
        if name == 'body': e['reg'] = put(region(g['v']).astype('u1'))
        e.update(pc.meta); head['pieces'][name] = e; tot += len(g['t']); print(f"{name}: {n} v {len(g['t'])} t  [{time.time() - t0:.0f}s]", flush=True)
    out = 'chars' if not FILTER else 'chars_test'
    d = os.path.join(ROOT, 'assets') if not FILTER else os.environ.get('OUT', ROOT)
    open(os.path.join(d, out + '.bin'), 'wb').write(blob); json.dump(head, open(os.path.join(d, out + '.json'), 'w'), separators=(',', ':'))
    print('TOT', tot, 'tri', len(blob) // 1024, 'KB')
