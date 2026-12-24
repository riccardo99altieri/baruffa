"""Texture tileabili procedurali (numpy) -> assets/tex/*.jpg. Quasi bianche: il colore lo da' il materiale."""
import numpy as np, bpy, os
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')); N = 512; os.makedirs(f'{ROOT}/assets/tex', exist_ok=True)
R = np.random.default_rng(12); Y, X = np.mgrid[0:N, 0:N] / N
def fbm(a=2.0, lo=1, hi=200, sx=1, sy=1, seed=0):
    r = np.random.default_rng(seed); f = np.fft.fftfreq(N) * N; k = np.sqrt((f[None] * sx) ** 2 + (f[:, None] * sy) ** 2); k[0, 0] = 1
    A = np.where((k >= lo) & (k <= hi), k ** (-a), 0) * np.exp(2j * np.pi * r.random((N, N))); g = np.fft.ifft2(A).real; return (g - g.mean()) / g.std()
def ss(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def voro(n, jit=.8, seed=0, sx=1):
    r = np.random.default_rng(seed); g = r.random((n, n, 2)) * jit + (1 - jit) / 2; d1 = np.full((N, N), 9.); d2 = d1.copy(); idd = np.zeros((N, N)); cx, cy = (X * n).astype(int), (Y * n).astype(int)
    for i in (-1, 0, 1):
        for j in (-1, 0, 1):
            u, v = (cx + i) % n, (cy + j) % n; px = cx + i + g[v, u, 0]; py = cy + j + g[v, u, 1]; d = np.hypot((X * n - px) * sx, Y * n - py); m = d < d1; d2 = np.where(m, d1, np.minimum(d2, d)); idd = np.where(m, (v * 131 + u * 17) % 97 / 97, idd); d1 = np.where(m, d, d1)
    return d1, d2 - d1, idd
def relief(h, k=1.): return np.clip(1 + k * ((np.roll(h, 1, 0) - np.roll(h, -1, 0)) + .6 * (np.roll(h, 1, 1) - np.roll(h, -1, 1))), .5, 1.5)
def save(name, v, tint=None):
    v = np.clip(v, 0, 1); rgb = np.stack([v] * 3, -1) if v.ndim == 2 else v
    if tint is not None: rgb = np.clip(rgb * tint, 0, 1)
    im = bpy.data.images.new(name, N, N, alpha=False); im.colorspace_settings.name = 'sRGB'; px = np.ones((N, N, 4), np.float32); px[..., :3] = rgb[::-1]; im.pixels.foreach_set(px.ravel()); im.filepath_raw = f'{ROOT}/assets/tex/{name}.jpg'; im.file_format = 'JPEG'; bpy.context.scene.render.image_settings.quality = 84; im.save(quality=84); print(name, round(float(v.mean()), 3))
def C(a, b, t): return np.array(a) * (1 - t[..., None]) + np.array(b) * t[..., None]
n = fbm(1.6, 2, 60, seed=1); f = fbm(.4, 40, 256, seed=2)
save('neve', C([.86, .91, .98], [1, 1, 1], ss(-1.5, 1.2, n)) * (relief(n * .5, .5)[..., None]) * (.985 + .015 * f)[..., None] )
v1, e1, i1 = voro(5, .9, 3); cr = 1 - ss(0, .035, e1); save('ghiaccio', C([.72, .84, .92], [.97, 1, 1], ss(-1, 1.6, fbm(1.7, 1, 40, seed=5)) * .7 + cr * .5))
d, e, i = voro(9, .55, 7); s = ss(.05, .22, e); save('ciottoli', (.42 + s * (.40 + .20 * i)) * relief(s * .6 + fbm(1.2, 8, 120, seed=8) * .02, .8) * (1 + .03 * fbm(.8, 10, 200, seed=9)))
def bricks(rows, cols, m, seed, jit=.18, soft=.02):
    r = np.random.default_rng(seed); y = Y * rows; ry = y.astype(int); x = X * cols + (ry % 2) * .5; cx = np.floor(x).astype(int) % cols; fx, fy = x % 1, y % 1
    ed = np.minimum(np.minimum(fx, 1 - fx) / cols, np.minimum(fy, 1 - fy) / rows) + .0012 * fbm(1.2, 4, 80, seed=seed + 1); return ss(m, m + soft, ed), r.random((rows, cols))[ry % rows, cx]
s, i = bricks(12, 5, .004, 11, soft=.010); save('mattoni', C([.86, .82, .78], [1, .92, .88], s) * ((.80 + .20 * i) * (1 + .04 * fbm(1, 8, 200, seed=12)) * relief(s * .35, .8) * np.where(s < .5, .92, 1))[..., None])
s, i = bricks(6, 3, .006, 15, soft=.016); save('pietra', (.50 + s * (.32 + .16 * i)) * relief(s * .5 + fbm(1.4, 4, 100, seed=16) * .035, .9) * (1 + .035 * fbm(.9, 6, 200, seed=17)))
a = fbm(1.8, 1, 24, seed=20); save('intonaco', (.90 + .05 * a * .7) * relief(fbm(1.1, 10, 140, seed=21) * .03, .8) * (1 - .10 * ss(1.1, 2.4, fbm(1.7, 2, 30, seed=22))))
P = 5; px = (X * P).astype(int); fx = X * P % 1; g = fbm(1.3, 1, 220, sx=.10, sy=2.2, seed=0).T if False else fbm(1.3, 2, 220, sx=1, sy=9, seed=24); j = R.random(P)[px]; gap = ss(0, .035, np.minimum(fx, 1 - fx)); gr = np.roll(g, 0, 0)
save('legno', (.36 + gap * .52) * (.84 + .22 * j) * (1 + .075 * gr) * relief(gap * .3, .6))
ry = (Y * 6).astype(int); fy = Y * 6 % 1; tx = (X * 8 + (ry % 2) * .5); ft = tx % 1; cur = np.sqrt(np.clip(1 - (2 * ft - 1) ** 2, 0, 1)); i = R.random((6, 8))[ry, np.floor(tx).astype(int) % 8]
save('tegole', (.45 + .45 * cur) * (.80 + .20 * i) * (.62 + .38 * ss(0, .22, fy)) * (1 + .03 * fbm(1, 8, 200, seed=30)) * 1.12)
jo = np.minimum(np.minimum(X * 2 % 1, 1 - X * 2 % 1), np.minimum(Y * 2 % 1, 1 - Y * 2 % 1)); save('cemento', (.86 + .055 * fbm(1.7, 1, 60, seed=33)) * (1 + .025 * fbm(.5, 40, 256, seed=34)) * (.72 + .28 * ss(.002, .010, jo)) * (1 - .22 * ss(1.4, 2.6, fbm(1.9, 2, 20, seed=35))))
w = .5 + .5 * np.sin(X * 2 * np.pi * 12); save('lamiera', (.66 + .28 * w) * (1 + .04 * fbm(1.4, 1, 60, sx=3, sy=.5, seed=37)) * (.80 + .20 * ss(.004, .012, np.minimum(Y, 1 - Y))))
s, i = bricks(4, 4, .006, 40, soft=.008); q = np.minimum(np.minimum(X * 4 % 1, 1 - X * 4 % 1), np.minimum(Y * 4 % 1, 1 - Y * 4 % 1)); ii = R.random((4, 4))[(Y * 4).astype(int), (X * 4).astype(int)]; save('piastrelle', (.60 + .40 * ss(.02, .05, q)) * (.86 + .14 * ii) * (1 + .03 * fbm(1.2, 4, 120, seed=41)))
