"""Provino: blender -b --python tools/blender/preview.py -- out.png "pezzo,pezzo,..;..." [zoom testa]"""
import bpy, json, sys, os, numpy as np
R = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')); a = sys.argv[sys.argv.index('--') + 1:]
out, sets = a[0], [s.split(',') for s in a[1].split(';')]; zoom = a[2] if len(a) > 2 else ''
src = 'weapons' if zoom == 'w' else 'chars'
D_ = os.environ.get('SRC', f'{R}/assets/{src}'); H = json.load(open(D_ + '.json')); Bn = open(D_ + '.bin', 'rb').read()
for o in list(bpy.data.objects): bpy.data.objects.remove(o)
PAL = dict(A=(.55, .06, .06), B=(.75, .68, .55), C=(.9, .5, .05), GLOW=(.1, .9, .9), DARK=(.03, .03, .04), METAL=(.4, .42, .46), SKIN=(.72, .42, .28), HAIR=(.16, .07, .03), EYE=(.9, .9, .9), IRIS=(.1, .3, .5), PUPIL=(.01, .01, .01), LIP=(.45, .16, .13), BROW=(.12, .05, .02), WHITE=(.9, .9, .88), GOLD=(.85, .55, .12), SKIN2=(.85, .7, .6), D=(.2, .03, .05), GEM=(.55, .45, 1), ORN=(.9, .6, .1))
C = np.array([PAL[z] for z in H['zones']])
def arr(o, n, t): return np.frombuffer(Bn, t, n, o)
def piece(name, dx, dy, face=0):
    e = H['pieces'][name]; n = e['n']; v = arr(e['pos'], n * 3, '<i2').reshape(-1, 3) / H.get('scale', 16000); t = arr(e['idx'], e['i'], '<u2').reshape(-1, 3); z = arr(e['zone'], n, 'u1'); ao = arr(e['ao'], n, 'u1') / 255
    nr = arr(e['nor'], n * 3, 'i1').reshape(-1, 3) / 127.
    if name == 'body' and cov:
        r = arr(e['reg'], n, 'u1'); t = t[~np.isin(r[t], cov).all(1)]
    P = np.stack([v[:, 0], -v[:, 2], v[:, 1]], 1); c, s = np.cos(face), np.sin(face)
    me = bpy.data.meshes.new(name); me.from_pydata(P.tolist(), [], t.tolist()); me.shade_smooth()
    me.normals_split_custom_set_from_vertices(np.stack([nr[:, 0], -nr[:, 2], nr[:, 1]], 1).tolist())
    ca = me.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT'); col = np.ones((n, 4)); col[:, :3] = C[z] * (.25 + .75 * ao[:, None]); ca.data.foreach_set('color', col.ravel()); me.color_attributes.active_color = ca
    ob = bpy.data.objects.new(name, me); fx = e.get('fx', [0, 0, 0]); ob.location = (dx + fx[0] * np.cos(face) + fx[2] * np.sin(face), 0, dy + fx[1]); ob.rotation_euler = (0, 0, face); bpy.context.collection.objects.link(ob)
W = 1.25 if not zoom else (.46 if zoom == 'h' else 1.1); cols = min(len(sets), 6); rows = -(-len(sets) // cols)
HH = 2.15 if not zoom else (.56 if zoom == 'h' else .62)
for i, s in enumerate(sets):
    f = {'h': -.35, 'w': 1.57}.get(zoom, -.45)
    if s[0] == 'back': f, s = 2.7, s[1:]
    cov = {c for p in s for c in H['pieces'][p].get('covers', [])}; cov = list(cov)
    for p in s: piece(p, (i % cols) * W, -(i // cols) * HH, f)
sc = bpy.context.scene; cam = bpy.data.objects.new('c', bpy.data.cameras.new('c')); sc.collection.objects.link(cam); sc.camera = cam
cy = {'': .95, 'h': 1.70, 'w': .02}[zoom]
cam.data.type = 'ORTHO'; cam.location = ((cols - 1) * W / 2, -10, cy - (rows - 1) * HH / 2 + .35); cam.rotation_euler = (np.radians(88), 0, 0); cam.data.ortho_scale = max(cols * W, rows * HH)
sc.render.resolution_x = int(1600 * min(1, cols * W / (rows * HH))) ; sc.render.resolution_y = int(sc.render.resolution_x * rows * HH / (cols * W))
sc.render.engine = 'BLENDER_WORKBENCH'; s = sc.display.shading; s.light = 'STUDIO'; s.color_type = 'VERTEX'; s.show_cavity = True; s.show_shadows = True; sc.display.render_aa = '8'
sc.world = bpy.data.worlds.new('w'); s.background_type = 'VIEWPORT'; s.background_color = (.32, .36, .40); sc.view_settings.view_transform = 'Standard'
sc.render.filepath = out; bpy.ops.render.render(write_still=True)
