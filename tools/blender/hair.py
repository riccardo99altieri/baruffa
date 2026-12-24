"""Capelli a ciocche: ogni ciocca nasce sulla cute, segue un campo di pettinatura, urta testa e spalle e diventa una striscia bombata.
Tutto in spazio testa. Ciocche poche e grosse, da pupazzetto."""
from sdf import *

def install(g):
    P, _head, trunk, neck, H, HS, HC = (g[k] for k in ('Piece', '_head', 'trunk', 'neck', 'H', 'HS', 'HC'))
    HZ_ = g['HZ']; rigid, chain, rot_ = g['rigid'], g['chain'], rot
    SC = V(0, 1.690, -.016); nz = lambda v: v / np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-9)
    # attaccatura: altezza minima dei capelli in base all'angolo (0 = fronte, 180 = nuca)
    AZ = [0, 28, 48, 62, 74, 86, 96, 108, 135, 180]; HY = [1.742, 1.742, 1.732, 1.700, 1.668, 1.664, 1.690, 1.660, 1.616, 1.604]
    az = lambda p: np.degrees(np.arctan2(np.abs(p[..., 0]), p[..., 2] - SC[2] + 1e-9))
    line = lambda p: np.interp(az(p), AZ, HY)
    def cap_(o=.010, up=0): return lambda p: smax(_head(p) - o, (line(p) + up - p[..., 1]) * .75, .006)
    def scalp(d, base=_head):
        t = np.full(len(d), .24)
        for _ in range(60): t -= base(SC + d * t[:, None]) * .8
        return SC + d * t[:, None]
    def roots(n, keep=None, seed=1, up=.004, base=_head):
        r = np.random.default_rng(seed); i = np.arange(n) + .5; y = 1 - 1.55 * i / n; th = np.pi * (1 + 5 ** .5) * i
        d = nz(np.stack([np.sin(th) * np.sqrt(np.maximum(1 - y * y, 0)), y, np.cos(th) * np.sqrt(np.maximum(1 - y * y, 0))], 1) + r.normal(0, .03, (n, 3)))
        p = scalp(d, base); k = p[:, 1] > line(p) + up
        if keep is not None: k &= keep(p)
        return p[k]
    torso = lambda p: box(p, (0, 1.1875, 0), (.215, .300, .125), .10)
    body = lambda p, o=.014: torso(HC + (p - HC) * HS) / HS - o
    FACE = lambda p: ell(mx(p), (0, 1.640, .090), (.072, .104, .062))
    def coll(face=True, base=_head): return (lambda p: U(base(p), body(p), FACE(p) + .004)) if face else (lambda p: U(base(p), body(p)))
    def march(p, field, L, off=(.004, .012), hug=0., face=True, stiff=.35, stop=None, n=44, S=8, d0=None, base=_head):
        """fa crescere le ciocche; stop(p) vero = la ciocca finisce li'"""
        p = p.copy(); N = len(p); L = np.broadcast_to(np.asarray(L, float), (N,)); f = coll(face, base); fh = coll(False, base); G = grad(base, p); d = nz(G) if d0 is None else nz(np.broadcast_to(d0, p.shape).astype(float)); ds = (L / n)[:, None]
        R = p.copy(); out = [p.copy()]; end = np.full(N, n)
        for k in range(1, n + 1):
            t = k / n; d = nz(d * (1 - stiff) + nz(field(p, t, R)) * stiff); q = p + d * ds
            o = off[0] + (off[1] - off[0]) * min(1, t * 2.5); ff = fh if t < .12 else f; s = ff(q); n_ = nz(grad(ff, q)); push = np.maximum(o - s, 0)
            q = q + n_ * np.minimum(push, .012)[:, None] - n_ * (np.clip(s - o, 0, .01) * hug)[:, None]; d = nz(d * .5 + (q - p) / np.maximum(ds, 1e-6) * .5); p = q if hug < .5 else q; out.append(p.copy())
            if stop is not None: end = np.where((end == n) & stop(p), k, end)
        X = np.stack(out, 1); W = np.empty((N, S + 1, 3))
        for i in range(N):
            c = X[i, :max(end[i], 2) + 1]; a = np.linspace(0, len(c) - 1, S + 1); j = np.minimum(a.astype(int), len(c) - 2); W[i] = c[j] + (c[j + 1] - c[j]) * (a - j)[:, None]
        return W
    def locks(X, w, th=.55, prof=None, nref=None, seed=3, rnd=False, soft=.35, sides=5):
        """X[N,S+1,3] -> mesh. w larghezza (scalare o per ciocca), prof(v) profilo della larghezza"""
        r = np.random.default_rng(seed); N, S = X.shape[:2]; w = np.broadcast_to(np.asarray(w, float), (N,)) * r.uniform(.82, 1.18, N); v = np.linspace(0, 1, S)
        prof = prof or (lambda v: np.minimum(1, .65 + v * 2.2) * np.sqrt(np.maximum(1 - v ** 3.4, 0)) + .03); pw = prof(v)
        T = np.gradient(X, axis=1); T = nz(T); f = coll(False); nr = nz(grad(f, X.reshape(-1, 3))).reshape(X.shape) if nref is None else np.broadcast_to(nref, X.shape); side = nz(np.cross(T, nr)); nn = nz(np.cross(side, T))
        if rnd: a = np.arange(sides) / sides * 2 * np.pi; cx, cy = np.cos(a), np.sin(a)
        else: cx, cy = V(-1, -.5, .5, 1, 0), V(0, .95, .95, 0, -.5)
        M = len(cx); vs = []; ns = []; ts = []
        for i in range(N):
            b = i * S * M
            for s in range(S):
                hw = w[i] * pw[s]; tk = hw if rnd else hw * th
                for m in range(M):
                    vs.append(X[i, s] + side[i, s] * cx[m] * hw + nn[i, s] * cy[m] * tk); ln = nz(side[i, s] * cx[m] * (1 if rnd else .55) + nn[i, s] * cy[m]); ns.append(nz(ln * (1 - soft) + nr[i, s] * soft) if cy[m] >= 0 or rnd else ln)
            for s in range(S - 1):
                for m in range(M):
                    a0 = b + s * M + m; a1 = b + s * M + (m + 1) % M; ts += [(a0, a1, a1 + M), (a0, a1 + M, a0 + M)]
            e = b + (S - 1) * M; ts += [(e, e + m, e + m + 1) for m in range(1, M - 1)]
        vs = np.array(vs); ts = np.array(ts); ns = np.array(ns)
        fn = np.cross(vs[ts[:, 1]] - vs[ts[:, 0]], vs[ts[:, 2]] - vs[ts[:, 0]]); c = X.reshape(-1, 3)[ts[:, 0] // M]   # verso delle facce: fuori dall'asse della ciocca
        flip = ((vs[ts].mean(1) - c) * fn).sum(1) < 0; ts[flip] = ts[flip][:, ::-1]
        return (vs - HC) * HS + HC, ns, ts
    def put(pc, X, w, W=None, zone='HAIR', **k): v, n, t = locks(X, w, **k); return pc.raw(zone, v, n, t, W or rigid('head'))
    hang = chain(['head', 'hairb'], 1, [1.52], .10); down = V(0, -1, 0)
    tang = lambda p, d: d - (d * (n_ := nz(grad(_head, p)))).sum(-1, keepdims=True) * n_
    new = lambda name, tris=800, o=.010, up=0: P('hair_' + name).head('HAIR', cap_(o, up), tris, h=.0055)
    top = lambda p: ss(1.735, 1.765, p[:, 1]); z0 = lambda a: 0 * a[:, 0]; whorl = V(.02, 1.79, -.07)
    on = lambda base: lambda p, d: d - (d * (n_ := nz(grad(base, p)))).sum(-1, keepdims=True) * n_
    def based(name, base, tris, o=.006): return P('hair_' + name).head('HAIR', lambda p: smax(base(p) - o, (line(p) - p[..., 1]) * .75, .006), tris, h=.0055)

    new('rasati', 700, .0045)
    # corti: tutto in avanti, frangia a ciocche
    b = lambda p: smin(_head(p), ell(p, (0, 1.782, -.005), (.092, .030, .094)), .02); c = based('corti', b, 800, .010); X = roots(74, base=b); T_ = on(b)
    put(c, march(X, lambda p, t, R: T_(p, p - whorl) * 6 + V(.12, 0, .35) * top(R)[:, None], .050 + .022 * top(X), (.007, .011), hug=.9, face=False, S=5, base=b), .023, th=.5)
    # ciuffo: banana davanti, lati corti
    b = lambda p: smin(_head(p), ell(p, (.012, 1.800, .045), (.092, .048, .070), rot_('z', -8)), .030); c = based('ciuffo', b, 900); X = roots(100, base=b); t_ = X[:, 1] > 1.762; T_ = on(b)
    put(c, march(X[~t_], lambda p, t, R: T_(p, V(0, -.55, -.8) + 0 * p), .038, (.004, .006), hug=.9, face=False, S=4, base=b), .020, th=.4)
    put(c, march(X[t_], lambda p, t, R: T_(p, V(.35, .5 * (1 - t), -1) + 0 * p), .085, (.008, .014), hug=.85, face=False, S=6, base=b), .023, th=.6)
    # sfumatura: lati rasati, sopra all'indietro
    b = lambda p: smin(_head(p), ell(p, (0, 1.792, .012), (.088, .034, .096)), .018); c = P('hair_sfumatura').head('HAIR', cap_(.0045), 700, h=.0055).head('HAIR', lambda p: smax(b(p) - .007, 1.768 - p[..., 1], .006), 500, h=.0055); X = roots(96, lambda p: p[:, 1] > 1.772, base=b); T_ = on(b)
    put(c, march(X, lambda p, t, R: T_(p, V(.10, 0, -1) + 0 * p), .085, (.007, .012), hug=.9, face=False, S=6, base=b), .023, th=.6)
    # cresta
    A9 = np.linspace(-.62, 2.05, 9); C9 = V(0, 1.690, -.012)
    def fin(p):
        q = p * V(1.55, 1, 1); d = None
        for k, a in enumerate(A9):
            u = V(0, np.cos(a), -np.sin(a)); w_ = V(0, np.cos(a + .30), -np.sin(a + .30)); e = path(q, [C9 + u * .085, C9 + u * .150, C9 + w_ * (.205 + .008 * (k % 2) - .012 * abs(k - 3))], [.036, .034, .007], .02); d = e if d is None else smin(d, e, .006)
        return d
    new('mohawk', 700, .0045).head('HAIR', fin, 1500, h=.0055)
    # punte
    c = new('spettinati', 700, .014); X = roots(66); r = np.random.default_rng(8); jit = r.normal(0, .14, X.shape); T_ = on(_head)
    put(c, march(X, lambda p, t, R: T_(R, R - whorl) * 8 * V(1, .8, 1) + nz(R - SC) * (.55 + .55 * top(R))[:, None] + V(0, -.25 * t, .15) + jit, .058 + .026 * top(X), (.004, .010), stiff=.30, face=False, S=5), .030, th=.6, prof=lambda v: np.minimum(1, .8 + v) * (1 - v) ** .8 + .02)

    # ---- lunghi: riga, caduta, taglio in basso
    tall = lambda p: cyl(p, (0, 1.20, HZ_), (0, 1.790, HZ_), .102, .030)          # il cilindro della testa, prolungato: i capelli cadono dritti
    rest_ = lambda p: (p[:, 1] < 1.508) & (np.abs(p[:, 0]) > .080) & (np.abs(p[:, 2]) < .095)      # poggiano sulle spalle
    def part(x0):
        def f(p, t, R):
            sg = np.sign(R[:, 0] - x0); open_ = (p[:, 2] > .015) & (np.abs(p[:, 0]) < .090); up = p[:, 1] > 1.768
            return np.stack([sg * np.where(open_, 2.6, np.where(up, 1.3, .0)), np.where(open_, -.30, np.where(up, -.4, -2.6)), np.where(up & ~open_, -.45, 0.)], 1)
        return f
    def longer(c, x0, y0, n=62, w=.027, off=(.005, .015), fringe=False, wave=0, seed=1, S=11, W=None, back=.0, front=.03):
        X = roots(n, (lambda p: ~((p[:, 2] > .035) & (np.abs(p[:, 0]) < .062))) if fringe else None, seed); r = np.random.default_rng(seed + 9); cut = y0 + r.uniform(-.018, .012, len(X)) + front * ss(.0, .06, X[:, 2]) - back * ss(-.02, -.09, X[:, 2])
        Y = march(X, part(x0), .30 + (1.70 - y0), off, hug=.85, stiff=.45, face=False, base=tall, stop=lambda p: (p[:, 1] < cut) | rest_(p), S=S, n=64)
        if wave:
            v = np.linspace(0, 1, S + 1)[None, :, None]; T = nz(np.gradient(Y, axis=1)); nr = nz(grad(coll(False), Y.reshape(-1, 3))).reshape(Y.shape); sd = np.cross(T, nr); ph = (np.arctan2(X[:, 0], X[:, 2]) * 2.2 + r.uniform(-.5, .5, len(X)))[:, None, None]
            Lk = np.linalg.norm(np.diff(Y, axis=1), axis=2).sum(1)[:, None, None]; s = np.sin(v * Lk * 62 + ph); Y = Y + (sd * s * .85 + nr * (np.cos(v * Lk * 62 + ph) * .5 + .7)) * wave * np.minimum(1, v * 2.4)
        put(c, Y, w, W or hang, seed=seed)
        if fringe:
            X = roots(170, lambda p: (p[:, 2] > .028) & (np.abs(p[:, 0]) < .066) & (p[:, 1] > 1.753), seed + 3)
            put(c, march(X, lambda p, t, R: tang(p, V(0, -.7, 1) + np.stack([R[:, 0] * 4, 0 * R[:, 0], 0 * R[:, 0]], 1)) + V(0, -.5, 0), .16, (.006, .011), hug=.9, face=False, stop=lambda p: (p[:, 1] < 1.708 + .012 * (np.abs(p[:, 0]) < .02) * 0 - .25 * np.maximum(np.abs(p[:, 0]) - .035, 0)) & (p[:, 2] > .03), S=6, n=50), .0185, seed=seed + 4)
        return c
    longer(new('caschetto'), .0, 1.572, 62, .027, (.006, .020), fringe=True, front=-.012, S=8)
    longer(new('lunghi'), .0, 1.385, 66, back=.03)
    longer(new('onde'), .026, 1.40, 62, .027, (.006, .021), wave=.0110, seed=2, S=17, back=.03)
    longer(new('frangia'), .0, 1.40, 60, fringe=True, seed=4, back=.03)

    # ---- raccolti
    def gather(c, tie, n=66, w=.021, keep=None, side=0, seed=1):
        X = roots(n, keep, seed); Y = march(X, lambda p, t, R: tang(p, tie - p) * 12 + (tie - p) * 3 + side * ((p[:, 2] > .02) & (np.abs(p[:, 0]) < .088))[:, None] * V(6, 1.2, 0), np.linalg.norm(tie - X, axis=1) * 1.35 + .01, (.004, .008), hug=.5, face=False, stop=lambda p: np.linalg.norm(p - tie, axis=1) < .016, S=7, n=50)
        return put(c, Y, w, seed=seed, prof=lambda v: np.minimum(1, .6 + v * 2) * (1 - .55 * v ** 2))
    def wisps(c, y1=1.605):
        X = []
        for q in (1, -1):
            for a0, dr in ((50, .004), (60, .008)): v = np.linspace(0, 1, 8); a = np.radians(a0 + 7 * np.sin(v * 2.6)); X.append(np.stack([q * (.102 + dr) * np.sin(a), 1.755 + (y1 - 1.755) * v + .02 * (a0 > 55) * v, HZ_ + (.102 + dr) * np.cos(a)], 1))
        put(c, np.array(X), .0125, seed=11, th=.45)
    r = np.random.default_rng(6)
    tie = V(0, 1.768, -.122); c = new('coda'); gather(c, tie); wisps(c); n = 18; a = np.arange(n) * 2.4; rr = np.sqrt((np.arange(n) + .5) / n); o = np.stack([np.cos(a) * rr * .012, np.sin(a) * rr * .012, 0 * a], 1)
    Y = march(tie + V(0, 0, -.012) + o, lambda p, t, R: V(0, .9 - 4.5 * t, -1.5 + 2.6 * t) + (R - tie) * V(26, 14, 0) * (1 - t), .30 + r.uniform(-.04, .02, n), (.006, .02), stiff=.22, face=False, d0=V(0, .35, -1), S=12, n=50)
    put(c, Y, .025, rigid('hairb'), seed=7); c.head('C', lambda p: tor(p, tie + V(0, .001, -.010), .022, .0085, 2), 200, h=.004)
    tie = V(0, 1.795, -.082); c = new('chignon'); gather(c, tie, 66); wisps(c); bc = V(0, 1.822, -.100); ax = nz(V(0, .72, -.62)); e1 = V(1, 0, 0); e2 = np.cross(ax, e1); n = 13; v = np.linspace(0, 1, 10); Y = []
    for i in range(n):
        ph = i / n * 2 * np.pi; la = -1.15 + 2.45 * v; an = ph + v * 2.7; rad = .044 + .004 * np.sin(i * 2.3); Y.append(bc + (np.cos(la) * np.cos(an))[:, None] * e1 * rad * 1.12 + (np.cos(la) * np.sin(an))[:, None] * e2 * rad * 1.12 + np.sin(la)[:, None] * ax * rad * .85)
    Y = np.array(Y); v_, n_, t_2 = locks(Y, .021, th=.55, nref=nz(Y - bc), seed=8); c.head('HAIR', lambda p: sph(p, bc, .042), 260).raw('HAIR', v_, n_, t_2, rigid('head'))
    c.head('C', lambda p: tor(p, bc - ax * .030, .036, .0085, 1, rot=rot_('x', -41)), 220, h=.004)
    # trecce: due code laterali intrecciate a tre
    c = new('trecce'); tl = V(.106, 1.622, -.030); A_ = V(-1, 1, 1)
    for sgn in (1, -1): gather(c, tl * V(sgn, 1, 1), 68, .020, lambda p, s=sgn: p[:, 0] * s > .0015, side=sgn, seed=1 if sgn > 0 else 2)
    m = 19; s = np.linspace(0, 1, m); Y = []
    for sgn in (1, -1):
        cl = np.stack([(.112 + .024 * np.sin(s * 1.9)) * sgn, 1.625 - s * .255, -.026 + .098 * ss(0, .7, s)], 1); T = nz(np.gradient(cl, axis=0)); nr = nz(np.stack([0 * s + .55 * sgn, 0 * s, 0 * s + .8], 1)); sd = nz(np.cross(T, nr)); am = (.0165 * (1 - .45 * s))[:, None]
        for k in range(3): th = s * 2 * np.pi * 2.6 + k * 2 * np.pi / 3; Y.append(cl + sd * np.sin(th)[:, None] * am + nr * np.sin(2 * th)[:, None] * am * .5)
    Y = np.array(Y); wb = chain(['head', 'hairb'], 1, [1.50], .1); NR = np.concatenate([np.broadcast_to(nz(V(.55 * q, 0, .8)), (3, m, 3)) for q in (1, -1)]); v_, n_, t_2 = locks(Y, .0165, th=.8, nref=NR, seed=9, soft=.2, prof=lambda v: 1 - .42 * v); c.raw('HAIR', v_, n_, t_2, wb)
    e = Y[0, -1]; c.head('C', lambda p: tor(mx(p), e + V(0, .004, 0), .012, .0075, 1), 200, w=wb, h=.004, lo=(-.24, 1.25, -.1))
    F = np.array([[e * V(q, 1, 1) + V(np.cos(b) * .006 * u, -u * .034, np.sin(b) * .006 * u) for u in np.linspace(0, 1, 5)] for q in (1, -1) for b in np.arange(5) * 1.256]); put(c, F, .009, wb, seed=12, th=.6)
    # ricci: massa di riccioli tondi
    X = roots(120, seed=3); X = X[X[:, 1] > line(X) + .012]; r = np.random.default_rng(3); C_ = X + nz(X - SC) * (.022 + r.uniform(0, .008, len(X)))[:, None]; rad = r.uniform(.023, .030, len(X))
    def curls(p):
        d = _head(p) - .018; d = smax(d, (line(p) - p[..., 1]) * .75, .006)
        for q, a in zip(C_, rad): d = smin(d, length(p - q) - a, .005)
        return d
    P('hair_ricci').head('HAIR', curls, 4200, h=.006)
    # dread
    c = new('dread'); X = roots(48, seed=5); r = np.random.default_rng(5); cut = 1.50 + r.uniform(-.03, .03, len(X)) + .03 * ss(0, .06, X[:, 2])
    Y = march(X, part(.0), .46, (.009, .020), hug=.85, stiff=.45, face=False, base=tall, stop=lambda p: (p[:, 1] < cut) | rest_(p), S=10, n=60); put(c, Y, .0140, hang, seed=14, rnd=True, soft=.15, prof=lambda v: (1 + .10 * np.sin(v * 60)) * np.where(v > .97, .5, 1.))
