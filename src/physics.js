// Collisioni: scatole allineate agli assi + rampe, con griglia 2D.
const CELL = 3, STEP = .5;
export class World {
  constructor(map) {
    this.map = map; this.half = map.half; this.n = Math.ceil((map.half * 2 + 8) / CELL); this.o = -map.half - 4; this.s = [];
    for (const b of map.boxes) if (b.solid) this.s.push({ a: b.a, b: b.b, dir: null, ice: b.ice, mat: b.mat, k: 0 });
    for (const r of map.ramps) if (r.solid) this.s.push({ a: r.a, b: r.b, dir: r.dir, mat: r.mat, k: 0 });
    this.g = Array.from({ length: this.n * this.n }, () => []); this.stamp = 1;
    for (const s of this.s) { const [x0, x1, z0, z1] = this.range(s.a[0], s.b[0], s.a[2], s.b[2]); for (let i = x0; i <= x1; i++) for (let j = z0; j <= z1; j++) this.g[i * this.n + j].push(s); }
    this.buf = [];
  }
  ix(v) { return Math.max(0, Math.min(this.n - 1, Math.floor((v - this.o) / CELL))); }
  range(x0, x1, z0, z1) { return [this.ix(x0), this.ix(x1), this.ix(z0), this.ix(z1)]; }
  near(x, z, r) {
    const [x0, x1, z0, z1] = this.range(x - r, x + r, z - r, z + r), out = this.buf; out.length = 0; const st = ++this.stamp;
    for (let i = x0; i <= x1; i++) for (let j = z0; j <= z1; j++) for (const s of this.g[i * this.n + j]) if (s.k !== st) { s.k = st; if (s.a[0] < x + r && s.b[0] > x - r && s.a[2] < z + r && s.b[2] > z - r) out.push(s); }
    return out;
  }
  static top(s, x, z) {
    if (!s.dir) return s.b[1]; const i = s.dir[1] === 'x' ? 0 : 2, v = i ? z : x; let t = Math.max(0, Math.min(1, (v - s.a[i]) / (s.b[i] - s.a[i]))); if (s.dir[0] === '-') t = 1 - t; return s.a[1] + t * (s.b[1] - s.a[1]);
  }
  ground(x, z, r, max) {
    let y = -20, hit = null; for (const s of this.near(x, z, r)) { const t = World.top(s, Math.max(s.a[0], Math.min(s.b[0], x)), Math.max(s.a[2], Math.min(s.b[2], z))); if (t <= max && t > y) { y = t; hit = s; } }
    this.hit = hit; return y;
  }
  blocked(x, y, z, r, h, step = STEP) {
    for (const s of this.near(x, z, r)) { const cx = Math.max(s.a[0], Math.min(s.b[0], x)), cz = Math.max(s.a[2], Math.min(s.b[2], z)); if ((cx - x) ** 2 + (cz - z) ** 2 >= r * r) continue; if (World.top(s, cx, cz) > y + step && s.a[1] < y + h) return true; }
    return false;
  }
  // corpo: {x,y,z, vx,vy,vz, r,h, ground, ice}
  move(b, dt) {
    const n = Math.max(1, Math.ceil(Math.hypot(b.vx, b.vy, b.vz) * dt / .22)); dt /= n;
    for (let k = 0; k < n; k++) {
      const step = b.ground ? STEP : .28; b.x += b.vx * dt; b.z += b.vz * dt;
      for (let it = 0; it < 3; it++) {
        let any = false;
        for (const s of this.near(b.x, b.z, b.r)) {
          if (s.a[1] >= b.y + b.h || s.b[1] <= b.y + step) continue;
          const cx = Math.max(s.a[0], Math.min(s.b[0], b.x)), cz = Math.max(s.a[2], Math.min(s.b[2], b.z)); if (s.dir && World.top(s, cx, cz) <= b.y + step) continue;
          let dx = b.x - cx, dz = b.z - cz, d2 = dx * dx + dz * dz; if (d2 >= b.r * b.r) continue;
          if (d2 > 1e-9) { const d = Math.sqrt(d2), p = b.r - d; dx /= d; dz /= d; b.x += dx * p; b.z += dz * p; }
          else { const e = [b.x - s.a[0], s.b[0] - b.x, b.z - s.a[2], s.b[2] - b.z], i = e.indexOf(Math.min(...e)); dx = [-1, 1, 0, 0][i]; dz = [0, 0, -1, 1][i]; b.x += dx * (e[i] + b.r); b.z += dz * (e[i] + b.r); }
          const v = b.vx * dx + b.vz * dz; if (v < 0) { b.vx -= v * dx; b.vz -= v * dz; } any = true;
        }
        if (!any) break;
      }
      const old = b.y; b.y += b.vy * dt; const g = this.ground(b.x, b.z, b.r * .8, old + step), h = this.hit;
      if (b.vy <= 0 && (b.y <= g || (b.ground && b.y - g < .35))) { b.y = g; b.vy = 0; b.ground = true; b.ice = !!(h && h.ice); b.mat = h && h.mat; } else { b.ground = false; b.ice = false; }
      if (b.vy > 0) for (const s of this.near(b.x, b.z, b.r * .8)) if (s.a[1] >= old + b.h - .05 && s.a[1] < b.y + b.h) { b.y = s.a[1] - b.h; b.vy = 0; }
    }
  }
  // raggio; ritorna distanza (o max). Normale in this.nx,ny,nz
  ray(ox, oy, oz, dx, dy, dz, max) {
    let best = max; this.nx = 0; this.ny = 1; this.nz = 0; this.rs = null; const st = ++this.stamp, n = this.n; let i = Math.floor((ox - this.o) / CELL), j = Math.floor((oz - this.o) / CELL);
    const sx = dx > 0 ? 1 : -1, sz = dz > 0 ? 1 : -1, tx = Math.abs(CELL / (dx || 1e-9)), tz = Math.abs(CELL / (dz || 1e-9)); let mx = ((dx > 0 ? i + 1 : i) * CELL + this.o - ox) / (dx || 1e-9), mz = ((dz > 0 ? j + 1 : j) * CELL + this.o - oz) / (dz || 1e-9), t = 0;
    while (t < best && i >= 0 && j >= 0 && i < n && j < n) {
      for (const s of this.g[i * n + j]) {
        if (s.k === st) continue; s.k = st; let a = 0, b = best, ax = -1, sg = 0, ok = true;
        for (let c = 0; c < 3; c++) { const o = c === 0 ? ox : c === 1 ? oy : oz, d = c === 0 ? dx : c === 1 ? dy : dz; if (Math.abs(d) < 1e-9) { if (o < s.a[c] || o > s.b[c]) { ok = false; break; } continue; } let p = (s.a[c] - o) / d, q = (s.b[c] - o) / d, g = -1; if (p > q) { const u = p; p = q; q = u; g = 1; } if (p > a) { a = p; ax = c; sg = g; } if (q < b) b = q; if (a > b) { ok = false; break; } }
        if (!ok) continue; let rx = ax === 0 ? sg : 0, ry = ax === 1 ? sg : 0, rz = ax === 2 ? sg : 0;
        if (s.dir) { // semispazio sotto il piano inclinato
          const c = s.dir[1] === 'x' ? 0 : 2, k = (s.b[1] - s.a[1]) / (s.b[c] - s.a[c]) * (s.dir[0] === '+' ? 1 : -1), y0 = s.dir[0] === '+' ? s.a[1] : s.b[1], o = c ? oz : ox, d = c ? dz : dx, f = oy - y0 - k * (o - s.a[c]), g = dy - k * d;
          if (Math.abs(g) < 1e-9) { if (f > 0) continue; } else { const q = -f / g; if (g < 0) { if (q > a) { a = q; const l = Math.hypot(1, k); rx = c ? 0 : -k / l; ry = 1 / l; rz = c ? -k / l : 0; ax = 3; } } else if (q < b) b = q; if (a > b) continue; }
        }
        if (ax < 0 || a >= best) continue; best = a; this.nx = rx; this.ny = ry; this.nz = rz; this.rs = s;
      }
      if (mx < mz) { t = mx; mx += tx; i += sx; } else { t = mz; mz += tz; j += sz; }
    }
    return best;
  }
  los(a, b) { const dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z, l = Math.hypot(dx, dy, dz) || 1e-6; return this.ray(a.x, a.y, a.z, dx / l, dy / l, dz / l, l) >= l - .02; }
}
