// Partita in rete. Ognuno simula il proprio giocatore (l'host anche i bot) e racconta agli altri cosa fa:
// posizioni 20 volte al secondo, e per eventi spari, lanci, colpi andati a segno ed eliminazioni.
// Chi subisce un colpo si toglie la vita da solo e annuncia se è stato steso; tempo e fine partita li decide l'host.
import * as THREE from 'three';
import { WEAPONS, ATTACH, canAttach, BOT_NAMES, randomLook, toMesh, defaultLook } from './data.js';
import { FINISH, PATTERNS } from './look.js';
import { mk } from './store.js';
import { cleanLook } from './ui.js';
import { botItems, trace } from './game.js';
import { geo } from './weapon3d.js';
import { play } from './audio.js';

const RATE = 1 / 20, START = ['falco', 'spillo', 'pugnale', 'granata'], HEX = /^#[0-9a-f]{6}$/i, R = Math.random;
const num = (x, a, b, d = 0) => (typeof x === 'number' && isFinite(x) ? Math.min(b, Math.max(a, x)) : d);
const r2 = x => Math.round(x * 100) / 100;
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
const hash = s => [...String(s)].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0, 7);

/** armi ricevute da un altro giocatore: si tiene solo ciò che è valido */
function cleanItems(list) {
  return START.map((start, slot) => {
    const x = Array.isArray(list) ? list[slot] : null;
    if (!x || !Object.hasOwn(WEAPONS, x.w) || WEAPONS[x.w].slot !== slot) return mk(start);
    const it = mk(x.w, Math.floor(num(x.q, 0, 4)));
    it.roll = num(x.roll, -.02, .04);
    for (const k of 'abcgp') if (HEX.test(x.skin?.[k])) it.skin[k] = x.skin[k];
    it.skin.pat = Math.floor(num(x.skin?.pat, 0, PATTERNS.length - 1, it.skin.pat));
    if (Object.hasOwn(FINISH, x.skin?.fin)) it.skin.fin = x.skin.fin;
    for (const k in ATTACH) if (canAttach(x.w, k) && Object.hasOwn(ATTACH[k].o, x.att?.[k])) it.att[k] = x.att[k];
    return it;
  });
}
const lookOf = raw => cleanLook(raw) || { ...defaultLook(), hairCol: '#3b2417' };
/** quello che gli altri devono sapere di me */
export const profile = (look, items) => ({ look, items: items.map(({ w, q, roll, skin, att }) => ({ w, q, roll, skin, att })) });

/** l'host prepara i bot che completano la partita */
export function makeBots(settings, members) {
  const size = settings.mode === 'tutti' ? 0 : settings.mode, taken = new Set(members.map(m => m.name.toLowerCase()));
  const names = BOT_NAMES.filter(n => !taken.has(n.toLowerCase())).sort(() => R() - .5);
  const teams = size
    ? [0, 1].flatMap(t => Array(Math.max(0, size - members.filter(m => m.team === t).length)).fill(t))
    : Array(Math.max(0, Math.min(settings.bots, 12 - members.length))).fill(0);
  return teams.map((team, i) => ({ name: names[i], team, look: randomLook(), items: profile(null, botItems()).items }));
}

export class Netplay {
  constructor(net, match) {
    this.net = net; this.myName = net.name; this.match = match; this.host = match.host; this.isHost = match.host === net.name; this.opt = match.settings;
    const mine = match.players.find(p => p.name === net.name), teams = match.settings.mode !== 'tutti';
    // ognuno vede la propria squadra come squadra 0
    const rel = t => (teams && t !== mine.team ? 1 : 0);
    const humans = match.players.map(p => ({ nid: 'p:' + p.name, name: p.name, owner: p.name, abs: p.team, team: rel(p.team), isBot: false, look: toMesh(lookOf(p.profile?.look)), items: cleanItems(p.profile?.items) }));
    const bots = match.bots.map((b, i) => ({ nid: 'b:' + i, name: String(b.name).slice(0, 16), owner: match.host, abs: b.team === 1 ? 1 : 0, team: rel(b.team === 1 ? 1 : 0), isBot: true, look: toMesh(lookOf(b.look)), items: cleanItems(b.items) }));
    this.order = [...humans, ...bots];
    this.roster = [this.order.find(f => f.owner === net.name && !f.isBot), ...this.order.filter(f => f.isBot || f.owner !== net.name)];
    this.events = []; this.acc = 0; this.ready = new Set(); this.go = false; this.wait = 0; this.game = null; this.aborted = null; this.byId = new Map();
    this.off = [net.on('g', m => this.receive(m.from, m.d)), net.on('left', name => this.leftGame(name))];
  }
  dispose() { this.off.forEach(f => f()); this.off = []; }

  /** il gioco è pronto: lo si dice agli altri */
  attach(game) {
    this.game = game;
    for (const f of game.fighters) this.byId.set(f.nid, f);
    for (const name of this.gone || []) this.leftGame(name);
    if (!this.isHost) this.net.send({ t: 'g', d: { ready: 1 } });
  }
  /** punto di partenza uguale su tutti i dispositivi, lontano dagli altri (a squadre: ai due capi della mappa) */
  spawnPoint(f, pts) {
    const seed = hash(this.match.id), i = this.order.findIndex(o => o.nid === f.nid);
    if (this.opt.mode !== 'tutti') {
      const side = [...pts].sort((a, b) => a[0] + a[2] * .37 - b[0] - b[2] * .37), abs = this.order[i].abs, k = this.order.slice(0, i).filter(o => o.abs === abs).length;
      return side[(abs ^ (seed & 1)) ? side.length - 1 - k : k];
    }
    const chosen = [pts[seed % pts.length]];
    while (chosen.length <= i) chosen.push(pts.reduce((best, p) => { const d = Math.min(...chosen.map(q => Math.hypot(p[0] - q[0], p[2] - q[2]))); return d > best[0] ? [d, p] : best; }, [-1, pts[0]])[1]);
    return chosen[i];
  }

  // ---- in uscita
  push(...e) { this.events.push(e); }
  hit(t, by, n, o) { if (by) this.push('hit', t.nid, by.nid, n, o.head ? 1 : 0, o.w || null); }
  dmg(t, by, n) { this.push('dmg', t.nid, by.nid, n); }
  affect(t, by, e) { this.push('fx', by.nid, t.nid, e); }
  die(t, by, o) { this.push('die', t.nid, by?.nid || null, o.w || null, o.head ? 1 : 0); }
  shot(f, slot, points) { this.push('shot', f.nid, slot, points.map(p => [r2(p[0]), r2(p[1]), r2(p[2]), p[3]])); }
  proj(f, slot, P) { this.push('proj', f.nid, slot, [P.x, P.y, P.z, P.vx, P.vy, P.vz].map(r2)); }
  med(i) { this.push('med', i); }
  end() {
    if (!this.isHost) return;
    this.push('end', this.game.fighters.map(f => [f.nid, f.kills, f.deaths, f.heads, f.dmgDone, f.best]));
    this.flush();
  }
  state(f) {
    return [f.nid, f.life, f.alive ? 1 : 0, r2(f.x), r2(f.y), r2(f.z), r2(f.vx), r2(f.vy), r2(f.vz), r2(f.yaw), r2(f.pitch), f.cur, f.ground ? 1 : 0, r2(f.crouch), r2(f.ads), r2(f.throwT), r2(f.swing), r2(f.reloadT), r2(f.raise), r2(f.protect), r2(f.freeze), Math.ceil(f.hp)];
  }
  flush() {
    const G = this.game, d = { s: G.fighters.filter(f => !f.remote).map(f => this.state(f)), e: this.events };
    if (this.isHost) d.c = r2(G.left);
    this.events = []; this.acc = 0;
    this.net.send({ t: 'g', d });
  }
  /** a ogni fotogramma */
  update(dt) {
    if (!this.go && this.isHost) {
      this.wait += dt;
      // si parte quando tutti hanno caricato; dopo 20 secondi senza chi manca
      if (this.match.players.every(p => p.name === this.host || this.ready.has(p.name) || this.gone?.includes(p.name)) || this.wait > 20) { this.go = true; this.net.send({ t: 'g', d: { go: 1 } }); }
    }
    this.acc += dt;
    if (this.acc >= RATE) this.flush();
  }

  // ---- in entrata
  receive(from, d) {
    if (d.ready) return void this.ready.add(from);
    if (d.go && from === this.host) return void (this.go = true);
    const G = this.game;
    if (!G) return;
    if (from === this.host && typeof d.c === 'number' && !this.isHost) G.left = num(d.c, 0, 3600, G.left);
    for (const e of Array.isArray(d.e) ? d.e : []) if (Array.isArray(e)) this.event(from, e);
    for (const s of Array.isArray(d.s) ? d.s : []) if (Array.isArray(s)) this.snapshot(from, s);
  }
  /** il combattente, solo se lo muove chi scrive */
  of(id, from) { const f = this.byId.get(id); return f && f.owner === from && f.remote ? f : null; }
  snapshot(from, s) {
    const f = this.of(s[0], from);
    if (!f) return;
    const [, life, alive, x, y, z, vx, vy, vz, yaw, pitch, cur, ground, crouch, ads, throwT, swing, reloadT, raise, protect, freeze, hp] = s;
    const n = { x: num(x, -99, 99), y: num(y, -20, 99), z: num(z, -99, 99), vx: num(vx, -60, 60), vy: num(vy, -60, 60), vz: num(vz, -60, 60), yaw: num(yaw, -7, 7), pitch: num(pitch, -1.6, 1.6), age: 0 };
    if (life > f.life) {
      f.life = life;
      if (alive) this.appear(f, n);
    }
    if (life !== f.life) return;
    f.net = n;
    if (hp < f.hp) f.flash = 1;
    f.hp = num(hp, -999, 150);
    if (!f.alive) return;
    const sw = num(swing, 0, 1.2);
    if (sw > 0 && !(f.swing > 0) && f.items[f.cur].s.slot === 2) play(f.items[f.cur].s.snd, f, .6);
    Object.assign(f, { cur: Math.floor(num(cur, 0, 2)), ground: !!ground, crouch: num(crouch, 0, 1), ads: num(ads, 0, 1), throwT: num(throwT, 0, 1.2), swing: sw, reloadT: num(reloadT, 0, 1.2), raise: num(raise, 0, 1), protect: num(protect, 0, 2), freeze: num(freeze, 0, 9) });
    f.h = 1.72 - .6 * f.crouch; f.eye = 1.62 - .68 * f.crouch;
  }
  appear(f, n) {
    const G = this.game;
    f.revive();
    Object.assign(f, { x: n.x, y: n.y, z: n.z, yaw: n.yaw, pitch: n.pitch, net: n });
    if (f.rig) { f.rig.root.visible = true; f.rig.mat.u.uGone.value = 0; }
    if (!G.first) { play('spawn', f, .5); G.fx.burst({ x: f.x, y: f.y + 1, z: f.z }, 12, '#9be8ff', 3, { size: .12, life: .5, glow: 1.5 }); }
  }
  /** muove chi è controllato da un altro dispositivo, tra una notizia e l'altra */
  move(f, dt) {
    f.kick = Math.max(0, f.kick - dt * 9); f.flash = Math.max(0, f.flash - dt * 7); f.protect = Math.max(0, f.protect - dt);
    const n = f.net;
    if (!n || !f.alive) return;
    n.age += dt;
    const t = Math.min(n.age, .2), tx = n.x + n.vx * t, tz = n.z + n.vz * t, ty = n.y, k = 1 - Math.exp(-dt * 16);
    if (Math.hypot(tx - f.x, ty - f.y, tz - f.z) > 4) { f.x = tx; f.y = ty; f.z = tz; }
    else { f.x += (tx - f.x) * k; f.y += (ty - f.y) * k; f.z += (tz - f.z) * k; }
    f.yaw = wrap(f.yaw + wrap(n.yaw - f.yaw) * k); f.pitch += (n.pitch - f.pitch) * k; f.vx = n.vx; f.vy = n.vy; f.vz = n.vz;
    const v = Math.hypot(f.vx, f.vz), me = this.game.me;
    if (f.ground && f.crouch < .5 && v > 2) { f.stepD += v * dt; if (f.stepD > 2.5) { f.stepD = 0; if (Math.hypot(f.x - me.x, f.z - me.z) < 22) play('step', f, .75); } }
  }
  event(from, [type, a, b, c, d, e]) {
    const G = this.game;
    if (type === 'die') {
      const f = this.of(a, from);
      if (f && f.alive) G.kill(f, this.byId.get(b) || null, { w: Object.hasOwn(WEAPONS, c) ? c : undefined, head: !!d });
    } else if (type === 'hit') {
      const t = this.byId.get(a), by = this.of(b, from);
      if (t && !t.remote && by) G.hurt(t, num(c, 1, 400, 1), by, { head: !!d, w: Object.hasOwn(WEAPONS, e) ? e : undefined, scaled: true });
    } else if (type === 'dmg') {
      const t = this.of(a, from), by = this.byId.get(b);
      if (t && by) by.dmgDone += num(c, 0, 150);
    } else if (type === 'fx') {
      const by = this.of(a, from), t = this.byId.get(b);
      if (by && t && !t.remote && t.alive && c) G.apply(t, by, { vx: num(c.vx, -30, 30), vz: num(c.vz, -30, 30), vy: c.vy === undefined ? undefined : num(c.vy, -30, 30), keep: num(c.keep, 0, 1), freeze: num(c.freeze, 0, 9), slow: num(c.slow, 0, 9), burn: num(c.burn, 0, 9), ...(typeof c.tx === 'number' ? { tx: num(c.tx, -99, 99), ty: num(c.ty, -20, 99), tz: num(c.tz, -99, 99) } : null), w: Object.hasOwn(WEAPONS, c.w) ? c.w : undefined });
    } else if (type === 'shot') {
      const f = this.of(a, from);
      if (f && f.alive && Array.isArray(c)) this.showShot(f, f.items[Math.floor(num(b, 0, 2))], c.slice(0, 12));
    } else if (type === 'proj') {
      const f = this.of(a, from);
      if (f && Array.isArray(c)) this.ghost(f, Math.floor(num(b, 0, 3)), c);
    } else if (type === 'med') {
      const m = G.medkits[a];
      if (m) { m.on = false; m.t = 16; m.o.visible = false; }
    } else if (type === 'end' && from === this.host && !this.isHost && Array.isArray(a)) {
      for (const [id, kills, deaths, heads, dmgDone, best] of a) { const f = this.byId.get(id); if (f) Object.assign(f, { kills: num(kills, 0, 999), deaths: num(deaths, 0, 999), heads: num(heads, 0, 999), dmgDone: num(dmgDone, 0, 1e6), best: num(best, 0, 999) }); }
      G.end();
    }
  }
  /** sparo di un altro: solo quello che si vede e si sente, il danno l'ha già calcolato lui */
  showShot(f, w, points) {
    const G = this.game, s = w.s;
    if (s.proj || s.slot === 2) return;
    f.kick = 1; f.protect = 0;
    const mz = f.rightOff(.16, -.13, .75, new THREE.Vector3()), e = { x: f.x, y: f.y + f.eye, z: f.z };
    play(s.silent ? 'silent' : s.snd, f, .75);
    if (!s.beam && !s.silent) { G.fx.add(mz.x, mz.y, mz.z, f.vx, 0, f.vz, .3, .05, '#ffd27a', { glow: 3 }); G.fx.flash(mz, '#ffb45a', 14, 7, .06); }
    for (const q of points) {
      if (!Array.isArray(q)) continue;
      const p = { x: num(q[0], -200, 200), y: num(q[1], -50, 200), z: num(q[2], -200, 200) };
      G.fx.tracer(mz.x, mz.y, mz.z, p.x, p.y, p.z, ...trace(w));
      if (q[3] === 1) G.fx.burst(p, 3, '#ff8f7a', 2.4, { size: .06, life: .3, grav: 6 });
      else if (q[3] === 2) {
        const dx = p.x - e.x, dy = p.y - e.y, dz = p.z - e.z, l = Math.hypot(dx, dy, dz) || 1;
        G.world.ray(e.x, e.y, e.z, dx / l, dy / l, dz / l, l + .2);
        if (G.world.rs) G.fx.impact(p, { x: G.world.nx, y: G.world.ny, z: G.world.nz }, G.world.rs.mat);
      }
    }
  }
  /** dardo o granata di un altro: vola ed esplode ma non fa danni */
  ghost(f, slot, v) {
    const G = this.game, it = f.items[slot], s = it.s, q = slot === 3 ? s.thr : s.proj;
    if (!q) return;
    const [x, y, z, vx, vy, vz] = v.map(n => num(n, -200, 200));
    const P = { x, y, z, vx, vy, vz, by: f, s, q, id: s.id, ghost: true };
    if (slot === 3) { Object.assign(P, { g: 17, life: q.fuse || 5, fuse: !!q.fuse, bounce: q.bounce, spin: 9 }); P.o = new THREE.Mesh(geo([{ name: it.it.w, st: it.it.skin }]), f.wm[3].mat); P.o.scale.setScalar(1.5); play('swish', f, .5); }
    else { Object.assign(P, { g: q.grav, life: q.life || 4, ric: q.ric }); if (q.model) P.o = new THREE.Mesh(geo([{ name: q.model, st: it.it.skin, p: q.off || [0, 0, 0] }]), f.wm[slot].mat); f.kick = 1; play(s.snd, f, .75); }
    if (P.o) G.root.add(P.o);
    G.proj.push(P);
  }
  leftGame(name) {
    this.gone ||= [];
    if (!this.gone.includes(name)) this.gone.push(name);
    const f = this.byId.get('p:' + name);
    if (!f) return;
    f.left = true; f.alive = false; f.respawn = 0;
    if (f.rig) f.rig.root.visible = false;
  }
}
