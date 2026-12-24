// Comandi: tocco (levetta mobile, trascina per mirare) e mouse/tastiera.
import { S } from './store.js';
const $ = s => document.querySelector(s);
export class Input {
  constructor(cv) {
    this.i = { mx: 0, mz: 0, jump: false, slide: false, slideHold: false, fire: false, ads: false, reload: false, util: false, slot: -1, crouch: false }; this.look = { x: 0, y: 0 }; this.on = false; this.touch = matchMedia('(pointer:coarse)').matches; this.k = {}; this.P = new Map(); this.adsT = false; this.mf = false; this.tf = 0; this.jo = null; this.cv = cv; this.onPause = () => { }; this.onTab = () => { };
    const H = $('#hud'); H.addEventListener('pointerdown', e => this.down(e)); addEventListener('pointermove', e => this.move(e)); for (const n of ['pointerup', 'pointercancel']) addEventListener(n, e => this.up(e)); H.addEventListener('contextmenu', e => e.preventDefault());
    addEventListener('keydown', e => { if (!this.on || e.repeat) return; const k = e.code; this.k[k] = true; if (k === 'Space') { this.i.jump = true; e.preventDefault(); } if (k === 'ShiftLeft' || k === 'KeyC' || k === 'ControlLeft') this.i.slide = true; if (k === 'KeyR') this.i.reload = true; if (k === 'KeyG' || k === 'KeyQ' || k === 'Digit4') this.i.util = true; if (/^Digit[123]$/.test(k)) this.i.slot = +k[5] - 1; if (k === 'KeyF') this.i.slot = 2; if (k === 'Tab') { e.preventDefault(); this.onTab(true); } if (k === 'Escape' || k === 'KeyP') this.onPause(); });
    addEventListener('keyup', e => { this.k[e.code] = false; if (e.code === 'Tab') this.onTab(false); }); addEventListener('blur', () => { this.k = {}; });
    addEventListener('wheel', e => { if (this.on && document.pointerLockElement) this.whl = Math.sign(e.deltaY); }, { passive: true });
    document.addEventListener('pointerlockchange', () => { if (!document.pointerLockElement && this.on && !this.touch) this.onPause(); });
    document.addEventListener('mousemove', e => { if (this.on && document.pointerLockElement) { this.look.x += e.movementX * .0022; this.look.y += e.movementY * .0022; } });
    document.addEventListener('mousedown', e => { if (!this.on || !document.pointerLockElement) return; if (e.button === 0) this.mf = true; if (e.button === 2) this.mads = true; }); document.addEventListener('mouseup', e => { if (e.button === 0) this.mf = false; if (e.button === 2) this.mads = false; });
  }
  lock() { if (!this.touch) try { const p = document.body.requestPointerLock(); p?.catch?.(() => { }); } catch { } }
  start() { this.on = true; this.clear(); this.lock(); } stop() { this.on = false; this.clear(); if (document.pointerLockElement) document.exitPointerLock(); }
  clear() { this.P.clear(); this.k = {}; this.tf = 0; this.mf = this.mads = this.adsT = false; this.slH = false; this.joy(null); this.look.x = this.look.y = 0; Object.assign(this.i, { mx: 0, mz: 0, jump: false, slide: false, fire: false, ads: false, reload: false, util: false, slot: -1 }); document.querySelectorAll('.tb.on').forEach(b => b.classList.remove('on')); }
  joy(p) { this.jo = p; const j = $('#joy'); j.classList.toggle('act', !!p); if (p) { j.style.left = p.ox + 'px'; j.style.top = p.oy + 'px'; } else { j.style.left = j.style.top = ''; $('#knob').style.transform = ''; } }
  down(e) {
    if (!this.on) return; if (e.pointerType === 'mouse') { if (!document.pointerLockElement && !this.touch && !e.target.closest('[data-hud]')) this.lock(); if (!this.touch) return; } else if (!this.touch) { this.touch = true; document.body.classList.add('touch'); }
    e.preventDefault(); const b = e.target.closest('[data-b]'), p = { x: e.clientX, y: e.clientY, k: 'look' }; if (b) { const n = b.dataset.b; p.b = b; b.classList.add('on'); if (n === 'fire') { p.k = 'fire'; this.tf++; } else if (n === 'ads') { this.adsT = !this.adsT; p.k = 'look'; } else if (n === 'jump') this.i.jump = true; else if (n === 'slide') { this.i.slide = true; this.slH = true; p.k = 'slide'; } else if (n === 'reload') this.i.reload = true; else if (n === 'util') this.i.util = true; else if (n[0] === 's') this.i.slot = +n[1]; if (S.set.vib) navigator.vibrate?.(8); }
    else { const left = S.set.left ? e.clientX > innerWidth * .58 : e.clientX < innerWidth * .42; if (left && !this.jo) { p.k = 'joy'; const m = 62 * S.set.btn; p.ox = Math.max(m, Math.min(innerWidth - m, e.clientX)); p.oy = Math.max(m, Math.min(innerHeight - m, e.clientY)); this.joy(p); } } this.P.set(e.pointerId, p);
  }
  move(e) {
    const p = this.P.get(e.pointerId); if (!p) return; const dx = e.clientX - p.x, dy = e.clientY - p.y; if (p.k === 'joy') { const R = 52 * S.set.btn; let x = e.clientX - p.ox, y = e.clientY - p.oy, l = Math.hypot(x, y); if (l > R * 1.5) { p.ox += x * (1 - R * 1.5 / l); p.oy += y * (1 - R * 1.5 / l); this.joy(p); x = e.clientX - p.ox; y = e.clientY - p.oy; l = Math.hypot(x, y); } const k = l < 7 ? 0 : Math.min(1, l / (R * .72)) / (l || 1); this.i.mx = x * k; this.i.mz = -y * k; const c = Math.min(1, R / (l || 1)); $('#knob').style.transform = `translate(${x * c}px,${y * c}px)`; }
    else { const s = 1.9 / Math.min(innerHeight, 520), sp = Math.hypot(dx, dy), a = 1 + Math.min(.7, sp * .014); this.look.x += dx * s * a; this.look.y += dy * s * a * .85; } p.x = e.clientX; p.y = e.clientY;
  }
  up(e) { const p = this.P.get(e.pointerId); if (!p) return; this.P.delete(e.pointerId); p.b?.classList.remove('on'); if (p.k === 'joy') { this.joy(null); this.i.mx = this.i.mz = 0; } if (p.k === 'fire') this.tf = Math.max(0, this.tf - 1); if (p.k === 'slide') this.slH = false; }
  /** stato per questo fotogramma */
  poll(f) {
    const i = this.i, k = this.k; if (!this.touch || k.KeyW || k.KeyA || k.KeyS || k.KeyD) { const x = (k.KeyD || k.ArrowRight ? 1 : 0) - (k.KeyA || k.ArrowLeft ? 1 : 0), z = (k.KeyW || k.ArrowUp ? 1 : 0) - (k.KeyS || k.ArrowDown ? 1 : 0), l = Math.hypot(x, z) || 1; if (!this.jo) { i.mx = x / l; i.mz = z / l; } }
    i.fire = this.mf || this.tf > 0; i.ads = this.mads || this.adsT; i.slideHold = this.slH || k.ShiftLeft || k.KeyC || k.ControlLeft || false; i.crouch = !!i.slideHold; if (this.whl) { i.slot = (f.cur + this.whl + 3) % 3; this.whl = 0; } if (f.reloadT > 0 && this.touch && this.adsT) { } return i;
  }
  done() { const i = this.i; i.jump = i.slide = i.reload = i.util = false; i.slot = -1; }
}
