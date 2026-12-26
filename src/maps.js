// Mappe come dati puri: usate dal gioco (collisioni, navigazione) e da Blender (bake delle luci).
import { maps2 } from './maps2.js';
export const MATS = {
  neve: { t: 'neve', s: 5, c: [.93, .96, 1] }, ghiaccio: { t: 'ghiaccio', s: 6, c: [.62, .82, .95] }, lastricato: { t: 'ciottoli', s: 3.2, c: [.62, .60, .62] },
  pietra: { t: 'pietra', s: 3, c: [.66, .64, .66] }, intonaco: { t: 'intonaco', s: 4, c: [.92, .80, .60] }, rosso: { t: 'intonaco', s: 4, c: [.72, .27, .20] }, verde: { t: 'intonaco', s: 4, c: [.36, .55, .45] }, crema: { t: 'intonaco', s: 4, c: [.95, .90, .78] },
  mattoni: { t: 'mattoni', s: 2.4, c: [.74, .36, .27] }, legno: { t: 'legno', s: 2.4, c: [.62, .42, .26] }, legnoscuro: { t: 'legno', s: 2.4, c: [.33, .20, .13] }, tegole: { t: 'tegole', s: 2.6, c: [.70, .30, .22] },
  cemento: { t: 'cemento', s: 5, c: [.74, .71, .66] }, lamiera: { t: 'lamiera', s: 2.4, c: [.60, .66, .68] }, lamierablu: { t: 'lamiera', s: 2.4, c: [.20, .42, .58] }, rosa: { t: 'intonaco', s: 4, c: [.93, .58, .48] }, giallo: { t: 'intonaco', s: 4, c: [.96, .76, .38] }, celeste: { t: 'intonaco', s: 4, c: [.50, .74, .80] },
  piastrelle: { t: 'piastrelle', s: 2, c: [.86, .78, .66] }, asse: { t: 'legno', s: 2, c: [.78, .62, .44] },
  ocra: { t: 'intonaco', s: 4, c: [.86, .62, .34] }, salvia: { t: 'legno', s: 2.4, c: [.42, .56, .46] }, cotto: { t: 'piastrelle', s: 2, c: [.80, .46, .33] }, muschio: { t: 'neve', s: 3, c: [.30, .46, .26] }, prato: { t: 'neve', s: 4, c: [.47, .65, .30] }, sabbia: { t: 'neve', s: 4, c: [.90, .78, .54] },
  brina: { t: 'pietra', s: 3, c: [.80, .79, .95] }, lilla: { t: 'intonaco', s: 4, c: [.68, .58, .84] }, rosatetto: { t: 'tegole', s: 2.6, c: [.86, .48, .60] }, pannello: { t: 'cemento', s: 4, c: [.86, .87, .92] }, viola: { t: 'intonaco', s: 4, c: [.48, .31, .66] }, menta: { t: 'piastrelle', s: 2, c: [.66, .86, .78] },
  acciaio: { t: 'lamiera', s: 2.4, c: [.74, .77, .82] }, arancio: { t: 'intonaco', s: 4, c: [.93, .53, .22] }, panna: { t: 'intonaco', s: 4, c: [.96, .91, .80] }, ciliegia: { t: 'intonaco', s: 4, c: [.76, .20, .24] }, turchese: { t: 'intonaco', s: 4, c: [.20, .60, .64] }, acqua: { t: 'ghiaccio', s: 4, c: [.28, .72, .84] }, tavolato: { t: 'legno', s: 2.6, c: [.72, .54, .38] }
};
// ingombro (x, y, z) degli oggetti di scena; h2 = tettoia
const PROP = {
  abete: [.5, 3, .5], alberone: [1, 9, 1], lampione: [.24, 3.4, .24], panchina: [1.7, .5, .6], botte: [.8, 1, .8], cassa: [1.2, 1.2, 1.2], regalo: [1, .9, 1], pupazzo: [1, 1.7, 1], slitta: [1.8, 1.2, 3.6],
  bancarella: [2.6, 1.05, 1.2], roccia: [1.5, 1.1, 1.4], legnaia: [2.4, 1.2, .9], staccionata: [2.4, 1, .12], camino: [.9, 1.6, .9], tavolo: [2.4, .9, 1], scaffale: [2.6, 2.3, .7], pozzo: [1.9, 1, 1.9],
  container: [6.1, 2.6, 2.44], bidone: [.62, .92, .62], pallet: [1.2, .5, 1.2], palma: [.4, 4, .4], bitta: [.5, .55, .5], peschereccio: [3.4, 1, 9], cabina: [2, 2.4, 2.2], ombrellone: [.1, 2.2, .1], muletto: [1.3, 1.9, 2.5], vaso: [.7, .8, .7], faro: [4.6, 14, 4.6],
  auto: [1.9, 1.5, 3.8], scrivania: [2, .8, .9], cristallo: [1.5, 2.6, 1.5], fungone: [.8, 2.3, .8], aiuola: [1.5, .8, 1.5], divano: [2.2, .85, .95], letto: [1.8, .7, 2.2], forno: [2.4, 2.4, 1.7], impastatrice: [2.4, 2, 2.4], panettone: [.95, 1, .95], tamburo: [1.3, 1.1, 1.3], balla: [1.7, .9, 1], capanno: [2, 2.7, 2], cabinato: [.9, 1.9, .9], cipresso: [.7, 4.4, .7], conchiglia: [6.4, 4, .8]
};
class Builder {
  constructor(id, name, half, env) { Object.assign(this, { id, name, half, env, boxes: [], ramps: [], props: [], lights: [], spawns: [], medkits: [], wires: [] }); }
  box(x0, y0, z0, x1, y1, z1, mat, o = {}) { this.boxes.push({ a: [Math.min(x0, x1), Math.min(y0, y1), Math.min(z0, z1)], b: [Math.max(x0, x1), Math.max(y0, y1), Math.max(z0, z1)], mat, solid: o.solid !== false, draw: o.draw !== false && !!mat, ice: mat === 'ghiaccio' }); return this; }
  deco(...a) { return this.box(...a, { solid: false }); }
  clip(...a) { return this.box(...a, null); }
  ramp(x0, y0, z0, x1, y1, z1, dir, mat, o = {}) { this.ramps.push({ a: [Math.min(x0, x1), y0, Math.min(z0, z1)], b: [Math.max(x0, x1), y1, Math.max(z0, z1)], dir, mat, stairs: !!o.stairs, solid: o.solid !== false }); return this; }
  prop(t, x, y, z, r = 0, s = 1, col = null, solid = true) {
    if (this.env.weather !== 'neve' && ['lampione', 'pozzo', 'bancarella', 'roccia'].includes(t)) col = [...(col || []), 'asciutto']; // senza neve sopra
    this.props.push({ t, p: [x, y, z], r, s, col }); const d = PROP[t]; if (!d || !solid) return this;
    const q = Math.round(r / 90) % 2, w = (q ? d[2] : d[0]) * s / 2, l = (q ? d[0] : d[2]) * s / 2; this.clip(x - w, y, z - l, x + w, y + d[1] * s, z + l);
    if (t === 'bancarella') { const W = (q ? .75 : 1.45) * s, L = (q ? 1.45 : .75) * s; this.clip(x - W, y + 2.25 * s, z - L, x + W, y + 2.4 * s, z + L); }
    if (t === 'fungone') this.clip(x - 1.3 * s, y + 2.3 * s, z - 1.3 * s, x + 1.3 * s, y + 2.95 * s, z + 1.3 * s);
    return this;
  }
  light(x, y, z, c = [1, .62, .28], w = 60, r = .15) { this.lights.push({ p: [x, y, z], c, w, r }); return this; }
  lamp(x, y, z, r = 0) { return this.prop('lampione', x, y, z, r).light(x, y + 2.95, z, undefined, 75, .2); }
  spawn(...p) { this.spawns.push(p); return this; }
  medkit(...p) { this.medkits.push(p); return this; }
  // muro lungo un asse con aperture [centro, larghezza, y0, y1]
  wall(ax, c, u0, u1, y0, y1, t, mat, ops = [], frame = null) {
    const put = (a, b, ya, yb, m = mat, tt = t, o) => { if (b - a > .01 && yb - ya > .01) ax === 'x' ? this.box(a, ya, c - tt / 2, b, yb, c + tt / 2, m, o) : this.box(c - tt / 2, ya, a, c + tt / 2, yb, b, m, o); };
    let u = u0; for (const [m, w, a, b] of [...ops].sort((p, q) => p[0] - q[0])) {
      put(u, m - w / 2, y0, y1); put(m - w / 2, m + w / 2, y0, y0 + a); put(m - w / 2, m + w / 2, y0 + b, y1);
      if (frame) { const n = { solid: false }, k = t + .10; put(m - w / 2 - .12, m - w / 2, y0 + a, y0 + b + .14, frame, k, n); put(m + w / 2, m + w / 2 + .12, y0 + a, y0 + b + .14, frame, k, n); put(m - w / 2, m + w / 2, y0 + b, y0 + b + .14, frame, k, n); if (a > 0) put(m - w / 2 - .18, m + w / 2 + .18, y0 + a - .1, y0 + a + .02, frame, t + .26, n); }
      u = m + w / 2;
    } put(u, u1, y0, y1); return this;
  }
  // casa: piani = [{n,s,w,e}] con 'd'/'w'/'g' (porta, finestra, portone) e posizione
  house(x0, z0, x1, z1, H, floors, mat, frame, o = {}) {
    const T = .3, K = { d: [1.7, 0, 2.45], w: [1.5, 1.0, 2.25], g: [3.2, 0, 3.1], b: [2.4, .95, 2.4] }, op = l => (l || []).map(([k, p, y = 0]) => [p, K[k][0], K[k][1] + y, K[k][2] + y]);
    floors.forEach((f, i) => { const a = i * H, b = a + H; this.wall('x', z0 + T / 2, x0, x1, a, b, T, mat, op(f.n), frame).wall('x', z1 - T / 2, x0, x1, a, b, T, mat, op(f.s), frame).wall('z', x0 + T / 2, z0 + T, z1 - T, a, b, T, mat, op(f.w), frame).wall('z', x1 - T / 2, z0 + T, z1 - T, a, b, T, mat, op(f.e), frame); });
    this.box(x0 + T, 0, z0 + T, x1 - T, .06, z1 - T, o.floor || 'legno');
    if (frame) for (const [x, z] of [[x0, z0], [x1, z0], [x0, z1], [x1, z1]]) this.deco(x - .12, 0, z - .12, x + .12, floors.length * H - .01, z + .12, frame);
    if (frame) for (let i = 1; i <= floors.length; i++) { const y = i * H; this.deco(x0 - .06, y - .22, z0 - .06, x1 + .06, y - .03, z0 + .02, frame).deco(x0 - .06, y - .22, z1 - .02, x1 + .06, y - .03, z1 + .06, frame).deco(x0 - .06, y - .22, z0 + .02, x0 + .02, y - .03, z1 - .02, frame).deco(x1 - .02, y - .22, z0 + .02, x1 + .06, y - .03, z1 - .02, frame); }
    return this;
  }
  slab(x0, z0, x1, z1, y, t, mat, hole) {
    if (!hole) return this.box(x0, y - t, z0, x1, y, z1, mat); const [a, b, c, d] = hole;
    if (b > z0) this.box(x0, y - t, z0, x1, y, b, mat); if (d < z1) this.box(x0, y - t, d, x1, y, z1, mat); if (a > x0) this.box(x0, y - t, Math.max(b, z0), a, y, Math.min(d, z1), mat); if (c < x1) this.box(c, y - t, Math.max(b, z0), x1, y, Math.min(d, z1), mat); return this;
  }
  gable(x0, z0, x1, z1, y, h, ax, mat, ov = .5) {
    if (ax === 'x') { const m = (z0 + z1) / 2; return this.ramp(x0 - ov, y, z0 - ov, x1 + ov, y + h, m, '+z', mat).ramp(x0 - ov, y, m, x1 + ov, y + h, z1 + ov, '-z', mat); }
    const m = (x0 + x1) / 2; return this.ramp(x0 - ov, y, z0 - ov, m, y + h, z1 + ov, '+x', mat).ramp(m, y, z0 - ov, x1 + ov, y + h, z1 + ov, '-x', mat);
  }
  rail(ax, c, a, b, y, mat = 'legnoscuro', h = .95) {
    const n = Math.max(1, Math.round((b - a) / 1.6)), P = (u, v, ya, yb, t, s) => ax === 'x' ? this.box(u, ya, c - t, v, yb, c + t, mat, { solid: s }) : this.box(c - t, ya, u, c + t, yb, v, mat, { solid: s });
    P(a, b, y + h - .1, y + h, .07, false); P(a, b, y + h * .45, y + h * .45 + .08, .035, false); for (let i = 0; i <= n; i++) { const u = a + (b - a - .12) * i / n; P(u, u + .12, y, y + h, .06, false); }
    ax === 'x' ? this.clip(a, y, c - .08, b, y + h, c + .08) : this.clip(c - .08, y, a, c + .08, y + h, b); return this;
  }
  bounds(h = 40) { const s = this.half; return this.clip(-s - 3, -2, -s - 3, s + 3, h, -s).clip(-s - 3, -2, s, s + 3, h, s + 3).clip(-s - 3, -2, -s, -s, h, s).clip(s, -2, -s, s + 3, h, s); }
}

function borgo() {
  const m = new Builder('borgo', 'Borgo di Natale', 28, { sky: 'notte', fog: [0x24345c, .0105], sun: { dir: [-.45, .62, -.55], c: [.55, .70, 1], w: 1.05 }, amb: [.16, .23, .46], weather: 'neve', apron: { t: 'neve', s: 5, c: 0x4a5c8c, rects: [[-200, -200, 200, -28], [-200, 28, 200, 200], [-200, -28, -28, 28], [28, -28, 200, 28]] } });
  m.box(-28, -1, -28, 28, 0, 28, 'neve').bounds();
  m.box(-11, 0, -11, 11, .05, 11, 'lastricato').box(-2.4, 0, -16, 2.4, .04, -11, 'lastricato').box(-2.2, 0, 11, 2.2, .04, 17, 'lastricato').box(11, 0, -2, 26, .04, 2, 'lastricato').box(-14.5, 0, -2, -11, .04, 2, 'lastricato');
  // mura
  for (const s of [-1, 1]) {
    m.box(-28, 0, s * 28, 28, 4.2, s * 27.2, 'pietra').box(s * 28, 0, -27.2, s * 27.2, 4.2, 27.2, 'pietra');
    for (let i = -27; i < 28; i += 2.4) { m.deco(i, 4.2, s * 28, i + 1.3, 4.9, s * 27.3, 'pietra').deco(i - .04, 4.9, s * 28.05, i + 1.34, 5.02, s * 27.24, 'neve').deco(s * 28, 4.2, i, s * 27.3, 4.9, i + 1.3, 'pietra').deco(s * 28.05, 4.9, i - .04, s * 27.24, 5.02, i + 1.34, 'neve'); }
  }
  // casa nord-ovest: due piani
  m.house(-25, -25, -13, -15, 3.2, [{ s: [['d', -19], ['w', -23], ['w', -15.2]], e: [['d', -20]], n: [['w', -15.5]] }, { e: [['d', -17.6]], s: [['w', -22.4], ['w', -19], ['w', -15.4]], w: [['w', -20]] }], 'intonaco', 'legnoscuro');
  m.slab(-24.7, -24.7, -13.3, -15.3, 3.2, .22, 'legno', [-23.6, -24.7, -18.6, -23.1]).ramp(-23.6, .06, -24.7, -18.6, 3.2, -23.1, '+x', 'legnoscuro', { stairs: 1 }).rail('x', -23.05, -23.6, -18.7, 3.2);
  m.slab(-24.7, -24.7, -13.3, -15.3, 6.4, .22, 'legnoscuro').gable(-25, -25, -13, -15, 6.4, 3.3, 'x', 'neve').prop('camino', -22, 7.6, -18.5, 0, 1, null, false);
  m.prop('tavolo', -16, .06, -17.4, 90).prop('scaffale', -24.2, .06, -18.5, 90).prop('botte', -14.2, .06, -23.8).prop('cassa', -23.9, 3.2, -16.3, 0, .9).prop('tavolo', -15.6, 3.2, -23.8, 0).light(-19, 2.6, -19.5, undefined, 70).light(-18, 5.8, -19.5, undefined, 70);
  // passerella
  m.box(-13, 2.95, -19.3, 12, 3.2, -16, 'legno'); for (const x of [-9, -4.2, 4.2, 9]) m.box(x - .3, 0, -19.1, x + .3, 2.95, -18.5, 'legnoscuro').box(x - .3, 0, -16.8, x + .3, 2.95, -16.2, 'legnoscuro');
  m.rail('x', -19.2, -13, 12, 3.2).rail('x', -16.08, -13, -1.5, 3.2).rail('x', -16.08, 1.5, 12, 3.2).ramp(-1.5, .04, -16, 1.5, 3.2, -10.8, '-z', 'pietra', { stairs: 1 });
  m.box(-6.5, 3.2, -18.1, -5.3, 4.3, -17.1, 'legnoscuro').box(5.2, 3.2, -18.1, 6.4, 4.3, -17.1, 'legnoscuro');
  // casa nord-est con terrazza
  m.house(12, -25, 25, -13, 3.2, [{ s: [['d', 15.2], ['w', 18.6]], w: [['d', -21.5]], e: [['w', -19]], n: [['w', 18.5]] }], 'rosso', 'legnoscuro').slab(12.3, -24.7, 24.7, -13.3, 3.2, .22, 'legno').box(12, 3.2, -25, 25, 4.1, -24.6, 'rosso').box(24.6, 3.2, -24.6, 25, 4.1, -13, 'rosso').box(12, 3.2, -24.6, 12.4, 4.1, -19.4, 'rosso').box(12, 3.2, -15.9, 12.4, 4.1, -13.4, 'rosso').box(12, 3.2, -13.4, 20.8, 4.1, -13, 'rosso').box(23.2, 3.2, -13.4, 24.6, 4.1, -13, 'rosso');
  for (const a of [[11.95, -25.05, 25.05, -24.55], [24.55, -24.55, 25.05, -12.95], [11.95, -13.45, 20.8, -12.95]]) m.deco(a[0], 4.1, a[1], a[2], 4.2, a[3], 'neve');
  m.ramp(20.8, 0, -13, 23.2, 3.2, -7.6, '-z', 'pietra', { stairs: 1 }).box(16.6, 3.2, -20, 19.8, 4.4, -18.8, 'legno').deco(16.5, 4.4, -20.1, 19.9, 4.5, -18.7, 'neve').prop('camino', 23.4, 3.2, -23.4).prop('cassa', 14, 3.2, -23.4).prop('cassa', 23.6, 3.2, -15, 0, .9);
  m.prop('scaffale', 18, .06, -24.2).prop('tavolo', 18, .06, -18).prop('regalo', 22, .06, -23, 0, 1, ['#c8303a', '#f3d27a']).prop('regalo', 23.5, .06, -21.6, 0, .8, ['#2e7d5b', '#f2f0e8']).light(18.5, 2.6, -19, undefined, 80).light(18, 5.5, -16, undefined, 30);
  // taverna sud-ovest
  m.house(-25, 13, -13, 25, 3.2, [{ n: [['d', -19], ['w', -22.8], ['w', -15.2]], e: [['d', 19], ['w', 15.6], ['w', 22.4]] }, { n: [['d', -19], ['w', -22.8], ['w', -15.2]], e: [['w', 16], ['w', 21.5]], s: [['w', -15.5]] }], 'verde', 'legnoscuro');
  m.slab(-24.7, 13.3, -13.3, 24.7, 3.2, .22, 'legno', [-23.6, 23.1, -18.6, 24.7]).ramp(-23.6, .06, 23.1, -18.6, 3.2, 24.7, '+x', 'legnoscuro', { stairs: 1 }).rail('x', 23.05, -23.6, -18.7, 3.2).slab(-24.7, 13.3, -13.3, 24.7, 6.4, .22, 'legnoscuro').gable(-25, 13, -13, 25, 6.4, 3.6, 'z', 'neve').prop('camino', -22.4, 7.4, 21, 0, 1, null, false);
  m.box(-23.5, 2.98, 11.2, -14.5, 3.2, 13, 'legno').rail('x', 11.3, -23.5, -14.5, 3.2).rail('z', -23.42, 11.3, 13, 3.2).rail('z', -14.58, 11.3, 13, 3.2); for (const x of [-23.2, -19 - 1.6, -19 + 1.6, -14.8]) m.box(x - .12, 0, 11.3, x + .12, 2.98, 11.54, 'legnoscuro');
  m.prop('tavolo', -21.5, .06, 17).prop('tavolo', -17, .06, 21.4).prop('botte', -24, .06, 14.2).prop('botte', -23.1, .06, 14.1).prop('cassa', -14.2, 3.2, 18.8, 0, 1).prop('scaffale', -24.2, 3.2, 17, 90).light(-19, 2.6, 18.5, undefined, 80).light(-18, 5.8, 18.5, undefined, 70);
  // officina sud-est
  m.house(12, 12, 25, 25, 5.6, [{ n: [['g', 16.2], ['b', 22.4, 2.8]], w: [['g', 18.5]], e: [['w', 15, 2.8], ['w', 21, 2.8]] }], 'mattoni', 'legnoscuro', { floor: 'lastricato' }).box(20.4, 2.55, 12.3, 24.7, 2.8, 24.7, 'legno').ramp(15.2, .06, 23, 20.4, 2.8, 24.7, '+x', 'legnoscuro', { stairs: 1 }).rail('z', 20.45, 12.3, 22.9, 2.8).box(20.5, 0, 17.8, 20.9, 2.55, 18.2, 'legnoscuro').box(20.5, 0, 12.5, 20.9, 2.55, 12.9, 'legnoscuro');
  m.slab(12.3, 12.3, 24.7, 24.7, 5.6, .22, 'legnoscuro').gable(12, 12, 25, 25, 5.6, 3.4, 'z', 'neve').prop('tavolo', 16, .06, 17.4).prop('tavolo', 16, .06, 20.4).prop('regalo', 16.4, .96, 17.4, 0, .5, ['#d9a02b', '#b3202c']).prop('regalo', 15.4, .96, 20.4, 0, .45, ['#3a6ea5', '#f3f0e6']).prop('scaffale', 24.1, .06, 15, 90).prop('scaffale', 24.1, .06, 19, 90).prop('regalo', 13.2, .06, 24, 0, 1.1, ['#b3202c', '#f3f0e6']).prop('regalo', 13.1, .06, 22.7, 0, .8, ['#2e7d5b', '#d9a02b']).prop('cassa', 23.8, 2.8, 23.6).prop('regalo', 23.9, 2.8, 14, 0, .9, ['#3a6ea5', '#d9a02b']).light(16.5, 4.4, 18.5, undefined, 150, .3).light(22.6, 2.1, 17, undefined, 45).light(22.6, 5, 20, undefined, 60);
  // piazza: alberone e bancarelle
  m.box(-2.7, .05, -2.7, 2.7, .45, 2.7, 'pietra').box(-1.9, .45, -1.9, 1.9, .85, 1.9, 'pietra').prop('alberone', 0, .85, 0).light(2.6, 2.2, 2.6, [1, .75, .4], 45, .3).light(-2.6, 2.2, -2.6, [1, .75, .4], 45, .3).light(0, 7.5, 3.4, [1, .7, .4], 40, .3).light(0, 7.5, -3.4, [1, .7, .4], 40, .3);
  const G = [['#b3202c', '#f3f0e6'], ['#2e7d5b', '#d9a02b'], ['#d9a02b', '#b3202c'], ['#3a6ea5', '#f3f0e6']]; [[2.1, 1.0], [-2.2, .6], [.8, -2.25], [-1, 2.2]].forEach(([x, z], i) => m.prop('regalo', x, .45, z, 20 * i, .6, G[i]));
  [[-7.4, -5.6, 90, '#b3202c'], [7.4, -5.6, 90, '#2e7d5b'], [-7.4, 5.6, 90, '#d08a1e'], [7.4, 5.6, 90, '#2f5d8c']].forEach(([x, z, r, c]) => m.prop('bancarella', x, .05, z, r, 1, [c, '#f3ead8']).light(x, 1.95, z, undefined, 28, .1));
  [[-10.4, -10.4], [10.4, -10.4], [-10.4, 10.4], [10.4, 10.4], [13, 0 - 3], [-13.4, 3], [3.4, 18.4], [-3.4, 18.4], [26, 6], [-26.4, -10]].forEach(([x, z]) => m.lamp(x, 0, z));
  m.prop('panchina', -4.6, .05, 9.6).prop('panchina', 4.6, .05, 9.6).prop('panchina', -4.6, .05, -9.2, 180).prop('panchina', 4.6, .05, -9.2, 180).prop('botte', 9.6, .05, -3).prop('botte', -9.7, .05, -3.1).prop('cassa', 9.8, .05, 9).prop('cassa', -9.7, .05, 8.8);
  m.wires.push([[-10.4, 3.2, -10.4], [0, 8.3, 0]], [[10.4, 3.2, -10.4], [0, 8.3, 0]], [[-10.4, 3.2, 10.4], [0, 8.3, 0]], [[10.4, 3.2, 10.4], [0, 8.3, 0]], [[-10.4, 3.2, 10.4], [-3.4, 3.2, 18.4]], [[10.4, 3.2, 10.4], [3.4, 3.2, 18.4]], [[-13, 5.6, -17.6], [12, 4.4, -17.6]]);
  // terrazza sud con slitta
  m.box(-7.5, 0, 19, 7.5, 1.2, 27.2, 'pietra').deco(-7.5, 1.2, 19.5, 7.5, 1.26, 27.2, 'neve').ramp(-2.2, 0, 16.6, 2.2, 1.2, 19, '+z', 'pietra', { stairs: 1 }).box(-7.5, 1.2, 19, -2.4, 2.1, 19.4, 'pietra').box(2.4, 1.2, 19, 7.5, 2.1, 19.4, 'pietra').deco(-7.5, 2.1, 18.95, -2.4, 2.2, 19.45, 'neve').deco(2.4, 2.1, 18.95, 7.5, 2.2, 19.45, 'neve').prop('slitta', 0, 1.26, 23.2, 90).prop('regalo', -5.6, 1.26, 25.6, 0, 1.2, G[0]).prop('regalo', -4.2, 1.26, 26.2, 0, .8, G[2]).prop('regalo', 5.4, 1.26, 25.8, 0, 1.1, G[1]).prop('regalo', 5.5, 2.25, 25.8, 15, .7, G[3]).light(0, 3.4, 25.5, undefined, 60).ramp(-10.2, 0, 24.6, -7.5, 1.2, 27.2, '+x', 'neve').ramp(7.5, 0, 24.6, 10.2, 1.2, 27.2, '-x', 'neve');
  // ovest: stagno ghiacciato
  m.box(-26, 0, -8, -15, .03, 7, 'ghiaccio').prop('pupazzo', -20.5, .03, -.4, 90).box(-18, 0, 4.4, -15.6, 1.1, 5.4, 'neve').box(-25.6, 0, -4.6, -23, 1.1, -3.6, 'neve').box(-17.8, 0, -6.4, -16.8, 1.1, -3.6, 'neve').prop('abete', -26, 0, 8.8, 20, 1.1).prop('abete', -26.2, 0, -12.4, 70, 1).prop('abete', -14.8, 0, -11.6, 0, .9).prop('roccia', -23.6, 0, 8.8, 30).prop('staccionata', -16.6, 0, 7.7).prop('staccionata', -20, 0, 7.7).prop('cassa', -23.4, 0, 3.2, 0, 1).prop('abete', -15.6, 0, 9.6, 0, .85);
  // est: boschetto
  m.prop('abete', 17, 0, -4.4, 0, 1.2).prop('abete', 25.4, 0, -5, 40, 1.05).prop('abete', 19, 0, 5.4, 80, 1.15).prop('abete', 25.6, 0, 9.6, 10, 1.1).prop('abete', 14, 0, 8, 60, .9).prop('legnaia', 22, 0, 4.4).prop('roccia', 16.4, 0, 3.8, 10, 1).prop('roccia', 23.4, 0, -3.6, 80, 1.1).prop('cassa', 25.8, 0, -9.6).prop('cassa', 25.8, 1.2, -9.6, 0, .85).prop('pozzo', 20.4, .04, 0).prop('pupazzo', 14.8, 0, -8.8, 200, 1).box(13, 0, -7.2, 16, 1.05, -6.4, 'neve');
  // esterno
  [[-34, -40, 1.2], [-14, -44, 1.6], [8, -42, 1.3], [30, -41, 1.5], [44, -20, 1.4], [43, 6, 1.7], [41, 30, 1.3], [18, 43, 1.5], [-8, 42, 1.3], [-31, 41, 1.6], [-44, 18, 1.4], [-43, -8, 1.5]].forEach(([x, z, s], i) => m.prop('monte', x * 1.75, -2, z * 1.75, i * 77, s * 1.5, null, false));
  [[-20, -33, 0], [2, -34, 1], [21, -33, 2], [34, -14, 1], [34, 12, 0], [33, 26, 2], [10, 34, 0], [-14, 34, 2], [-34, 20, 1], [-34, -2, 0], [-33, -20, 2]].forEach(([x, z, k], i) => m.prop('casetta', x, 0, z, [0, 0, 0, 270, 270, 270, 180, 180, 90, 90, 90][i], 1.15, [['#a5423a', '#cfa14a', '#4d7565'][k], '#3a2618'], false));
  for (let i = 0; i < 26; i++) { const a = i / 26 * 6.283 + .1, r = 41 + (i * 37 % 9); m.prop('abete', Math.cos(a) * r, 0, Math.sin(a) * r, i * 50, 1.6 + (i % 3) * .4, null, false); }
  [[-20, 0, -12.5], [-23, .06, -20.5], [-16, 3.2, -19], [0, 3.2, -18], [18, 3.2, -22], [22, .06, -16], [25.5, 0, 0], [15, 0, -1], [22, .06, 22], [22.5, 2.8, 16], [0, 1.26, 21], [-10, 0, 21], [-19, .06, 21.6], [-17, 3.2, 15.5], [-25, 0, 6], [-14, 0, 8.6], [8.8, 0, 14.5], [0, 0, -24], [-9, 0, -23], [9, 0, -23]].forEach(p => m.spawn(...p));
  [[-19, 3.2, -17], [18, 3.2, -16], [22.5, 2.8, 22], [-20.5, 3.2, 20], [0, .04, 14.5], [-20.5, .03, 2.4], [20.4, 0, 2.6], [0, 0, -21.5]].forEach(p => m.medkit(...p));
  return m;
}

function porto() {
  const m = new Builder('porto', 'Porto Vecchio', 30, { sky: 'tramonto', fog: [0xf0b98a, .0062], sun: { dir: [.62, .42, .52], c: [1, .74, .46], w: 5.2 }, amb: [.42, .52, .70], weather: 'gabbiani', sea: -1.1, apron: { t: 'cemento', s: 5, c: 0xb9ab97, rects: [[-46, -34, -30.8, 20], [30.8, -34, 46, 20]] } });
  m.box(-30, -1.6, -30, 30, 0, 22, 'cemento').bounds().clip(-30, 0, 21.8, -21.2, 30, 22.1).clip(-18.8, 0, 21.8, 14.8, 30, 22.1).clip(17.2, 0, 21.8, 30, 30, 22.1);
  // pescherecci ormeggiati
  m.prop('peschereccio', -20, -.9 + .75, 26, 90 * 0 + 0, 1, ['#2f6f8f', '#f0e6d2', '#c8452f'], false).clip(-21.7, -1, 22.1, -18.3, .55, 29.6).clip(-20.9, .55, 25.8, -19.1, 2.7, 27.6).clip(-21.9, .55, 22.2, -21.6, 30, 30).clip(-18.4, .55, 22.2, -18.1, 30, 30).ramp(-21, 0, 20.8, -19, .55, 22.1, '+z', 'asse');
  m.prop('peschereccio', 16, -.9 + .75, 26, 0, 1, ['#c8452f', '#f0e6d2', '#2f6f8f'], false).clip(14.3, -1, 22.1, 17.7, .55, 29.6).clip(15.1, .55, 25.8, 16.9, 2.7, 27.6).clip(14.1, .55, 22.2, 14.4, 30, 30).clip(17.6, .55, 22.2, 17.9, 30, 30).ramp(15, 0, 20.8, 17, .55, 22.1, '+z', 'asse');
  for (let x = -26; x < 28; x += 6) if (Math.abs(x + 20) > 2.5 && Math.abs(x - 16) > 2.5) m.prop('bitta', x, 0, 21.2);
  m.deco(-30, -.02, 20.4, 30, .03, 20.7, 'giallo').deco(-30, 0, 21.7, 30, .12, 22, 'pietra');
  // portici a nord con terrazza
  const xs = [-28, -23.4, -18.8, -14.2, -9.6, -5, -.4, 4.2, 8.8, 13.4];
  m.box(-30, 3.2, -26, 14, 3.5, -20.6, 'piastrelle').box(-30, 0, -30, 14, 3.2, -26, 'crema'); for (const x of xs) m.box(x - .35, 0, -21.3, x + .35, 3.2, -20.6, 'crema').deco(x - .45, 2.85, -21.4, x + .45, 3.2, -20.52, 'pietra').deco(x - .45, 0, -21.4, x + .45, .3, -20.52, 'pietra');
  m.box(-30, 3.5, -20.95, -26.6, 4.35, -20.6, 'crema').box(-24.2, 3.5, -20.95, 1.8, 4.35, -20.6, 'crema').box(4.2, 3.5, -20.95, 14, 4.35, -20.6, 'crema').box(13.65, 3.5, -26, 14, 4.35, -20.95, 'crema').ramp(-26.6, 0, -20.6, -24.2, 3.5, -14.8, '-z', 'pietra', { stairs: 1 }).ramp(1.8, 0, -20.6, 4.2, 3.5, -14.8, '-z', 'pietra', { stairs: 1 });
  [['rosa', -30, -21, 11], ['giallo', -21, -11.5, 13], ['celeste', -11.5, -3, 10.4], ['crema', -3, 5, 12.4], ['rosso', 5, 14, 10.8]].forEach(([c, a, b, h]) => { m.box(a, 3.5, -30, b, h, -26, c).deco(a - .1, h, -30.2, b + .1, h + .25, -25.6, 'tegole'); for (let y = 4.6; y < h - 1.8; y += 3) for (let x = a + 1.5; x < b - 1; x += 2.7) m.prop('finestra', x, y, -26, 0, 1, [['#2f6b57', '#7a3b2a', '#2f5d7c'][Math.floor(x + 40) % 3]], false); });
  for (let i = 0; i < 9; i++) { const x = -25.7 + 4.6 * i; if (i % 2) m.prop('finestra', x, .9, -26, 0, 1.1, ['#2f6b57'], false); else m.prop('portone', x, 0, -26, 0, 1, ['#6b3a25'], false); }
  m.prop('tavolo', -16.5, 0, -24.4).prop('botte', -8, 0, -25).prop('botte', -7.1, 0, -25.2).prop('cassa', 6.4, 0, -25).prop('vaso', -11.8, 3.5, -21.6).prop('vaso', -2.6, 3.5, -21.6).prop('ombrellone', -18, 3.5, -23.5, 0, 1, ['#c8452f', '#f3ead8']).prop('tavolo', -18, 3.5, -23.5, 0, .8).prop('ombrellone', 8.6, 3.5, -23.5, 0, 1, ['#2f6f8f', '#f3ead8']).prop('tavolo', 8.6, 3.5, -23.5, 0, .8).prop('cassa', -5.6, 3.5, -23.4).prop('vaso', 12.8, 3.5, -25);
  // magazzino ovest
  m.house(-29, -13, -15, 11, 6.4, [{ e: [['g', -8], ['g', 5], ['b', -1.5, 3]], n: [['g', -20]], s: [['g', -20], ['b', -26.4, 3]] }], 'mattoni', null, { floor: 'cemento' }).slab(-28.7, -12.7, -15.3, 10.7, 6.4, .25, 'lamiera').box(-28.7, 2.8, -12.7, -24.2, 3, 10.7, 'lamiera').box(-24.2, 2.8, -4.2, -15.3, 3, -.2, 'lamiera');
  m.ramp(-24.2, .06, 1.6, -18.6, 3, 3.4, '-x', 'lamierablu', { stairs: 1 }).rail('z', -24.15, -12.7, -4.2, 3, 'lamierablu').rail('z', -24.15, -.2, 1.5, 3, 'lamierablu').rail('z', -24.15, 3.5, 10.7, 3, 'lamierablu').rail('x', -4.15, -24.2, -15.3, 3, 'lamierablu').rail('x', -.25, -24.2, -15.3, 3, 'lamierablu'); for (const [x, z] of [[-24.4, -8], [-24.4, 7], [-17, -4], [-17, -.4]]) m.box(x - .15, 0, z - .15, x + .15, 2.8, z + .15, 'lamierablu');
  m.prop('scaffale', -28.2, .06, -9, 90).prop('scaffale', -28.2, .06, -5, 90).prop('scaffale', -28.2, .06, 5, 90).prop('muletto', -20.5, .06, -8.6, 90, 1, ['#e0a020', '#2b2b30']).prop('cassa', -17.4, .06, -11.4).prop('cassa', -18.7, .06, -11.5).prop('cassa', -18, 1.26, -11.4, 0, .9).prop('cassa', -17, .06, 9.2, 0, 1.1).prop('bidone', -22.6, .06, 9.4, 0, 1, ['#2f6f8f']).prop('bidone', -23.3, .06, 9, 0, 1, ['#c8452f']).prop('cassa', -27, 3, 9, 0, 1).prop('cassa', -27.4, 3, -11, 0, 1).prop('pallet', -21, .06, 7).light(-20, 5.6, -7, [1, .85, .6], 120, .3).light(-20, 5.6, 6, [1, .85, .6], 120, .3).light(-26, 2.4, -2, [1, .85, .6], 40, .2);
  // container
  const C = (x, y, z, r, c) => m.prop('container', x, y, z, r, 1, [c]); const [ro, bl, ve, gi, bi] = ['#b8402c', '#2b6384', '#3f7d62', '#d99a2b', '#d8d2c4'];
  C(-6, 0, -9, 0, ro); C(-5, 2.6, -9.05, 0, bl); C(4.6, 0, -7, 90, ve); C(11.5, 0, -13.5, 0, gi); C(9.8, 0, 2.6, 90, bl); C(9.8, 2.6, 3.4, 90, ro); C(-4, 0, 5.6, 0, gi); C(-9.6, 0, 14, 90, bi); C(1.6, 0, 13.6, 0, ro); C(1, 2.6, 13.6, 0, ve); C(18.8, 0, -7, 0, bi); C(20, 2.6, -7, 0, gi); C(4.6, 0, -.6, 90, bi);
  m.ramp(-12.8, 0, -9.9, -9.05, 2.6, -8.1, '+x', 'asse').ramp(12.3, 0, -8.1, 15.75, 2.6, -6.3, '+x', 'asse').box(-7.6, 2.45, -.9 - 2.2, -6, 2.6, 4.4, 'asse', { solid: true }).ramp(-.95, 0, 5, 3, 2.6, 6.6, '-x', 'asse').box(-8.2, 2.45, -7.78, -6.6, 2.6, -3.1, 'asse').box(5.82, 2.45, -2, 8.58, 2.6, -.4, 'asse').ramp(8.6, 0, 5.7, 11, 2.6, 9.6, '-z', 'asse').ramp(-8.35, 0, 12.8, -4.6, 2.6, 14.4, '-x', 'asse');
  // gru
  m.prop('gru', 12.6, 0, 17.2, 0, 1, ['#d9862b', '#3a3f46'], false); for (const [a, b] of [[-1.7, -1.7], [1.7, -1.7], [-1.7, 1.7], [1.7, 1.7]]) m.clip(12.6 + a - .22, 0, 17.2 + b - .22, 12.6 + a + .22, 7, 17.2 + b + .22);
  // ufficio del porto a est
  m.house(19, 4, 29, 16, 3.2, [{ w: [['d', 10], ['w', 6.4], ['w', 13.6]], n: [['d', 24]], s: [['w', 22], ['w', 26]] }, { w: [['d', 10], ['w', 6.4], ['w', 13.6]], n: [['w', 22], ['w', 26]], s: [['d', 24]] }], 'celeste', 'crema', { floor: 'piastrelle' }).slab(19.3, 4.3, 28.7, 15.7, 3.2, .22, 'legno', [27.1, 5.2, 28.7, 10.4]).ramp(27.1, .06, 5.2, 28.7, 3.2, 10.4, '+z', 'legno', { stairs: 1 }).rail('z', 27.05, 5.2, 10.3, 3.2).slab(19.3, 4.3, 28.7, 15.7, 6.4, .22, 'crema').gable(19, 4, 29, 16, 6.4, 2.2, 'z', 'tegole');
  m.box(17.2, 2.98, 7.4, 19, 3.2, 12.6, 'crema').rail('z', 17.3, 7.4, 12.6, 3.2, 'crema').rail('x', 7.48, 17.3, 19, 3.2, 'crema').rail('x', 12.52, 17.3, 19, 3.2, 'crema').box(22, 2.98, 16, 26, 3.2, 18, 'crema').rail('x', 17.9, 22, 26, 3.2, 'crema').rail('z', 22.08, 16, 17.9, 3.2, 'crema').ramp(26, 0, 16.2, 30, 3.2, 17.9, '-x', 'pietra', { stairs: 1 });
  m.prop('tavolo', 23, .06, 12.6).prop('scaffale', 20, .06, 5, 0).prop('tavolo', 22, 3.2, 6.6).prop('scaffale', 28.2, 3.2, 13.8, 90).prop('cassa', 20.4, 3.2, 14.8, 0, .9).light(24, 2.6, 10, [1, .85, .6], 60).light(24, 5.8, 10, [1, .85, .6], 60);
  // faro
  m.box(18, 0, -28, 30, 1.2, -17, 'pietra').prop('faro', 24.5, 1.2, -23, 0, 1, ['#f0ece2', '#b8402c']).ramp(18.8, 0, -17, 21.4, 1.2, -14.6, '-z', 'pietra', { stairs: 1 }).box(18, 1.2, -28, 18.4, 2.1, -17, 'pietra').box(22, 1.2, -17.4, 30, 2.1, -17, 'pietra').prop('cassa', 28.4, 1.2, -18.6).prop('roccia', 19.6, 1.2, -26.4, 0, .9).box(14, 0, -30, 18, 4.5, -26, 'pietra').ramp(14, 0, -26, 18, 1.2, -23.4, '-z', 'pietra').box(14, 0, -28, 18, 1.2, -26, 'pietra');
  // muraglione sui lati e dietro il faro: senza, nei passaggi dietro le case si vede oltre il bordo
  for (const a of [[-30.8, -30.8, -30, 22], [30, -30.8, 30.8, 22], [14, -30.8, 30, -30]]) m.box(a[0], -1.6, a[1], a[2], 3.4, a[3], 'pietra').deco(a[0] - .08, 3.4, a[1] - .08, a[2] + .08, 3.56, a[3] + .08, 'cemento');
  // dettagli
  [[15.6, 0, -18.4], [-13.2, 0, -16.6], [28.2, 0, 1], [28, 0, -11.6], [-12.4, 0, 19]].forEach(([x, y, z], i) => m.prop('palma', x, y, z, i * 70, 1 + (i % 2) * .15)); [[-2, 0, -15.8, 1], [.2, 0, -13, 1], [15.4, 0, 8.6, 1], [14, 0, -2.6, 1.1], [-12.6, 0, 1.6, 1], [22.6, 0, -1.4, 1], [22.6, 1.2, -1.4, .85], [6.4, 0, 18.6, 1], [-1.6, 0, -.6, 1.1]].forEach(([x, y, z, s]) => m.prop('cassa', x, y, z, 0, s)); [[-12.8, -5], [-12.9, -4.2], [15, 1.6], [6.9, 9.6], [-3.2, 18.8], [24.6, -3.4], [25.3, -3.2]].forEach(([x, z], i) => m.prop('bidone', x, 0, z, 0, 1, [[bl, ro, gi][i % 3]])); m.prop('pallet', -12.4, 0, 12).prop('pallet', 19, 0, 19.6).prop('muletto', -6.4, 0, 18.4, 60, 1, ['#e0a020', '#2b2b30']).prop('vaso', 17.6, 0, 6.4).prop('vaso', 17.6, 0, 13.7).prop('ombrellone', 27.4, 0, -6.6, 0, 1.1, ['#d99a2b', '#f3ead8']).prop('panchina', 27.4, 0, -8.4);
  // esterno: colline e barche
  [[-48, -52, 1.8], [-10, -62, 2.2], [30, -56, 2], [62, -34, 1.7], [66, 2, 1.6], [-64, -20, 1.9], [-66, 14, 1.5]].forEach(([x, z, s], i) => m.prop('collina', x * 1.8, -3, z * 1.8, i * 60, s * 1.15, null, false)); [[-36, -12, 1, 'rosa'], [-37, 2, 0], [36, -22, 1], [37, -6, 0], [37, 10, 2]].forEach(([x, z, k], i) => m.prop('casetta', x, 0, z, x < 0 ? 90 : 270, 1.3, [['#e8a07e', '#ecc071', '#8fb9c0'][k], '#b5573f', 'sole'], false)); m.prop('vela', -4, -.9, 62, 40, 1.4, ['#f3ead8', '#7a3b2a'], false).prop('vela', 34, -.9, 78, 100, 1.6, ['#d9862b', '#2b2b30'], false).prop('vela', -46, -.9, 70, 10, 1.5, ['#c8452f', '#f0e6d2'], false);
  [[-22, .06, -10], [-26.5, 3, -7], [-20, .06, 8], [-28, 0, 15], [-20, .6, 24.4], [-14, 0, -18.5], [-22, 0, -24], [0, 0, -23], [10, 3.5, -22], [-20, 3.5, -22], [9, 0, -18.2], [25, 0, -13], [28.4, 1.2, -26.6], [16, .6, 24.4], [23, .06, 8], [24, 3.2, 13], [27.5, 0, 20], [-1, 0, 18], [1, 0, -3.6], [14.6, 0, 11.6]].forEach(p => m.spawn(...p));
  [[-26.5, 3, 5], [-8.6, 2.6, -9], [22, 3.2, 10], [-9, 3.5, -23.4], [-9.6, 2.6, 14], [27, 1.2, -20], [0, 0, 1.6], [-20, 0, 18]].forEach(p => m.medkit(...p));
  return m;
}
export const MAPS = { borgo, porto, ...maps2(Builder) };
// nome e descrizione mostrati nei menu
export const MAPN = {
  borgo: ['Borgo di Natale', 'Neve, mercatini, tetti ghiacciati'], porto: ['Porto Vecchio', 'Container, gru e tramonto'], caserma: ['Caserma Civetta', 'Uffici, celle e torre dell’orologio'], rocca: ['Rocca Brina', 'Torri, camminamenti e laghi gelati'], serra: ['Serra Zero', 'Laboratori e funghi giganti'],
  villa: ['Villa Girasole', 'Piscina, balconi e giardino'], fabbrica: ['Fabbrica di Panettoni', 'Forni, nastri e ballatoi'], arena: ['Arena Coriandoli', 'Tendoni, gradinate e podio'], lido: ['Lido Luna', 'Giostra e luci sul mare']
};
