// Personaggio modulare: unisce i pezzi in una sola mesh, applica le proporzioni e lo anima via IK.
import * as THREE from 'three';
import { A, piece } from './assets.js';
import { lookMaterial, paintVerts } from './look.js';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), Q = () => new THREE.Quaternion(), clamp = (x, a, b) => Math.min(b, Math.max(a, x)), lerp = (a, b, t) => a + (b - a) * t;
const HEADGEAR = new Set(['head', 'ears', 'eyes', 'brows', 'mouth', 'beard']);
export const SLOTS = ['head', 'ears', 'eyes', 'brows', 'mouth', 'beard', 'hair', 'hat', 'face', 'torso', 'legs', 'shoes', 'gloves', 'shoulders', 'back', 'tail'];
const D = .70710678;
/** proporzioni da pupazzetto a blocchi: moltiplicano quelle scelte dal giocatore */
const BASE = { legs: .82, torso: .92, head: 1.06, neck: .42 }, HEIGHT = 1.09;
/** posizioni e scale delle ossa per le proporzioni scelte */
function proportions(b) {
  const B = A.chars.bones, n = B.length, S = [], P = [], g = k => (b[k] ?? 1) * (BASE[k] || 1), bu = g('build'), T = (x, y, z) => [x, y, z];
  B.forEach(([name, par, p], i) => {
    const k = name.replace(/[LR]$/, ''); let s;
    if (k === 'hips') s = T(bu, 1, bu); else if (k === 'spine') s = T(bu, g('torso'), bu); else if (k === 'chest') s = T(bu * .5 + .5, g('torso'), bu); else if (k === 'clav') s = T(1, 1, 1); else if (k === 'neck') s = T(.6 + .4 * bu, g('neck'), .6 + .4 * bu); else if (k === 'head' || k === 'hairb') s = T(g('head'), g('head'), g('head'));
    else if (k === 'uarm' || k === 'farm') s = { t: bu * g('arms'), l: g('armLen') }; else if (k === 'hand') s = T(g('hands'), g('hands'), g('hands')); else if (k === 'uleg' || k === 'lleg') s = T(bu * g('thighs'), g('legs'), bu * g('thighs')); else if (k === 'foot') s = T(g('feet'), g('feet'), g('feet'));
    else if (k.startsWith('tail')) s = T(g('tail'), g('tail'), g('tail')); else if (k === 'wing') s = T(g('wings'), g('wings'), g('wings')); else s = T(1, g('legs'), 1);
    S.push(s);
    if (par < 0) { P.push([p[0], 0, p[2]]); return; }
    const o = [p[0] - B[par][2][0], p[1] - B[par][2][1], p[2] - B[par][2][2]], q = scale(S[par], o, name); if (k === 'clav') q[0] *= g('shoulders'); if (k === 'uarm') q[0] += (g('shoulders') - 1) * .13 * Math.sign(q[0]) + (bu - 1) * .05 * Math.sign(q[0]); if (k === 'uleg') q[0] *= .6 + .4 * g('hips'); P.push([P[par][0] + q[0], P[par][1] + q[1], P[par][2] + q[2]]);
  });
  const leg = Math.abs(P[14][1] - P[13][1]) + Math.abs(P[15][1] - P[14][1]), foot = .085 * g('feet'), dy = foot - P[15][1]; P.forEach(p => p[1] += dy); return { S, P, leg, foot };
}
function scale(s, o, name) { if (s.l === undefined) return [o[0] * s[0], o[1] * s[1], o[2] * s[2]]; const sg = /R$/.test(name) ? -1 : 1, a = (o[0] * sg - o[1]) * D, x = o[0] - a * D * sg, y = o[1] + a * D; return [x * s.t + a * D * sg * s.l, y * s.t - a * D * s.l, o[2] * s.t]; }
const E = { eye: [.0467, 1.690], mouth: [0, 1.6264], ear: [.1186, 1.689, -.005], z: -.0046 };
/** pezzi effettivi per una configurazione */
export function partsOf(cfg) {
  const out = [['body', 'body']], P = A.chars.pieces, has = (s, v) => v && v !== 'no' && P[s + '_' + v], hd = P['head_' + cfg.head] || {}, hat = has('hat', cfg.hat) || {}, fc = has('face', cfg.face) || {};
  for (const s of SLOTS) {
    const v = s === 'hair' ? cfg.hairPiece : cfg[s]; if (!has(s, v)) continue; if ((s === 'eyes' || s === 'brows') && hd.noeyes) continue; if ((s === 'mouth' || s === 'beard') && cfg.head !== 'umano') continue; if (s === 'brows' && cfg.head !== 'umano') continue; if (s === 'ears' && /umane|elfo/.test(v) && (hd.noears || hd.noeyes || hat.hideears)) continue;
    if (hat.hideface && (s === 'beard' || s === 'mouth' || s === 'face')) continue; if (fc.hidebeard && (s === 'beard' || s === 'mouth')) continue; if (s === 'hair' && hd.noears && cfg.head === 'pupazzo') continue; out.push([s, s + '_' + v]);
  } return out;
}
export function buildGeometry(cfg, armsOnly = false) {
  const H = A.chars, B = H.bones, { S, P, leg, foot } = proportions(cfg.body || {}), parts = partsOf(cfg).filter(([s]) => !armsOnly || /body|torso|gloves|shoulders/.test(s)).map(([s, n]) => [s, piece('chars', n)]), cov = new Set(); let nv = 0, ni = 0;
  for (const [, d] of parts) { nv += d.n; ni += d.idx.length; for (const c of d.meta.covers || []) cov.add(c); }
  const pos = new Float32Array(nv * 3), bind = new Float32Array(nv * 3), nor = new Int8Array(nv * 3), jo = new Uint8Array(nv * 4), we = new Uint8Array(nv * 4), idx = new (nv > 65535 ? Uint32Array : Uint16Array)(ni), out = { col: new Float32Array(nv * 3), col2: new Float32Array(nv * 3), aux: new Float32Array(nv * 4) };
  const b = cfg.body || {}, gv = k => b[k] ?? 1, wa = gv('waist'), hp = gv('hips'), ch = gv('chest'), be = gv('belly') - 1, hat = cfg.hat && cfg.hat !== 'no' && H.pieces['hat_' + cfg.hat], sq = hat && hat.squash ? (hat.squash - 1.55) * 1.14 + 1.55 : 9, HB = B.findIndex(x => x[0] === 'head'), f = cfg.face3 || {}, armB = new Set(B.map((x, i) => /arm|hand/.test(x[0]) ? i : -1)); let o = 0, k = 0;
  for (const [slot, d] of parts) {
    const sc = d.scale, face = HEADGEAR.has(slot), hr = slot === 'hair', tr = /body|torso|legs/.test(slot) || slot === 'back';
    for (let i = 0; i < d.n; i++) {
      let x = d.pos[i * 3] * sc, y = d.pos[i * 3 + 1] * sc, z = d.pos[i * 3 + 2] * sc; const v = o + i, v3 = v * 3; bind[v3] = x; bind[v3 + 1] = y; bind[v3 + 2] = z;
      if (slot === 'legs' && y > .935) { const k = 1 - .07 * Math.min(1, (y - .935) / .012); x *= k; z *= k; } // la vita dei pantaloni resta sotto la maglia
      if (tr && y > .7 && y < 1.5) { let aw = 0; for (let j = 0; j < 4; j++) if (armB.has(d.jo[i * 4 + j])) aw += d.we[i * 4 + j]; aw = 1 - aw / 255; if (aw > 0) { const G = (c, w) => Math.exp(-(((y - c) / w) ** 2)), m = 1 + ((wa - 1) * G(1.10, .10) + (hp - 1) * G(.93, .11) + (ch - 1) * .5 * G(1.30, .10)) * aw; x *= m; z *= m; if (z > 0) z += (be * .16 * G(1.07, .11) + (ch - 1) * .07 * G(1.32, .07) * Math.exp(-(((Math.abs(x) - .075) / .07) ** 2))) * aw * Math.min(1, z / .08); } }
      if (face) {
        const sx = x < 0 ? -1 : 1, flat = slot === 'eyes' || slot === 'brows' || slot === 'mouth', r0 = Math.hypot(x, z - E.z), size = (c, k) => { x = c[0] * sx + (x - c[0] * sx) * k; y = c[1] + (y - c[1]) * k; };
        if (slot === 'eyes') { if (f.eye) size(E.eye, 1 + f.eye * .35); y += (f.eyeY || 0) * .012; x += sx * (f.eyeGap || 0) * .012; } if (slot === 'brows') { y += (f.brow || 0) * .012 + (f.eyeY || 0) * .012; x += sx * (f.eyeGap || 0) * .012; } if (slot === 'mouth' && f.mouth) size(E.mouth, 1 + f.mouth * .4);
        if (flat) { const k = r0 / Math.hypot(x, z - E.z); x *= k; z = E.z + (z - E.z) * k; } // i disegni restano incollati al cilindro
        if (f.ears && slot === 'ears') { const s = 1 + f.ears * .6; x = E.ear[0] * sx + (x - E.ear[0] * sx) * s; y = E.ear[1] + (y - E.ear[1]) * s; z = E.ear[2] + (z - E.ear[2]) * s; }
      }
      if (hr) { const vol = b.hairVol ?? 1; if (vol !== 1) { x *= vol; z = (z + .02) * vol - .02; y = 1.70 + (y - 1.70) * vol; } if (y > sq - .03) { const cx = x, cy = y - 1.712, cz = z + .018, r = Math.hypot(cx / 1, cy / 1.1, cz / 1.14), m = .1150, t = clamp((y - sq + .03) / .03, 0, 1); if (r > m) { const s = lerp(1, m / r, t); x = cx * s; y = 1.712 + cy * s; z = cz * s - .018; } } }
      if (slot === 'hat' || slot === 'face') { const s = b[slot === 'hat' ? 'hatSize' : 'faceSize'] ?? 1; if (s !== 1) { const cy = slot === 'hat' ? 1.76 : 1.67, cz = slot === 'hat' ? -.01 : .05; x *= s; y = cy + (y - cy) * s; z = cz + (z - cz) * s; } }
      let X = 0, Y = 0, Z = 0, W = 0; for (let j = 0; j < 4; j++) { const w = d.we[i * 4 + j]; if (!w) continue; const bi = d.jo[i * 4 + j], c = B[bi][2], q = scale(S[bi], [x - c[0], y - c[1], z - c[2]], B[bi][0]); X += w * (P[bi][0] + q[0]); Y += w * (P[bi][1] + q[1]); Z += w * (P[bi][2] + q[2]); W += w; }
      pos[v3] = X / W; pos[v3 + 1] = Y / W; pos[v3 + 2] = Z / W; nor[v3] = d.nor[i * 3]; nor[v3 + 1] = d.nor[i * 3 + 1]; nor[v3 + 2] = d.nor[i * 3 + 2];
    }
    jo.set(d.jo, o * 4); we.set(d.we, o * 4); const st = cfg.style[slot] || { a: '#888', b: '#444', c: '#c93' }; paintVerts(out, o, d, H.zones, st, cfg, slot === 'head' && cfg.paint ? 29 + cfg.paint : slot === 'body' ? cfg.tattoo || 0 : 0);
    if (slot === 'body' && cfg.tattoo) for (let i = 0; i < d.n; i++) if (d.reg[i] === 0) out.aux[(o + i) * 4 + 3] = 0;
    for (let i = 0; i < d.idx.length; i += 3) {
      const a = d.idx[i], q = d.idx[i + 1], c = d.idx[i + 2]; if (slot === 'body' && cov.has(d.reg[a]) && cov.has(d.reg[q]) && cov.has(d.reg[c])) continue;
      if (armsOnly) { let w = 0; for (let j = 0; j < 4; j++) if (armB.has(d.jo[a * 4 + j])) w += d.we[a * 4 + j]; if (w < 150) continue; } idx[k++] = o + a; idx[k++] = o + q; idx[k++] = o + c;
    } o += d.n;
  }
  const g = new THREE.BufferGeometry(), at = (n, a, s, nn = false) => g.setAttribute(n, new THREE.BufferAttribute(a, s, nn)); at('position', pos, 3); at('aBind', bind, 3); at('normal', nor, 3, true); at('color', out.col, 3); at('aCol2', out.col2, 3); at('aAux', out.aux, 4); at('skinIndex', jo, 4); at('skinWeight', we, 4, true); g.setIndex(new THREE.BufferAttribute(idx.subarray(0, k), 1)); g.boundingSphere = new THREE.Sphere(V(0, 1, 0), 2);
  return { g, P, leg, foot };
}
const X_ = V(1, 0, 0), Y_ = V(0, 1, 0), Z_ = V(0, 0, 1), m4 = new THREE.Matrix4(), t1 = V(), t2 = V(), t3 = V(), t4 = V(), t5 = V(), qa = Q(), qb = Q(), qc = Q();
function basis(d, n, out) { t5.crossVectors(d, n).normalize(); t4.crossVectors(t5, d).normalize(); m4.makeBasis(d, t4, t5); return out.setFromRotationMatrix(m4); }
const rest = (d, n) => basis(d.normalize(), n, Q()).invert();
const DL = V(D, -D, 0), DR = V(-D, -D, 0), RA = { L: rest(DL.clone(), t1.crossVectors(DL, Z_).clone()), R: rest(DR.clone(), t1.crossVectors(DR, Z_).clone()) }, RL = rest(V(0, -1, 0), X_), RH = { L: rest(DL.clone(), Z_), R: rest(DR.clone(), Z_) };
const e_ = new THREE.Euler(0, 0, 0, 'YXZ');
export class Rig {
  constructor(cfg, armsOnly = false) { this.root = new THREE.Group(); this.arms = armsOnly; this.mat = lookMaterial(); this.ph = Math.random() * 6; this.sp = { cape: 0, capeV: 0, tail: 0, tailV: 0, side: 0 }; this.t = Math.random() * 9; this.sw = 0; this.air = 0; this.sl = 0; this.mv = V(); this.set(cfg); }
  set(cfg) {
    if (this.arms) { const b = cfg.body || {}, m = (k, f) => (b[k] ?? 1) * f; cfg = { ...cfg, body: { ...b, build: 1, shoulders: .55, arms: m('arms', .62), armLen: 1.3, hands: m('hands', .74) } }; } // in prima persona braccia più snelle e spalle vicine, per non coprire lo schermo
    this.cfg = cfg; const r = buildGeometry(cfg, this.arms), B = A.chars.bones; this.P = r.P.map(p => V(...p)); this.leg = r.leg; this.foot = r.foot; this.scale = this.arms ? 1 : (cfg.body?.height ?? 1) * HEIGHT; this.root.scale.setScalar(this.scale);
    if (this.mesh) { this.root.remove(this.mesh); this.mesh.geometry.dispose(); this.mesh.skeleton.dispose(); }
    const bones = this.bones = B.map(() => new THREE.Bone()); B.forEach(([, p], i) => { bones[i].position.copy(this.P[i]); if (p >= 0) { bones[p].add(bones[i]); bones[i].position.sub(this.P[p]); } }); this.off = bones.map(b => b.position.clone()); this.par = B.map(b => b[1]); this.id = {}; B.forEach((b, i) => this.id[b[0]] = i); this.wq = bones.map(Q); this.wp = bones.map(() => V());
    const inv = this.P.map(p => new THREE.Matrix4().makeTranslation(-p.x, -p.y, -p.z)), m = this.mesh = new THREE.SkinnedMesh(r.g, this.mat); m.frustumCulled = !this.arms; m.add(bones[0]); m.bind(new THREE.Skeleton(bones, inv), new THREE.Matrix4()); m.boundingSphere = new THREE.Sphere(V(0, 1, 0), 2.2); this.root.add(m);
    const I = this.id, l = (a, b) => this.P[I[a]].distanceTo(this.P[I[b]]); this.L = { ua: l('uarmL', 'farmL'), fa: l('farmL', 'handL'), ul: l('ulegL', 'llegL'), ll: l('llegL', 'footL') }; this.hand = cfg.body?.hands ?? 1; this.hipY = this.P[I.hips].y; this.up = this.P[I.uarmL].y / 1.415; this.wide = Math.max(1, this.P[I.uarmL].x / .235);
  }
  w(n, q) { const i = this.id[n]; this.wq[i].copy(q); this.place(i); } // orientamento mondo
  place(i) { const p = this.par[i]; if (p >= 0) this.wp[i].copy(this.off[i]).applyQuaternion(this.wq[p]).add(this.wp[p]); }
  rel(n, q) { const i = this.id[n], p = this.par[i]; this.wq[i].copy(this.wq[p]).multiply(q); this.place(i); }
  limb(a, b, end, target, pole, l1, l2, R) {
    const A0 = this.wp[this.id[a]]; t1.subVectors(target, A0); let d = t1.length(); const m = (l1 + l2) * .999; d = clamp(d, Math.abs(l1 - l2) + .02, m); t1.normalize(); t2.copy(pole).addScaledVector(t1, -pole.dot(t1)).normalize();
    const c = (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), s = Math.sqrt(Math.max(0, 1 - c * c)); t3.crossVectors(t2, t1).normalize(); const u = V().copy(t1).multiplyScalar(c).addScaledVector(t2, s), k = V().copy(A0).addScaledVector(u, l1), h = V().copy(A0).addScaledVector(t1, d), lo = h.clone().sub(k).normalize(), n = t3.clone();
    this.w(a, basis(u, n, qa).multiply(R)); this.w(b, basis(lo, n, qa).multiply(R)); this.place(this.id[end]);
  }
  /** mano destra/sinistra sull'arma: M = matrice arma (spazio radice) */
  grip(side, pos, dir, thumb) { const L = side === 'L', dn = t1.copy(dir).normalize(), th = t2.copy(thumb); basis(dn, th, qb).multiply(RH[side]); const q = qb.clone(), n = V(L ? -D : D, -D, 0).applyQuaternion(q), w = V().copy(pos).addScaledVector(dn.clone(), -.088 * this.hand).addScaledVector(n, -.036 * this.hand); const pole = V(L ? .55 : -.55, -.8, -.35); if (this.pole) pole.applyQuaternion(this.pole); this.limb('uarm' + side, 'farm' + side, 'hand' + side, w, pole, this.L.ua, this.L.fa, RA[side]); this.w('hand' + side, q); }
  holdWeapon(wp, wq, W, left = 1) { // wp,wq: posizione/orientamento arma in spazio radice
    const f = V(0, 0, 1).applyQuaternion(wq), u = V(0, 1, 0).applyQuaternion(wq), x = V(1, 0, 0).applyQuaternion(wq);
    if (W.melee || W.util) { this.grip('R', wp, x.clone().multiplyScalar(.75).addScaledVector(f, .65), u); } else this.grip('R', wp, f.clone().addScaledVector(x, .12), u.clone().addScaledVector(f, -.18));
    if (W.fore && left > .5) { const p = V(...W.fore).applyQuaternion(wq).add(wp); if (W.pistol) this.grip('L', p.addScaledVector(x, .012), f.clone().addScaledVector(x, -.55), u); else this.grip('L', p, x.clone().multiplyScalar(-1).addScaledVector(f, .45).addScaledVector(u, W.vert ? 0 : .1), W.vert ? u : f.clone().addScaledVector(u, .1)); return true; } return false;
  }
  hang(side, ang = .22, fw = .1, bend = .35) { const s = side === 'L' ? 1 : -1, c = this.wq[this.id.chest], sh = this.wp[this.id['uarm' + side]], L = this.L.ua + this.L.fa; const p = V(s * Math.sin(ang) * L, -Math.cos(ang) * L * (1 - bend * .12), fw * L + bend * .10).applyQuaternion(c).add(sh); this.limb('uarm' + side, 'farm' + side, 'hand' + side, p, t3.set(s * .5, 0, -1).applyQuaternion(c).clone(), this.L.ua, this.L.fa, RA[side]); this.wq[this.id['hand' + side]].copy(this.wq[this.id['farm' + side]]); }
  flush() { for (let i = 0; i < this.bones.length; i++) { const p = this.par[i], b = this.bones[i]; if (p < 0) { b.position.copy(this.wp[i]); b.quaternion.copy(this.wq[i]); } else b.quaternion.copy(qa.copy(this.wq[p]).invert().multiply(this.wq[i])); } }
  /** s: {vx,vz (locali: vz avanti), vy, ground, slide, pitch, W, weapon(Object3D), kick, swing(0..1), reload(0..1), raise(0..1), dead(0..1), emote, look} */
  update(s, dt) {
    this.t += dt; const I = this.id, t = this.t, sp = Math.hypot(s.vx || 0, s.vz || 0) / this.scale, k = 1 - Math.exp(-dt * 12); this.sw = lerp(this.sw, Math.min(1, sp / 5), k); this.air = lerp(this.air, s.ground === false ? 1 : 0, 1 - Math.exp(-dt * 14)); this.sl = lerp(this.sl, s.slide ? 1 : 0, 1 - Math.exp(-dt * 14)); if (sp > .3) this.mv.lerp(t1.set((s.vx || 0) / sp / this.scale, 0, (s.vz || 0) / sp / this.scale), k);
    const r = this.sw, A_ = Math.min(.46, .10 + sp * .055) * (this.leg / .845), dead = s.dead || 0; this.ph += Math.min(sp * Math.PI / (2 * A_ + .02), 19) * dt * (sp > .3 ? 1 : 0); const e = s.emote ? EMOTES[s.emote](t, this) : null, bob = Math.sin(t * 1.9) * .006, H = this.hipY, back = this.mv.z < -.3 ? -1 : 1;
    // bacino
    let hy = H - .055 * r - .012 + Math.abs(Math.sin(this.ph)) * .05 * r + bob * (1 - r) - this.sl * (H - .36) + this.air * .02; const hx = Math.sin(t * .8) * .008 * (1 - r), tw = Math.atan2(this.mv.x * back, Math.max(.25, Math.abs(this.mv.z))) * .55 * r;
    const q = Q().setFromEuler(e_.set(.10 * r * this.mv.z - .55 * this.sl, tw + Math.sin(this.ph) * .10 * r, -this.mv.x * .05 * r)); this.wp[0].set(hx, hy, this.P[0].z - .05 * this.sl); if (e?.hip) { this.wp[0].add(e.hip); if (e.hr) q.multiply(qb.setFromEuler(e_.set(...e.hr))); } const turn = dead ? 0 : e?.spin || 0;
    if (dead) { const d = 1 - (1 - dead) ** 2; this.wp[0].y = lerp(hy, .14, d); this.wp[0].z -= .35 * d; q.multiply(qb.setFromEuler(e_.set(-1.45 * d, .3 * d, .15 * d))); } this.wq[0].copy(q);
    const pi = (s.pitch || 0) * (1 - dead), la = e ? 0 : 1; // pitch positivo = guarda su
    const yaw = -tw * .95 + (s.weapon && !s.W?.melee && la ? -.18 : 0), sx = e?.sp || [0, 0, 0];
    this.rel('spine', qa.setFromEuler(e_.set(-pi * .28 + .05 * r + .30 * this.sl + sx[0] * .5, yaw * .5 - Math.sin(this.ph) * .10 * r + sx[1] * .5, sx[2] * .5))); this.rel('chest', qa.setFromEuler(e_.set(-pi * .34 + .28 * this.sl + Math.sin(t * 1.9) * .012 + sx[0] * .5, yaw * .5 - Math.sin(this.ph) * .06 * r + sx[1] * .5, sx[2] * .5)));
    const hd = e?.hd || [0, 0, 0], lk = s.look || [0, 0]; qc.setFromEuler(e_.set(-pi * .85 + hd[0] - lk[1] - (dead ? 1.3 * dead : 0), hd[1] + lk[0], hd[2])); if (dead) qc.premultiply(q); this.rel('neck', Q()); this.wq[I.neck].slerp(qc, .5); this.place(I.head); this.w('head', qc);
    this.rel('clavL', qa.identity()); this.rel('clavR', qa.identity()); this.place(I.uarmL); this.place(I.uarmR);
    // gambe
    for (const S of ['L', 'R']) {
      const sg = S === 'L' ? 1 : -1; this.place(I['uleg' + S]); const hip = this.wp[I['uleg' + S]], ph = this.ph + (sg > 0 ? 0 : Math.PI), c = Math.cos(ph) * A_ * r, up = Math.max(0, Math.sin(ph) * -1), st = .5 + .5 * r; let pt = 0; const T = V(this.P[I['foot' + S]].x * (1.12 - .12 * r) + this.mv.x * c, this.foot + up * .20 * r * Math.min(1, sp / 4), .02 + this.mv.z * c + (1 - r) * sg * .022); pt = (up * .7 * (back > 0 ? 1 : .3) - Math.max(0, -Math.cos(ph)) * .3) * r;
      if (this.air > .01) { const a = this.air, u = s.vy > 0 ? 1 : .6; T.lerp(V(hip.x + sg * .03, hip.y - this.leg * (sg > 0 ? .62 : .82) * (1.1 - .15 * u), (sg > 0 ? .24 : -.14)), a); pt = lerp(pt, sg > 0 ? .2 : .7, a); }
      if (this.sl > .01) { T.lerp(sg > 0 ? V(.14, this.foot + .05, .74) : V(-.20, this.foot, .22), this.sl); pt = lerp(pt, sg > 0 ? -.5 : 0, this.sl); } if (e?.feet) { T.add(e.feet[sg > 0 ? 0 : 1]); }
      if (dead) { T.lerp(V(sg * .20, .10, .55 + sg * .08), dead); pt = lerp(pt, -.9, dead); } this.limb('uleg' + S, 'lleg' + S, 'foot' + S, T, t3.set(sg * .12, .0, 1).applyQuaternion(this.wq[0]).clone(), this.L.ul, this.L.ll, RL); this.w('foot' + S, qa.setFromEuler(e_.set(pt, (e?.toe ?? .12) * sg + tw * .4, 0)));
    }
    // braccia
    this.pole = null; const W = s.W; if (e || !s.weapon || dead > .15) { if (s.weapon) s.weapon.visible = false; for (const S of ['L', 'R']) { const g = e?.[S]; if (g && !dead) this.limb('uarm' + S, 'farm' + S, 'hand' + S, g.p.clone().multiply(t4.set(this.wide, this.up, 1)), g.pole || V(S === 'L' ? .6 : -.6, -.6, -.6), this.L.ua, this.L.fa, RA[S]), g.q ? this.w('hand' + S, g.q) : this.wq[I['hand' + S]].copy(this.wq[I['farm' + S]]); else this.hang(S, dead ? .9 : .20 + .04 * Math.sin(t * 1.3), (S === 'L' ? -1 : 1) * Math.cos(this.ph) * .5 * r, dead ? 0 : .5 + r); } }
    else {
      const w = this.weaponPose(s); s.weapon.visible = true; s.weapon.position.copy(w.p); s.weapon.quaternion.copy(w.q); if (!this.holdWeapon(w.p, w.q, W, s.reload ? this.magHand(s) : 1)) { if (s.reload && W.mag) this.reloadHand(s, w); else if (W.melee || W.util) { const p = V(.20, .02, .30).applyQuaternion(w.a).add(this.wp[I.chest]); this.limb('uarmL', 'farmL', 'handL', p, V(.7, -.6, -.3), this.L.ua, this.L.fa, RA.L); this.wq[I.handL].copy(this.wq[I.farmL]); } }
    }
    // parti morbide
    const S = this.sp, tgt = clamp((s.vz || 0) * .13 + Math.abs(s.vx || 0) * .04 - (s.vy || 0) * .07 + this.sl * .3, -.35, 1.35); S.capeV += ((tgt - S.cape) * 60 - S.capeV * 9) * dt; S.cape += S.capeV * dt; S.side = lerp(S.side, clamp(-(s.vx || 0) * .05 - (s.turn || 0) * .06, -.6, .6), 1 - Math.exp(-dt * 6)); const wv = Math.sin(t * 5 + 1) * .05 * (.4 + r);
    const cq = (a, b = 0) => qa.setFromEuler(e_.set(a, 0, b)); const cape = Math.max(-.04, S.cape); this.rel('cape0', cq(cape * .55 + wv * .4, S.side * .4)); this.rel('cape1', cq(cape * .3 + Math.sin(t * 4) * .05 * (.4 + r), S.side * .3)); this.rel('cape2', cq(cape * .2 + Math.sin(t * 4 - 1) * .08 * (.4 + r), S.side * .3)); this.rel('hairb', cq(clamp(cape * .5, -.1, .7) + wv * .5, S.side * .5));
    const ty = Math.sin(t * 2.1) * .22; this.rel('tail0', qa.setFromEuler(e_.set(-S.cape * .3 + .05, ty * .6 + S.side, 0))); this.rel('tail1', qa.setFromEuler(e_.set(-S.cape * .15, ty + S.side, 0))); this.rel('tail2', qa.setFromEuler(e_.set(.05, ty * 1.2 * Math.cos(t * 2.1 - .8) + S.side, 0)));
    const fl = this.air > .5 ? Math.sin(t * 17) * .55 : Math.sin(t * 1.7) * .07 - .05 - .18 * r; this.rel('wingL', qa.setFromEuler(e_.set(0, .1 + fl * .45, fl * .8))); this.rel('wingR', qa.setFromEuler(e_.set(0, -.1 - fl * .45, -fl * .8))); if (turn) { qa.setFromAxisAngle(Y_, turn); for (let i = 0; i < this.wq.length; i++) { this.wq[i].premultiply(qa); this.wp[i].applyQuaternion(qa); } } this.flush();
  }
  magHand(s) { return s.reload < .12 || s.reload > .88 ? 1 : 0; }
  reloadHand(s, w) { const k = s.reload, W = s.W, m = V(...W.mag).applyQuaternion(w.q).add(w.p), b = V(.18, -.22, .10).applyQuaternion(w.a || w.q).add(this.arms ? w.p : this.wp[this.id.chest]), f = k < .3 ? (k - .12) / .18 : k < .5 ? 1 - (k - .3) / .2 : k < .75 ? (k - .5) / .25 : 1, on = k < .3 ? 1 : 0; const p = b.lerp(m, on ? 1 - clamp((k - .22) / .1, 0, 1) : clamp((k - .5) / .22, 0, 1)); this.grip('L', p, V(-1, .3, .2).applyQuaternion(w.q), V(0, 0, 1).applyQuaternion(w.q)); }
  weaponPose(s) {
    const W = s.W, a = Q().setFromEuler(e_.set(-(s.pitch || 0), 0, 0)), c = this.wp[this.id.chest], sh = this.wp[this.id.uarmR], kick = s.kick || 0, r = this.sw; let o, q = Q(); const lower = 1 - (s.raise ?? 1), len = (this.L.ua + this.L.fa) / .53;
    if (W.melee) { o = V(-.25, .02, .30); const k = s.swing || 0; q.setFromEuler(e_.set(.45, .1, .15)); if (k > 0) swingPose(W, k, o, q); }
    else if (W.util) { o = V(-.22, .06, .30); const k = s.swing || 0; if (k > 0) { o.y += Math.sin(k * 3.1) * .28; o.z += k < .5 ? -.35 * k * 2 : (k - .5) * 1.1 - .35; } }
    else if (W.pistol) o = V(-.055, .13, .47); else if (W.shoulder) o = V(-.185, .11, .20); else o = V(-.125, .085, .335 + (W.short ? .05 : 0)); if (s.menu) { if (W.melee) q.setFromEuler(e_.set(.25, 0, .2)); else if (!W.util) { o = V(-.16, -.12, .25); q.setFromEuler(e_.set(W.pistol ? .7 : .42, .85, -.25)); if (W.pistol) o.set(-.15, -.12, .24); if (W.shoulder) { o.set(-.17, .10, .20); q.setFromEuler(e_.set(-.35, .1, 0)); } } }
    o.multiplyScalar(len); o.y += Math.sin(this.ph * 2) * .010 * r; o.z -= kick * .06; if (lower > 0) { o.y -= lower * .25; q.multiply(qb.setFromEuler(e_.set(lower * .9, 0, 0))); } if (s.reload) { const k = Math.sin(Math.min(1, s.reload * 1.02) * Math.PI); q.multiply(qb.setFromEuler(e_.set(-.35 * k, .15 * k, .45 * k))); } q.multiply(qb.setFromEuler(e_.set(-kick * .10, 0, 0)));
    const p = o.clone().applyQuaternion(a).add(t1.set(0, sh.y - .10, c.z)); return { p, q: a.clone().multiply(q), a };
  }
  dispose() { this.mesh.geometry.dispose(); this.mesh.skeleton.dispose(); this.mat.dispose(); }
}
export function swingPose(W, k, o, q, fp = 0) { // fendente: caricamento -> colpo -> ritorno
  const E_ = x => x * x * (3 - 2 * x), a = k < .25 ? E_(k / .25) : 1, b = k < .25 ? 0 : k < .55 ? E_((k - .25) / .3) : 1, c = k < .55 ? 0 : E_((k - .55) / .45), m = (x, y, z) => lerp(lerp(lerp(0, x, a), y, b), 0, c) + z * 0;
  if (W.stab) { o.z += m(-.12, .38, 0); o.x += m(-.04, .14, 0); q.multiply(qb.setFromEuler(e_.set(m(.2, 1.25, 0), 0, m(0, .15, 0)))); } else { o.x += m(-.12, .30, 0); o.y += m(.24, -.18, 0); o.z += m(-.08, .16, 0); q.multiply(qb.setFromEuler(e_.set(m(-.8, 1.35, 0), m(-.3, .9, 0), m(-.5, .8, 0)))); }
}
const P3 = (x, y, z, pole) => ({ p: V(x, y, z), pole });
export const EMOTES = {
  saluto: t => ({ R: P3(-.42 + Math.sin(t * 9) * .09, 1.78, .16, V(-1, -.4, -.1)), sp: [0, 0, .06], hd: [0, 0, -.10] }),
  ballo: t => { const s = Math.sin(t * 6.4), c = Math.sin(t * 12.8); return { hip: V(s * .08, -.05 + Math.abs(c) * -.035, 0), hr: [0, s * .25, s * .08], sp: [0, -s * .5, -s * .12], hd: [c * .06, s * .15, 0], L: P3(.30 - s * .22, 1.18 + s * .30, .30), R: P3(-.30 - s * .22, 1.18 - s * .30, .30), feet: [V(0, Math.max(0, s) * .09, 0), V(0, Math.max(0, -s) * .09, 0)] }; },
  muscoli: t => { const s = .5 + .5 * Math.sin(t * 3); return { L: P3(.40, 1.66 + s * .03, .02 + s * .05, V(1, .1, -.1)), R: P3(-.40, 1.66 + s * .03, .02 + s * .05, V(-1, .1, -.1)), sp: [-.10, Math.sin(t * 1.5) * .25, 0], hd: [-.05, Math.sin(t * 1.5) * .3, 0], hip: V(0, -.03 * s, 0) }; },
  inchino: t => { const s = Math.max(0, Math.sin(t * 1.6)); return { sp: [s * 1.1, 0, 0], hd: [s * .9, 0, 0], hip: V(0, -.03 * s, -.10 * s), R: P3(-.02 - .3 * (1 - s), 1.12 - .06 * s, .24 + .22 * s), L: P3(.50, 1.05 + .12 * s, -.20 * s) }; },
  robot: t => { const q = Math.floor(t * 3.2), k = [[.35, 1.35, .30], [.40, 1.0, .25], [.30, 1.62, .15], [.48, 1.28, .10]], a = k[q % 4], b = k[(q + 2) % 4], y = [(-.3), .3, 0, .2][q % 4]; return { L: P3(...a), R: P3(-b[0], b[1], b[2]), sp: [0, y, 0], hd: [0, -y * 1.8, [.15, 0, -.15, 0][q % 4]], hip: V(0, -.03, 0) }; },
  vittoria: t => { const s = Math.abs(Math.sin(t * 5)); return { hip: V(0, s * .16 - .06, 0), feet: [V(0, s * .13, 0), V(0, s * .13, 0)], L: P3(.34, 1.98 + s * .1, .05, V(1, 0, -.3)), R: P3(-.34, 1.98 + s * .1, .05, V(-1, 0, -.3)), hd: [-.2, 0, 0] }; },
  braccia: t => ({ L: P3(-.12, 1.26, .27, V(.8, -.7, .1)), R: P3(.12, 1.22, .24, V(-.8, -.7, .1)), sp: [-.06, 0, 0], hd: [0, Math.sin(t * .7) * .15, 0], hip: V(.03, 0, 0) }),
  twist: t => { const s = Math.sin(t * 7); return { hip: V(0, -.12 + Math.sin(t * 3.5) * .05, 0), hr: [0, s * .55, 0], sp: [.12, -s * .9, 0], L: P3(.28 + s * .1, 1.15, .28 - s * .16), R: P3(-.28 + s * .1, 1.15, .28 + s * .16), toe: .1 + s * .5, hd: [0, s * .2, 0] }; },
  // ---- balli ispirati alle canzoni delle KATSEYE (t in secondi, tempo del brano)
  touch: t => { const b = t * 4.4, s = Math.sin(b), q = Math.floor(b / Math.PI) % 8, tap = Math.abs(Math.sin(b)), sw = Math.sin(b / 2); // tocchi leggeri: spalla, guancia, poi mani che scivolano
    const k = q < 4, l = k && q % 2 === 0, r = k && q % 2 === 1; return { hip: V(sw * .07, -.03 - tap * .025, 0), hr: [0, sw * .18, sw * .10], sp: [0, -sw * .22, -sw * .14], hd: [.05, sw * .25, -sw * .16],
      L: k ? (l ? P3(-.20, 1.33 + tap * .05, .27, V(.8, -.5, .3)) : P3(.40, 1.10, .22)) : P3(.20 + s * .10, 1.50 - (q - 4) * .12, .36, V(.9, -.3, 0)), R: k ? (r ? P3(.20, 1.33 + tap * .05, .27, V(-.8, -.5, .3)) : P3(-.40, 1.10, .22)) : P3(-.20 + s * .10, 1.50 - (q - 4) * .12, .36, V(-.9, -.3, 0)), feet: [V(0, Math.max(0, sw) * .05, 0), V(0, Math.max(0, -sw) * .05, 0)] }; },
  gnarly: t => { const b = t * 3.6, i = Math.floor(b), e = Math.min(1, (b - i) * 4.5), h = e * e * (3 - 2 * e), K = [[.44, 1.62, .10, .20, -.22], [.18, 1.02, .42, -.45, .10], [.48, 1.18, .05, .50, .24], [.22, 1.72, .22, -.15, -.12]], a = K[(i + 3) % 4], c = K[i % 4], m = n => a[n] + (c[n] - a[n]) * h, d = K[(i + 1) % 4], g = K[(i + 2) % 4], o = n => d[n] + (g[n] - d[n]) * h, st = Math.max(0, Math.sin((b - i) * Math.PI)); // scatti bruschi e pestoni
    return { hip: V(m(4) * .35, -.13 + st * .05, 0), hr: [.06, m(3) * .5, m(4) * .5], sp: [.20 - st * .22, -m(3) * .7, -m(4)], hd: [-.12 + st * .25, m(3) * .6, m(4) * .8], L: P3(m(0), m(1), m(2)), R: P3(-o(0), o(1), o(2)), feet: [V(.07, i % 2 ? 0 : st * .16, .02), V(-.07, i % 2 ? st * .16 : 0, .02)], toe: .35 }; },
  gabriela: t => { const b = t * 5.2, s = Math.sin(b), c = Math.cos(b), ph = (t % 6) / 6, f = Math.min(1, Math.max(0, Math.sin(ph * 6.283) * 2.2 + .5)), w = Math.sin(t * 3.1); // fianchi latini, braccia da flamenco che si alzano a turno
    return { hip: V(s * .10, -.05 - Math.abs(c) * .02, c * .02), hr: [0, c * .28, s * .17], sp: [-.08, -c * .30, -s * .24], hd: [-.10, .30 * (f * 2 - 1), .10 * s], L: P3(.42 - f * .30, 1.02 + f * .92, .20 - f * .12 + w * .04, V(1, .1, -.2)), R: P3(-.12 - f * .30, 1.94 - f * .92, .08 + f * .12 - w * .04, V(-1, .1, -.2)), feet: [V(0, Math.max(0, s) * .05, -.03 * c), V(0, Math.max(0, -s) * .05, .03 * c)], toe: .22 + .10 * c }; },
  pinkyup: t => { const u = t % 4.2, b = t * 7.5, bo = Math.abs(Math.sin(b / 2)), sp = u > 2.8 ? (u - 2.8) / 1.4 : 0, tu = sp * sp * (3 - 2 * sp) * Math.PI * 2, s = Math.sin(b / 2); // mignolo in su, saltelli e giro sul posto
    return { spin: tu, hip: V(s * .04, -.07 + bo * .07, 0), hr: [0, 0, s * .06], sp: [.02, sp ? 0 : .22 * s, -.08 * s], hd: [-.10, sp ? 0 : -.25, .12], R: P3(-.30, 1.80 + bo * .06, .16, V(-1, -.1, 0)), L: sp ? P3(.30, 1.80, .10, V(1, 0, -.2)) : P3(.30, 1.08 + bo * .05, .10, V(1, 0, -.6)), feet: [V(0, Math.max(0, s) * .12, 0), V(0, Math.max(0, -s) * .12, 0)] }; }
};
