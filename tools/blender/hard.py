"""Modellazione hard-surface (bmesh) + export binario condiviso da armi e oggetti di scena."""
import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from sdf import *
import math
from mathutils import Matrix
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
def rmat(r): return Matrix.Rotation(math.radians(r[1]), 4, 'Y') @ Matrix.Rotation(math.radians(r[0]), 4, 'X') @ Matrix.Rotation(math.radians(r[2]), 4, 'Z')
class G:
    """oggetto composto; coordinate di gioco: +Y su, +Z avanti"""
    minbev = 0; renorm = False  # renorm: ricalcola le normali prima di smussare (senza, prof() esce a spigolo vivo)
    def __init__(s, ang=38): s.p = []; s.ang = ang; s.M = Matrix.Identity(4)
    def _put(s, zone, bm, c=(0, 0, 0), r=(0, 0, 0), bev=0, seg=1, ang=None):
        if bev > s.minbev:
            if s.renorm: bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.normal_update()
            ed = [e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0) > math.radians(30)]
            bmesh.ops.bevel(bm, geom=ed, offset=bev, segments=seg, profile=.6, affect='EDGES', clamp_overlap=True)
        bm.transform(s.M @ Matrix.Translation(c) @ rmat(r)); bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        bmesh.ops.triangulate(bm, faces=bm.faces)
        if s.renorm:  # recalc a volte sceglie il verso sbagliato: decide il volume con segno
            o = sum((v.co for v in bm.verts), Vector()) / len(bm.verts)
            if sum((f.verts[0].co - o).dot((f.verts[1].co - o).cross(f.verts[2].co - o)) for f in bm.faces) < 0: bmesh.ops.reverse_faces(bm, faces=bm.faces)
        me = bpy.data.meshes.new('h'); bm.to_mesh(me); bm.free()
        me.shade_smooth(); me.set_sharp_from_angle(angle=math.radians(ang or s.ang)); v, _ = tri_arrays(me)
        t = [tuple(l.vertices) for l in me.loop_triangles]; lp = [tuple(l.loops) for l in me.loop_triangles]; cn = me.corner_normals; key = {}; V_, N_, T_ = [], [], []
        for a, b in zip(t, lp):
            tr = []
            for vi, li in zip(a, b):
                n = cn[li].vector; k = (vi, round(n.x, 2), round(n.y, 2), round(n.z, 2))
                if k not in key: key[k] = len(V_); V_.append(v[vi]); N_.append(tuple(n))
                tr.append(key[k])
            T_.append(tr)
        bpy.data.meshes.remove(me); s.p.append((zone, np.array(V_), np.array(N_), np.array(T_))); return s
    def box(s, z, c, size, bev=.004, r=(0, 0, 0), taper=None, seg=1):
        bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
        for v in bm.verts:
            k = 1 if not taper or v.co.y < 0 else taper; v.co = Vector((v.co.x * size[0] * k, v.co.y * size[1], v.co.z * size[2] * k))
        return s._put(z, bm, c, r, bev, seg)
    def prof(s, z, pts, w, bev=.004, x=0, seg=1, r=(0, 0, 0), c=(0, 0, 0)):
        """pts = [(z, y)] profilo laterale, estruso in X per w"""
        bm = bmesh.new(); a = [bm.verts.new((x - w / 2, y, zz)) for zz, y in pts]; b = [bm.verts.new((x + w / 2, y, zz)) for zz, y in pts]; n = len(pts)
        bm.faces.new(a); bm.faces.new(b[::-1])
        for i in range(n): bm.faces.new((a[i], b[i], b[(i + 1) % n], a[(i + 1) % n]))
        return s._put(z, bm, c, r, bev, seg)
    def cyl(s, z, a, b, r, r2=None, n=14, bev=0, caps=True):
        a, b = Vector(a), Vector(b); d = b - a; bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=caps, segments=n, radius1=r, radius2=r if r2 is None else r2, depth=d.length)
        bm.transform(Matrix.Translation((a + b) / 2) @ d.to_track_quat('Z', 'Y').to_matrix().to_4x4()); return s._put(z, bm, bev=bev)
    def tube(s, z, a, b, r, ri, n=14, depth=.02):
        """canna: cilindro con foro scuro"""
        s.cyl(z, a, b, r, n=n, bev=min(.002, r * .15)); d = (Vector(b) - Vector(a)).normalized(); return s.cyl('DARK', Vector(b) - d * depth, Vector(b) + d * .0012, ri, n=n)
    def sph(s, z, c, r, sc=(1, 1, 1), n=12, rot=(0, 0, 0)):
        bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=n, v_segments=max(6, n * 2 // 3), radius=r); bm.transform(Matrix.Diagonal((*sc, 1))); return s._put(z, bm, c, rot, ang=80)
    def tor(s, z, c, R, r, axis='z', n=18, m=8, arc=360, rot=(0, 0, 0)):
        bm = bmesh.new(); k = n if arc == 360 else n + 1; g = []
        for i in range(k):
            a = math.radians(arc) * i / n; row = []
            for j in range(m):
                b = 2 * math.pi * j / m; q = R + r * math.cos(b); p = (q * math.cos(a), q * math.sin(a), r * math.sin(b))
                row.append(bm.verts.new(p if axis == 'z' else (p[2], p[1], p[0]) if axis == 'x' else (p[0], p[2], p[1])))
            g.append(row)
        for i in range(n):
            for j in range(m): bm.faces.new((g[i][j], g[(i + 1) % k][j], g[(i + 1) % k][(j + 1) % m], g[i][(j + 1) % m]))
        if arc != 360: bm.faces.new(g[0]); bm.faces.new(g[-1][::-1])
        return s._put(z, bm, c, rot, ang=80)
    def sweep(s, z, pts, rs, n=8):
        for i in range(len(pts) - 1): s.cyl(z, pts[i], pts[i + 1], rs[i], rs[i + 1], n=n); s.sph(z, pts[i + 1], rs[i + 1], n=n)
        return s
    def sdf(s, z, f, lo, hi, h, tris): v, n, t = sculpt(f, lo, hi, h, tris); s.p.append((z, v, n, t)); return s
    def join(s, Z):
        b = 0; v, n, t, z = [], [], [], []
        for zn, a, c, d in s.p: v.append(a); n.append(c); t.append(d + b); z.append(np.full(len(a), Z[zn])); b += len(a)
        return np.concatenate(v), np.concatenate(n), np.concatenate(t), np.concatenate(z)
def export(name, items, Z, scale, meta={}, dist=.10, rays=40, extra=None, aofn=None, outline=None):
    """outline = zone senza contorno; se dato salva 'sn', le normali mediate sulle posizioni coincidenti (guscio nero dei contorni)"""
    head = {'zones': list(Z), 'scale': scale, 'pieces': {}, **meta}; blob = bytearray(); tot = 0
    def put(a):
        while len(blob) % 4: blob.append(0)
        o = len(blob); blob.extend(a.tobytes()); return o
    for k, g in items.items():
        v, n, t, z = g.join(Z); A = ao(v, n, [bvh(v, t)], rays, dist, bias=dist * .02); m = np.abs(v).max() * scale; assert m < 32767, (k, m); assert len(v) < 65535
        ex = {}
        if outline is not None:
            _, iv = np.unique(np.round(v * 2e4).astype(int), axis=0, return_inverse=True); iv = iv.ravel(); q = np.zeros((iv.max() + 1, 3)); fn = np.cross(v[t[:, 1]] - v[t[:, 0]], v[t[:, 2]] - v[t[:, 0]]); fn /= np.maximum(np.linalg.norm(fn, axis=1, keepdims=True), 1e-12)
            for j in range(3):
                e1, e2 = v[t[:, (j + 1) % 3]] - v[t[:, j]], v[t[:, (j + 2) % 3]] - v[t[:, j]]; c = (e1 * e2).sum(1) / np.maximum(np.linalg.norm(e1, axis=1) * np.linalg.norm(e2, axis=1), 1e-12); np.add.at(q, iv[t[:, j]], fn * np.arccos(np.clip(c, -1, 1))[:, None])
            sn = (q / np.maximum(np.linalg.norm(q, axis=1, keepdims=True), 1e-9))[iv]; sn[np.isin(z, [Z[o] for o in outline])] = 0; ex['sn'] = put(np.round(sn * 127).astype('i1'))
        head['pieces'][k] = dict(**ex, n=len(v), i=len(t) * 3, pos=put(np.round(v * scale).astype('<i2')), nor=put(np.round(n * 127).astype('i1')), zone=put(z.astype('u1')), ao=put(np.clip(A * 255, 0, 255).astype('u1')), idx=put(t.astype('<u2')), **(getattr(g, 'meta', {})))
        tot += len(t); print(k, len(v), 'v', len(t), 't', flush=True)
    open(f'{ROOT}/assets/{name}.bin', 'wb').write(blob); json.dump(head, open(f'{ROOT}/assets/{name}.json', 'w'), separators=(',', ':')); print('TOT', tot, 'tri', len(blob) // 1024, 'KB')
