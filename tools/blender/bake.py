"""Costruisce una mappa e ne precalcola le luci: blender -b --python tools/blender/bake.py -- mappa.json [campioni] [lato]"""
import sys, os, json, time, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
for_args = sys.argv[sys.argv.index('--') + 1:]
from props import *
t0 = time.time(); M = json.load(open(for_args[0])); SPP = int(for_args[1]) if len(for_args) > 1 else 96; LM = int(for_args[2]) if len(for_args) > 2 else 2048
for o in list(bpy.data.objects): bpy.data.objects.remove(o)
NIGHT = M['env']['sky'] == 'notte'
hexc = lambda h: np.array([((int(h[i:i + 2], 16) / 255) ** 2.2) for i in (1, 3, 5)])
PAL = dict(DARK=(.03, .03, .035), METAL=(.40, .42, .45), TRUNK=(.13, .07, .04), LEAF=(.045, .15, .075), GLASS=(.10, .16, .20), CLOTH=(.80, .76, .66), WHITE=(.86, .90, .96), GOLD=(.75, .48, .10), WOOD=(.36, .20, .10), ROCK=(.26, .26, .29), LEAF2=(.1, .3, .1), A=(.5, .1, .1), B=(.8, .75, .6), C=(.7, .5, .1), GLOW=(1, .7, .35), LRED=(.8, .05, .05), LGREEN=(.05, .6, .15), LBLUE=(.08, .25, .9), LVIOLA=(.62, .36, 1), ICE=(.55, .74, .95))
if not NIGHT: PAL['ROCK'] = (.42, .38, .33); PAL['WHITE'] = (.8, .8, .78)
EM = dict(GLOW=(3.2, 1.9, .85), LRED=(1.6, .12, .08), LGREEN=(.1, 1.1, .25), LBLUE=(.15, .45, 1.8), LVIOLA=(1.3, .6, 2.2)) if NIGHT else dict(GLOW=(1.6, 1.15, .6))
# ---- architettura: facce visibili come poligoni piani
solids = [(np.array(b['a'], float), np.array(b['b'], float), None) for b in M['boxes'] if b['draw']] + [(np.array(r['a'], float), np.array(r['b'], float), r['dir']) for r in M['ramps']]
lo = np.array([s[0] for s in solids]); hi = np.array([s[1] for s in solids]); isr = np.array([s[2] is not None for s in solids])
def buried(pts):
    """True se tutti i punti stanno dentro un'altra scatola"""
    for p in pts:
        if not ((p > lo + 1e-4) & (p < hi - 1e-4)).all(1)[~isr].any(): return False
    return True
F = []  # (verts Nx3, normal, mat)
def face(vs, n, mat):
    vs = [V(*v) for v in vs]; n = V(*n); c = sum(vs) / len(vs)
    pts = [c + (v - c) * k + n * .012 for v in vs for k in (.97, .5)] + [c + n * .012]
    if c[1] < M['env'].get('sea', 0) - .3 and abs(n[1]) < .5 or n[1] < -.9 and c[1] < .1 or buried(pts): return
    if np.dot(np.cross(vs[1] - vs[0], vs[2] - vs[0]), n) < 0: vs = vs[::-1]
    F.append((np.array(vs), n, mat))
def boxf(a, b, mat):
    x0, y0, z0 = a; x1, y1, z1 = b
    face([(x0, y1, z0), (x1, y1, z0), (x1, y1, z1), (x0, y1, z1)], (0, 1, 0), mat); face([(x0, y0, z0), (x1, y0, z0), (x1, y0, z1), (x0, y0, z1)], (0, -1, 0), mat)
    face([(x0, y0, z0), (x1, y0, z0), (x1, y1, z0), (x0, y1, z0)], (0, 0, -1), mat); face([(x0, y0, z1), (x1, y0, z1), (x1, y1, z1), (x0, y1, z1)], (0, 0, 1), mat)
    face([(x0, y0, z0), (x0, y0, z1), (x0, y1, z1), (x0, y1, z0)], (-1, 0, 0), mat); face([(x1, y0, z0), (x1, y0, z1), (x1, y1, z1), (x1, y1, z0)], (1, 0, 0), mat)
for b in M['boxes']:
    if b['draw']: boxf(b['a'], b['b'], b['mat'])
for r in M['ramps']:
    a, b, d = r['a'], r['b'], r['dir']; ax = 0 if d[1] == 'x' else 2; up = d[0] == '+'; L = b[ax] - a[ax]; H = b[1] - a[1]
    if r['stairs']:
        n = max(2, round(H / .2))
        for i in range(n):
            A, B_ = list(a), list(b); k = i if up else n - 1 - i; A[ax] = a[ax] + L * k / n; B_[ax] = a[ax] + L * (k + 1) / n; B_[1] = a[1] + H * (i + 1) / n - H / n * .35; boxf(A, B_, r['mat'])
        continue
    ox = 2 if ax == 0 else 0; P = lambda u, y, w: tuple(u if i == ax else y if i == 1 else w for i in range(3)); l, h = (a[ax], b[ax]) if up else (b[ax], a[ax]); w0, w1 = a[ox], b[ox]
    nn = norm(P(-H if up else H, L, 0)); face([P(l, a[1], w0), P(l, a[1], w1), P(h, b[1], w1), P(h, b[1], w0)], nn, r['mat']); face([P(h, a[1], w0), P(h, a[1], w1), P(h, b[1], w1), P(h, b[1], w0)], P(1 if up else -1, 0, 0), r['mat'])
    for w, s in ((w0, -1), (w1, 1)): face([P(l, a[1], w), P(h, a[1], w), P(h, b[1], w)], P(0, 0, s), r['mat'])
    if a[1] > .2: face([P(l, a[1], w0), P(h, a[1], w0), P(h, a[1], w1), P(l, a[1], w1)], (0, -1, 0), r['mat'])
# ---- UV: mondo + lightmap impacchettata
recs = []
for vs, n, mat in F:
    if abs(n[1]) > .9: T, Bt = V(1, 0, 0), V(0, 0, 1)
    else: T = norm(np.cross((0, 1, 0), n)); Bt = np.cross(n, T); Bt = Bt * (1 if Bt[1] >= 0 else -1)
    q = np.stack([vs @ T, vs @ Bt], 1); m = q.min(0); recs.append((q, q - m, (q - m).max(0)))
def pack(d):
    sz = [(max(3, math.ceil(r[2][0] * d) + 2), max(3, math.ceil(r[2][1] * d) + 2)) for r in recs]; rt = [s[1] > s[0] for s in sz]; sz = [(s[1], s[0]) if f else s for s, f in zip(sz, rt)]
    o = sorted(range(len(sz)), key=lambda i: -sz[i][1]); x = y = h = 0; pos = [None] * len(sz)
    for i in o:
        w, hh = sz[i]
        if w > LM: return None
        if x + w > LM: x = 0; y += h; h = 0
        if y + hh > LM: return None
        pos[i] = (x, y); x += w; h = max(h, hh)
    return pos, rt, sz
a, b = 2., 60.
for _ in range(18):
    m = (a + b) / 2
    if pack(m): a = m
    else: b = m
dens = a; pos, rt, sz = pack(dens); print(f'{len(F)} facce, densita {dens:.1f} texel/m', flush=True)
mats = sorted({f[2] for f in F}); vP, vU, vL, tri = [], [], [], {m: [] for m in mats}; rects = []
for (vs, n, mat), (q, ql, s), p, r, z in zip(F, recs, pos, rt, sz):
    b0 = len(vP); S = M['mats'][mat]['s']
    for v, u, l in zip(vs, q, ql):
        lx, ly = (l[1], l[0]) if r else (l[0], l[1]); vP.append(v); vU.append(u / S); vL.append(((p[0] + 1 + lx * dens) / LM, (p[1] + 1 + ly * dens) / LM))
    tri[mat] += [(b0, b0 + i, b0 + i + 1) for i in range(1, len(vs) - 1)]; rects.append((*p, *z))
vP, vU, vL = np.array(vP), np.array(vU), np.array(vL); toB = lambda v: np.stack([v[:, 0], -v[:, 2], v[:, 1]], 1)
def material(name, col, em=None):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); o = nt.nodes.new('ShaderNodeOutputMaterial')
    if em is not None: e = nt.nodes.new('ShaderNodeEmission'); e.inputs[0].default_value = (*em, 1); nt.links.new(e.outputs[0], o.inputs[0])
    else: d = nt.nodes.new('ShaderNodeBsdfDiffuse'); d.inputs[0].default_value = (*col, 1); nt.links.new(d.outputs[0], o.inputs[0])
    return m
me = bpy.data.meshes.new('arch'); alltri = [t for m in mats for t in tri[m]]; me.from_pydata(toB(vP).tolist(), [], alltri); ob = bpy.data.objects.new('arch', me); bpy.context.collection.objects.link(ob)
img = bpy.data.images.new('lm', LM, LM, float_buffer=True, alpha=False); uv = me.uv_layers.new(name='LM'); vi = np.empty(len(me.loops), int); me.loops.foreach_get('vertex_index', vi); uv.data.foreach_set('uv', vL[vi].ravel())
for i, m in enumerate(mats):
    mt_ = material(m, np.array(M['mats'][m]['c']) ** 2.2 * .72); t = mt_.node_tree.nodes.new('ShaderNodeTexImage'); t.image = img; mt_.node_tree.nodes.active = t; me.materials.append(mt_)
me.polygons.foreach_set('material_index', np.repeat(np.arange(len(mats)), [len(tri[m]) for m in mats]))
# ---- oggetti di scena uniti in una mesh sola
pv, pn, pt, pc, pe = [], [], [], [], []; nb = 0; cache = {}
def refine(g_, L):
    v, n, t, z = g_.join(Z); v, n, t, z = list(v), list(n), [tuple(x) for x in t], list(z)
    for _ in range(4):
        mid = {}; out = []; ch = False
        def md(a, b):
            k = (min(a, b), max(a, b))
            if k not in mid: mid[k] = len(v); v.append((v[a] + v[b]) / 2); q = n[a] + n[b]; n.append(q / max(np.linalg.norm(q), 1e-6)); z.append(z[a])
            return mid[k]
        for a, b, c in t:
            e = [np.linalg.norm(v[a] - v[b]) > L, np.linalg.norm(v[b] - v[c]) > L, np.linalg.norm(v[c] - v[a]) > L]; k = sum(e)
            if k == 0: out.append((a, b, c)); continue
            ch = True
            if k == 3: x, y, w = md(a, b), md(b, c), md(c, a); out += [(a, x, w), (x, b, y), (w, y, c), (x, y, w)]
            else:
                while not e[0] or (k == 2 and e[2]): a, b, c = b, c, a; e = [e[1], e[2], e[0]]
                if k == 1: x = md(a, b); out += [(a, x, c), (x, b, c)]
                else: x, y = md(a, b), md(b, c); out += [(x, b, y), (a, x, y), (a, y, c)]
        t = out
        if not ch: break
    return np.array(v), np.array(n), np.array(t), np.array(z)
def addmesh(v, n, t, col, em):
    global nb; pv.append(v); pn.append(n); pt.append(t + nb); pc.append(col); pe.append(em); nb += len(v)
zn = list(Z)
for p in M['props']:
    g_ = K[p['t']]
    if p['t'] not in cache: cache[p['t']] = refine(g_, 99 if g_.meta.get('far') else .9)
    v, n, t, z = cache[p['t']]; pal = dict(PAL); pal.update({k: hexc(c) for k, c in g_.meta.get('pal', {}).items()}); cl = p['col'] or []; 
    for k, c in zip('ABC', cl):
        if c.startswith('#'): pal[k] = hexc(c)
    em = dict(EM)
    if 'asciutto' in cl: pal['WHITE'] = pal[{'lampione': 'DARK', 'bancarella': 'B'}.get(p['t'], 'ROCK')]
    if 'sole' in cl: pal['WHITE'] = pal['B']; pal['ROCK'] = pal['B']; em['GLOW'] = (.5, .32, .16)
    C_ = np.array([pal[k] for k in zn]); E_ = np.array([em.get(k, (0, 0, 0)) for k in zn]); a = math.radians(p['r']); c, s = math.cos(a), math.sin(a); R3 = np.array([[c, 0, s], [0, 1, 0], [-s, 0, c]])
    P_ = (v * p['s']) @ R3.T + V(*p['p'])
    if p['t'] in ('monte', 'collina'):   # le pendici non devono entrare nella mappa: base tonda, col raggio che si ferma prima del bordo
        c_ = np.array([p['p'][0], p['p'][2]], float); R0 = np.linalg.norm(np.maximum(np.abs(c_) - M['half'], 0)) - 2; o_ = P_[:, [0, 2]] - c_; d = np.linalg.norm(o_, axis=1); q = d > R0
        P_[np.ix_(q, [0, 2])] = c_ + o_[q] * (R0 / d[q])[:, None]; P_[q, 1] = np.minimum(P_[q, 1], -2)
    addmesh(P_, n @ R3.T, t, C_[z], E_[z])
for a, b in M['wires']:   # file di lucine
    a, b = V(*a), V(*b); L = np.linalg.norm(b - a); f = lambda t: a + (b - a) * t - V(0, .10 * L * 4 * t * (1 - t) * .55, 0); g_ = G(); k = int(L / .55); cs = ['GLOW', 'LRED', 'GLOW', 'LGREEN', 'GLOW', 'LBLUE']
    for i in range(k): g_.cyl('DARK', f(i / k), f((i + 1) / k), .012, n=4); g_.sph(cs[i % 6], f((i + .5) / k) - V(0, .06, 0), .055, (1, 1.3, 1), 6)
    v, n, t, z = g_.join(Z); addmesh(v, n, t, np.array([PAL[q] for q in zn])[z], np.array([EM.get(q, (0, 0, 0)) for q in zn])[z])
pv, pn, pt, pc, pe = [np.concatenate(x) for x in (pv, pn, pt, pc, pe)]; print('oggetti:', len(pv), 'vertici', len(pt), 'triangoli', flush=True)
mp = bpy.data.meshes.new('props'); mp.from_pydata(toB(pv).tolist(), [], pt.tolist()); mp.shade_smooth(); mp.normals_split_custom_set_from_vertices(toB(pn).tolist()); po = bpy.data.objects.new('props', mp); bpy.context.collection.objects.link(po)
ca = mp.color_attributes.new('Alb', 'FLOAT_COLOR', 'POINT'); q = np.ones((len(pv), 4)); q[:, :3] = pc; ca.data.foreach_set('color', q.ravel()); cb = mp.color_attributes.new('Bake', 'FLOAT_COLOR', 'POINT')
m = bpy.data.materials.new('p'); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); o = nt.nodes.new('ShaderNodeOutputMaterial'); d = nt.nodes.new('ShaderNodeBsdfDiffuse'); at = nt.nodes.new('ShaderNodeVertexColor'); at.layer_name = 'Alb'; nt.links.new(at.outputs[0], d.inputs[0]); nt.links.new(d.outputs[0], o.inputs[0]); mp.materials.append(m)
# ---- luci
sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = SPP; sc.cycles.max_bounces = 5; sc.cycles.diffuse_bounces = 4; sc.cycles.use_denoising = False; sc.cycles.sample_clamp_indirect = 3
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; bg = next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND'); bg.inputs[0].default_value = (*M['env']['amb'], 1); bg.inputs[1].default_value = 1
def light(kind, loc, col, e, r, dirv=None):
    l = bpy.data.lights.new('l', kind); l.color = col; l.energy = e; o = bpy.data.objects.new('l', l); bpy.context.collection.objects.link(o); o.location = loc
    if kind == 'SUN': l.angle = r; o.rotation_euler = Vector((dirv[0], -dirv[2], dirv[1])).to_track_quat('Z', 'Y').to_euler()
    else: l.shadow_soft_size = r
S = M['env']['sun']; light('SUN', (0, 0, 20), S['c'], S['w'], .02 if not NIGHT else .05, S['dir'])
for l in M['lights']: light('POINT', (l['p'][0], -l['p'][2], l['p'][1] - .25), l['c'], l['w'] * M['env'].get('bake', 1), l['r'])
# ---- bake
def sel(o): bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
bk = sc.render.bake; bk.use_pass_direct = True; bk.use_pass_indirect = True; bk.use_pass_color = False; bk.margin = 2; sc.render.bake.target = 'IMAGE_TEXTURES'
sel(ob); bpy.ops.object.bake(type='DIFFUSE', pass_filter={'DIRECT', 'INDIRECT'}); print('lightmap', int(time.time() - t0), 's', flush=True)
sel(po); mp.color_attributes.active_color = cb; mp.color_attributes.render_color_index = 1; sc.render.bake.target = 'VERTEX_COLORS'; sc.cycles.samples = SPP; bpy.ops.object.bake(type='DIFFUSE', pass_filter={'DIRECT', 'INDIRECT'}); print('oggetti', int(time.time() - t0), 's', flush=True)
L = np.empty(LM * LM * 4, np.float32); img.pixels.foreach_get(L); L = L.reshape(LM, LM, 4)[..., :3].astype(np.float64)
ker = np.array([.06, .24, .40, .24, .06])
for x, y, w_, h_ in rects:      # leggero filtro dentro ogni isola
    s = L[y:y + h_, x:x + w_]
    for ax in (0, 1):
        k = 2; pd = [(0, 0)] * 3; pd[ax] = (k, k); e = np.pad(s, pd, 'edge'); s = sum(ker[i] * np.take(e, range(i, i + s.shape[ax]), ax) for i in range(5))
    L[y:y + h_, x:x + w_] = s
rg = float(np.percentile(L.max(-1)[L.max(-1) > 0], 99.6)); enc = np.clip(L / rg, 0, 1); enc = np.where(enc <= .0031308, enc * 12.92, 1.055 * np.maximum(enc, 1e-9) ** (1 / 2.4) - .055)
out = bpy.data.images.new('out', LM, LM, alpha=False); out.colorspace_settings.name = 'Non-Color'; px = np.ones((LM, LM, 4), np.float32); px[..., :3] = enc; out.pixels.foreach_set(px.ravel()); out.filepath_raw = f"{ROOT}/assets/{M['id']}.webp"; out.file_format = 'WEBP'; out.save(quality=88)
bl = np.empty(len(pv) * 4, np.float32); mp.color_attributes['Bake'].data.foreach_get('color', bl); bl = bl.reshape(-1, 4)[:, :3].astype(np.float64)
# i vertici nascosti dentro altri pezzi risultano neri: prendono la luce dai vicini orientati allo stesso modo
from mathutils.kdtree import KDTree
lum = bl.max(1); thr = .4 * np.median(lum); ok = np.nonzero(lum > thr)[0]; kd = KDTree(len(ok)); [kd.insert(pv[i], int(i)) for i in ok]; kd.balance(); bad = np.nonzero(lum <= thr)[0]; fix = 0
for i in bad:
    r = [(j, d) for _, j, d in kd.find_n(pv[i], 28) if d < 1.6 and pn[j] @ pn[i] > .5][:8]
    if len(r) > 1: w_ = np.array([1 / (d + .08) for _, d in r]); bl[i] = np.maximum(bl[i], .55 * (bl[[j for j, _ in r]] * w_[:, None]).sum(0) / w_.sum()); fix += 1
print('vertici al buio', len(bad), 'corretti', fix, flush=True)
rad = pc * np.minimum(bl, rg) + pe * rg * .28; rr = float(np.percentile(rad.max(-1), 99.9)); col = np.sqrt(np.clip(rad / rr, 0, 1))
# blocchi spaziali: il gioco disegna solo quelli in vista
cen = pv[pt].mean(1); CH = 15.; near = np.abs(cen[:, [0, 2]]).max(1) < M['half'] + 2; key = np.where(near, (np.floor(cen[:, 0] / CH) + 50) * 100 + np.floor(cen[:, 2] / CH) + 50, 1e6 + (np.arctan2(cen[:, 0], cen[:, 2]) // (math.pi / 3))); od = np.argsort(key, kind='stable'); pt = pt[od]; key = key[od]; chunks = []
for k in np.unique(key):
    i = np.nonzero(key == k)[0]; q = pv[pt[i]].reshape(-1, 3); lo_, hi_ = q.min(0), q.max(0); chunks.append([int(i[0]) * 3, len(i) * 3, *[round(float(x), 2) for x in (lo_ + hi_) / 2], round(float(np.linalg.norm(hi_ - lo_) / 2), 2)])
PS = 32000 / np.abs(pv).max()
blob = bytearray()
def put(a):
    while len(blob) % 4: blob.append(0)
    o = len(blob); blob.extend(a.tobytes()); return o
groups = []; idx = []
for m in mats: groups.append([m, len(idx), len(tri[m]) * 3]); idx += [i for t in tri[m] for i in t]
H = dict(id=M['id'], range=rg, prange=rr, arch=dict(n=len(vP), i=len(idx), pos=put(vP.astype('<f4')), uv=put(vU.astype('<f4')), uv2=put(np.round(np.clip(vL, 0, 1) * 65535).astype('<u2')), idx=put(np.array(idx, '<u4')), groups=groups),
         props=dict(n=len(pv), i=len(pt) * 3, ps=float(PS), chunks=chunks, pos=put(np.round(pv * PS).astype('<i2')), col=put(np.round(np.concatenate([col, np.ones((len(col), 1))], 1) * 255).astype('u1')), idx=put(pt.astype('<u4'))))
open(f"{ROOT}/assets/{M['id']}.bin", 'wb').write(blob); json.dump(H, open(f"{ROOT}/assets/{M['id']}.json", 'w'), separators=(',', ':')); print('OK', M['id'], len(blob) // 1024, 'KB, range', round(rg, 2), round(rr, 2), int(time.time() - t0), 's')
if os.environ.get('SAVE'): bpy.ops.wm.save_as_mainfile(filepath=os.environ['SAVE'])
