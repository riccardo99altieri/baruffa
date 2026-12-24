"""Mini libreria per scolpire con le SDF (numpy) e trasformarle in mesh dentro Blender."""
import numpy as np, bpy, bmesh
from mathutils import Vector
from mathutils.bvhtree import BVHTree

V = lambda *a: np.array(a, dtype=np.float64)
def length(a): return np.sqrt((a * a).sum(-1))
def norm(v): v = np.asarray(v, float); return v / np.linalg.norm(v)
def ss(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def mx(p):  # simmetria: |x|
    q = p.copy(); q[..., 0] = np.abs(q[..., 0]); return q

def sph(p, c, r): return length(p - V(*c)) - r
def ell(p, c, r, R=None):
    q = p - V(*c)
    if R is not None: q = q @ R
    r = V(*r); k0 = length(q / r); k1 = length(q / (r * r)) + 1e-9
    return k0 * (k0 - 1) / k1
def cap(p, a, b, ra, rb=None):
    rb = ra if rb is None else rb
    a = V(*a); b = V(*b); ba = b - a
    h = np.clip(((p - a) @ ba) / (ba @ ba), 0, 1)
    return length(p - a - h[..., None] * ba) - (ra + (rb - ra) * h)
def path(p, pts, rs, k=.0):
    d = None
    for i in range(len(pts) - 1):
        e = cap(p, pts[i], pts[i + 1], rs[i], rs[i + 1])
        d = e if d is None else (smin(d, e, k) if k else np.minimum(d, e))
    return d
def box(p, c, h, r=.005, R=None):
    q = p - V(*c)
    if R is not None: q = q @ R
    q = np.abs(q) - (V(*h) - r)
    return length(np.maximum(q, 0)) + np.minimum(q.max(-1), 0) - r
def tor(p, c, R, r, axis=1, sq=(1, 1), rot=None):
    q = p - V(*c)
    if rot is not None: q = q @ rot
    o = [i for i in range(3) if i != axis]
    a = np.sqrt((q[..., o[0]] / sq[0]) ** 2 + (q[..., o[1]] / sq[1]) ** 2) - R
    return np.sqrt(a * a + q[..., axis] ** 2) - r
def cyl(p, a, b, r, rd=.004, r2=None):
    a = V(*a); b = V(*b); ba = b - a; L = np.linalg.norm(ba); u = ba / L
    q = p - a; t = q @ u; d = length(q - t[..., None] * u)
    R = r if r2 is None else r + (r2 - r) * np.clip(t / L, 0, 1)
    dx = d - R + rd; dy = np.abs(t - L / 2) - L / 2 + rd
    return np.minimum(np.maximum(dx, dy), 0) + np.sqrt(np.maximum(dx, 0) ** 2 + np.maximum(dy, 0) ** 2) - rd
def smin(a, b, k):
    h = np.clip(.5 + .5 * (b - a) / k, 0, 1); return b + (a - b) * h - k * h * (1 - h)
def smax(a, b, k): return -smin(-a, -b, k)
def U(*a):
    d = a[0]
    for e in a[1:]: d = np.minimum(d, e)
    return d
def I(*a):
    d = a[0]
    for e in a[1:]: d = np.maximum(d, e)
    return d
def rot(axis, deg):
    a = np.radians(deg); c, s = np.cos(a), np.sin(a)
    return {'x': np.array([[1, 0, 0], [0, c, -s], [0, s, c]]), 'y': np.array([[c, 0, s], [0, 1, 0], [-s, 0, c]]),
            'z': np.array([[c, -s, 0], [s, c, 0], [0, 0, 1]])}[axis]

def grad(f, p, e=1e-3):
    g = np.empty_like(p)
    for i in range(3):
        d = np.zeros(3); d[i] = e; g[..., i] = f(p + d) - f(p - d)
    return g / (2 * e)
def snap(f, p, lim, it=4):
    for _ in range(it):
        g = grad(f, p); d = f(p); s = d / np.maximum((g * g).sum(-1), .25)
        p = p - g * np.clip(s, -lim, lim)[..., None]
    return p

def surface(f, lo, hi, h):
    """surface nets: ritorna vertici e quad"""
    lo = np.array(lo, float); hi = np.array(hi, float)
    n = np.ceil((hi - lo) / h).astype(int) + 1
    ax = [lo[i] + np.arange(n[i]) * h for i in range(3)]
    P = np.stack(np.meshgrid(*ax, indexing='ij'), -1).reshape(-1, 3)
    F = np.concatenate([f(c) for c in np.array_split(P, max(1, len(P) // 250000))]).reshape(n)
    S = F < 0
    c = [S[a:n[0] - 1 + a, b:n[1] - 1 + b, d:n[2] - 1 + d] for a in (0, 1) for b in (0, 1) for d in (0, 1)]
    cnt = sum(x.astype(int) for x in c); act = (cnt > 0) & (cnt < 8)
    idx = -np.ones(act.shape, int); idx[act] = np.arange(act.sum())
    C = np.argwhere(act); verts = lo + (C + .5) * h
    quads = []
    for d in range(3):
        a, b = (d + 1) % 3, (d + 2) % 3
        s0 = np.take(S, range(n[d] - 1), d); s1 = np.take(S, range(1, n[d]), d)
        E = np.argwhere(s0 != s1); fl = s0[tuple(E.T)]
        ok = (E[:, a] > 0) & (E[:, b] > 0) & (E[:, a] < n[a] - 1) & (E[:, b] < n[b] - 1); E = E[ok]; fl = fl[ok]
        q = []
        for da, db in ((1, 1), (0, 1), (0, 0), (1, 0)):
            K = E.copy(); K[:, a] -= da; K[:, b] -= db; q.append(idx[tuple(K.T)])
        q = np.stack(q, 1); q[~fl] = q[~fl][:, ::-1]; quads.append(q)
    quads = np.concatenate(quads); quads = quads[(quads >= 0).all(1)]
    return snap(f, verts, h * .6), quads

def mesh_from(v, f):
    me = bpy.data.meshes.new('m'); me.from_pydata(v.tolist(), [], [list(map(int, x)) for x in f]); return me
def tri_arrays(me):
    me.calc_loop_triangles()
    v = np.empty(len(me.vertices) * 3); me.vertices.foreach_get('co', v)
    t = np.empty(len(me.loop_triangles) * 3, np.int32); me.loop_triangles.foreach_get('vertices', t)
    return v.reshape(-1, 3), t.reshape(-1, 3)

def sculpt(f, lo, hi, h, tris):
    """SDF -> mesh decimata a ~tris triangoli con normali lisce prese dal campo"""
    v, q = surface(f, lo, hi, h)
    if len(q) == 0: raise RuntimeError('SDF vuota')
    me = mesh_from(v, q); ob = bpy.data.objects.new('t', me); bpy.context.collection.objects.link(ob)
    r = tris / (2 * len(q))
    if r < 1:
        m = ob.modifiers.new('d', 'DECIMATE'); m.ratio = r
        dg = bpy.context.evaluated_depsgraph_get(); dg.update()
        me2 = bpy.data.meshes.new_from_object(ob.evaluated_get(dg)); vv, tt = tri_arrays(me2); bpy.data.meshes.remove(me2)
    else: vv, tt = tri_arrays(me)
    bpy.data.objects.remove(ob); bpy.data.meshes.remove(me)
    vv = snap(f, vv, h * .5, 2)
    n = grad(f, vv, h * .6); n /= np.maximum(length(n), 1e-6)[:, None]
    # togli i vertici inutilizzati
    used = np.unique(tt); mp = -np.ones(len(vv), int); mp[used] = np.arange(len(used))
    return vv[used], n[used], mp[tt]

_dirs = None
def ao(v, n, trees, rays=40, dist=.22, bias=.004):
    global _dirs
    if _dirs is None:
        i = np.arange(rays) + .5; ph = np.arccos(1 - 2 * i / rays); th = np.pi * (1 + 5 ** .5) * i
        _dirs = np.stack([np.cos(th) * np.sin(ph), np.sin(th) * np.sin(ph), np.cos(ph)], 1)
    out = np.empty(len(v))
    for k in range(len(v)):
        d = _dirs + n[k] * 1.02; d /= np.maximum(length(d), 1e-5)[:, None]
        o = Vector(v[k] + n[k] * bias); occ = 0.
        for e in d:
            e = Vector(e)
            best = min((t.ray_cast(o, e, dist)[3] or dist) for t in trees)
            occ += 1 - best / dist
        out[k] = 1 - occ / len(d)
    return out
def bvh(v, t): return BVHTree.FromPolygons([tuple(x) for x in v], [tuple(map(int, x)) for x in t])
