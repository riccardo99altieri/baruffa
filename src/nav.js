// Griglia di navigazione multi-livello + A*
const C = .8;
export class Nav {
  constructor(w) {
    this.w = w; const H = w.half, n = this.n = Math.floor(H * 2 / C); this.o = -H + (H * 2 - n * C) / 2 + C / 2; this.x = []; this.y = []; this.z = []; const cells = this.cells = Array.from({ length: n * n }, () => []);
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const x = this.o + i * C, z = this.o + j * C, tops = new Set(); for (const s of w.near(x, z, .05).slice()) { const t = w.constructor.top(s, x, z); if (t > -.6 && t < 7) tops.add(Math.round(t * 100) / 100); }
      for (let t of tops) { if (w.ground(x, z, .02, t + .45) > t + .02) continue; t = Math.max(t, w.ground(x, z, .28, t + .45)); if (w.blocked(x, t, z, .30, 1.75, .5)) continue; cells[i * n + j].push(this.x.length); this.x.push(x); this.y.push(t); this.z.push(z); }
    }
    const N = this.N = this.x.length; this.adj = Array.from({ length: N }, () => []);
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) for (const a of cells[i * n + j]) for (let di = -1; di <= 1; di++) for (let dj = -1; dj <= 1; dj++) {
      if (!di && !dj) continue; const p = i + di, q = j + dj; if (p < 0 || q < 0 || p >= n || q >= n) continue;
      for (const b of cells[p * n + q]) {
        const dh = this.y[b] - this.y[a], D = Math.hypot(di, dj) * C, mx = (this.x[a] + this.x[b]) / 2, mz = (this.z[a] + this.z[b]) / 2;
        if (dh > 1.22 || dh < -7) continue; const mg = w.ground(mx, mz, .05, Math.max(this.y[a], this.y[b]) + .3), walk = Math.abs(dh) <= .45 || (Math.abs(dh) < 1 && Math.abs(mg - (this.y[a] + this.y[b]) / 2) < .16);
        const top = Math.max(this.y[a], this.y[b]); if (w.blocked(mx, walk ? Math.min(this.y[a], this.y[b]) + Math.abs(dh) * .5 : top, mz, .3, 1.7, walk ? .55 : .1)) continue;
        if (!walk && di && dj) continue; this.adj[a].push([b, D + (walk ? Math.abs(dh) : dh > 0 ? 2.2 : 1.2), walk ? 0 : dh > 0 ? 1 : 2]);
      }
    }
    this.g = new Float32Array(N); this.from = new Int32Array(N); this.kind = new Uint8Array(N); this.st = new Int32Array(N); this.cl = new Int32Array(N); this.run = 0;
    // componente principale
    this.comp = new Int32Array(N).fill(-1); let best = 0, c = 0; const cnt = []; for (let s = 0; s < N; s++) if (this.comp[s] < 0) { let k = 0; const q = [s]; this.comp[s] = c; while (q.length) { const u = q.pop(); k++; for (const [v] of this.adj[u]) if (this.comp[v] < 0) { this.comp[v] = c; q.push(v); } } cnt.push(k); if (k > cnt[best]) best = c; c++; }
    this.main = best; this.size = cnt[best];
  }
  nearest(x, y, z) {
    const i = Math.round((x - this.o) / C), j = Math.round((z - this.o) / C); let r = -1, bd = 1e9;
    for (let R = 0; R < 5; R++) { for (let p = i - R; p <= i + R; p++) for (let q = j - R; q <= j + R; q++) { if (p < 0 || q < 0 || p >= this.n || q >= this.n || Math.max(Math.abs(p - i), Math.abs(q - j)) !== R) continue; for (const a of this.cells[p * this.n + q]) { const dy = this.y[a] - y, d = Math.hypot(this.x[a] - x, this.z[a] - z) + Math.abs(dy) * (dy > .6 ? 4 : 1); if (d < bd) { bd = d; r = a; } } } if (r >= 0 && bd < R * C + 1) break; }
    return r;
  }
  path(a, b, noise = 0) {
    if (a < 0 || b < 0) return null; const { g, from, st, cl, x, y, z, kind } = this, run = ++this.run, heap = [], h = i => Math.hypot(x[i] - x[b], z[i] - z[b]) + Math.abs(y[i] - y[b]) * .5;
    const push = (i, f) => { let k = heap.length; heap.push([f, i]); while (k) { const p = (k - 1) >> 1; if (heap[p][0] <= f) break; heap[k] = heap[p]; k = p; } heap[k] = [f, i]; }, pop = () => { const t = heap[0], e = heap.pop(); if (heap.length) { let k = 0; for (; ;) { let c = 2 * k + 1; if (c >= heap.length) break; if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++; if (heap[c][0] >= e[0]) break; heap[k] = heap[c]; k = c; } heap[k] = e; } return t[1]; };
    g[a] = 0; st[a] = run; from[a] = -1; push(a, h(a)); let it = 0;
    while (heap.length && it++ < 9000) {
      const u = pop(); if (u === b) { const p = []; for (let k = b; k >= 0; k = from[k]) p.push({ x: x[k], y: y[k], z: z[k], k: from[k] >= 0 ? kind[k] : 0 }); return p.reverse(); }
      if (cl[u] === run) continue; cl[u] = run; for (const [v, c, k] of this.adj[u]) { const q = g[u] + c * (noise ? 1 + noise * ((v * 7919 + run * 31) % 17) / 17 : 1); if (st[v] !== run || q < g[v]) { st[v] = run; g[v] = q; from[v] = u; kind[v] = k; push(v, q + h(v)); } }
    } return null;
  }
}
