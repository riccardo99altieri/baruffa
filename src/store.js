// Salvataggio locale, economia e mercato delle armi (simulato).
import { WEAPONS, STARS, pickWeapon, ATTACH, factorySkin, sigSkin, isFactory, defaultLook, BOT_NAMES } from './data.js'; import { LATEST } from './news.js';
const KEY = 'baruffa-v1', now = () => Date.now(); let uid = 0;
export const mk = (w, q = 0, r = Math.random) => ({ u: now().toString(36) + (uid++).toString(36) + Math.floor(Math.random() * 1e6).toString(36), w, q, roll: Math.round((r() * .06 - .02) * 1000) / 1000, skin: factorySkin(w, q, r), att: {}, k: 0 });
function fresh() {
  const inv = ['falco', 'spillo', 'pugnale', 'granata'].map(w => mk(w)); inv.forEach(i => { i.roll = 0; i.skin = sigSkin(i.w); });
  return { v: 1, art: 3, name: 'Giocatore', coins: 1500, xp: 0, inv, load: inv.map(i => i.u), look: { ...defaultLook(), hairCol: '#3b2417' }, presets: [null, null, null, null, null, null], owned: [], att: [], sales: [], impact: {}, bought: [], stats: { k: 0, d: 0, win: 0, games: 0, best: 0, earn: 0 }, set: { sens: 1, adsSens: .7, assist: true, autofire: false, vol: .8, music: .5, quality: 'auto', btn: 1, left: false, fps: false, invert: false, fov: 100, vib: true }, opt: { mode: 'tutti', map: 'borgo', diff: 'normale', bots: 7, time: 5, goal: 20 }, day: '', box: { day: '', n: 0, own: {} }, news: LATEST };
}
export let S; try { S = JSON.parse(localStorage.getItem(KEY)); } catch { } if (!S || S.v !== 1) S = fresh(); else { const f = fresh(); if (!S.art) for (const i of S.inv) if (isFactory(i.skin)) i.skin = sigSkin(i.w); /* modelli nuovi: le livree di fabbrica diventano le originali, quelle su misura restano */ S.news ??= 0; /* salvataggio di prima della bacheca: deve ancora leggere tutto */ for (const k in f) if (S[k] === undefined) S[k] = f[k]; S.set = { ...f.set, ...S.set }; S.opt = { ...f.opt, ...S.opt }; S.look = { ...f.look, ...S.look, style: { ...f.look.style, ...S.look.style } }; /* omini a blocchi: niente orecchie umane e bocca scura, se non li aveva cambiati il giocatore */ if (S.art < 3) { for (const l of [S.look, ...S.presets]) if (l) { if (l.ears === 'umane') l.ears = 'no'; if (l.lip === '#b8685a') l.lip = f.look.lip; } S.art = 3; } }
let tm; export const save = (nowait) => { clearTimeout(tm); const f = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { } }; nowait ? f() : tm = setTimeout(f, 250); };
export const reset = () => { clearTimeout(tm); localStorage.removeItem(KEY); location.reload(); };
export const item = u => S.inv.find(i => i.u === u); export const loadout = () => S.load.map((u, s) => item(u) || S.inv.find(i => WEAPONS[i.w].slot === s));
export const owns = (cat, id, price) => !price || S.owned.includes(cat + ':' + id);
export const pay = n => { if (S.coins < n) return false; S.coins -= Math.round(n); save(); return true; };
export const level = (xp = S.xp) => { let l = 1, n = 300; while (xp >= n) { xp -= n; l++; n = Math.round(n * 1.13 + 40); } return { l, cur: xp, need: n }; };
// ---- prezzi: onde lente + rumore deterministico + effetto delle tue operazioni
const H = (a, b = 0) => { let h = 2166136261 ^ b; for (const c of String(a)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); h ^= h >>> 13; h = Math.imul(h, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
const noise = (id, t) => { const i = Math.floor(t), f = t - i, s = f * f * (3 - 2 * f); return (H(id, i) * (1 - s) + H(id, i + 1) * s) * 2 - 1; };
export function index(w, t = now()) { const m = t / 60000, i = S.impact[w], im = i && t >= i[1] ? i[0] * Math.exp(-(t - i[1]) / 1.8e6) : 0; return Math.max(.55, 1 + .20 * noise(w + 'a', m / 95) + .11 * noise(w + 'b', m / 23) + .05 * noise(w + 'c', m / 5) + im); }
export const history = (w, n = 40, step = 4) => Array.from({ length: n }, (_, i) => index(w, now() - (n - 1 - i) * step * 60000));
const bump = (w, d) => { const i = S.impact[w], c = i ? i[0] * Math.exp(-(now() - i[1]) / 1.8e6) : 0; S.impact[w] = [Math.max(-.3, Math.min(.3, c + d)), now()]; };
export const attValue = i => Object.entries(i.att || {}).reduce((s, [k, v]) => s + (v ? ATTACH[k].o[v][1] * .4 : 0), 0);
export const value = (i, t) => Math.round((WEAPONS[i.w].price * STARS[i.q].m * (1 + (i.roll || 0) * 4) + attValue(i) + Math.min(300, (i.k || 0) * 2)) * index(i.w, t) / 5) * 5;
export const dealerPrice = w => Math.round(WEAPONS[w].price * index(w) / 5) * 5;
export function buyNew(w) { const p = dealerPrice(w); if (!pay(p)) return null; const i = mk(w, 0); i.skin = sigSkin(w); S.inv.push(i); bump(w, .03); save(); return i; }
export const canPart = i => S.inv.filter(x => WEAPONS[x.w].slot === WEAPONS[i.w].slot).length > 1;
function drop(i) { S.inv = S.inv.filter(x => x.u !== i.u); const s = WEAPONS[i.w].slot; if (S.load[s] === i.u) S.load[s] = S.inv.find(x => WEAPONS[x.w].slot === s)?.u; }
export const quickPrice = i => Math.round(value(i) * .7 / 5) * 5;
export function quickSell(i) { if (!canPart(i)) return 0; const p = quickPrice(i); drop(i); S.coins += p; S.stats.earn += p; bump(i.w, -.04); save(); return p; }
// annunci degli altri giocatori (bot): cambiano ogni 8 minuti
export function listings() {
  const slot = Math.floor(now() / 480000), out = [], ids = Object.keys(WEAPONS);
  for (let n = 0; n < 14; n++) { let c = 0; const r = () => H('m' + n + '_' + c++, slot), x = r(), q = x < .34 ? 0 : x < .66 ? 1 : x < .86 ? 2 : x < .965 ? 3 : 4, w = pickWeapon(ids, r), i = mk(w, q, r); i.u = `L${slot}_${n}`; i.k = Math.floor(r() * 60); if (S.bought.includes(i.u)) continue; const f = r() < .22 ? .68 + r() * .16 : .92 + r() * .42; out.push({ item: i, seller: BOT_NAMES[Math.floor(r() * BOT_NAMES.length)], price: Math.round(value(i, slot * 480000) * f / 5) * 5, val: value(i) }); }
  return { list: out, next: (slot + 1) * 480000 - now() };
}
export function buyListing(l) { if (S.bought.includes(l.item.u) || !pay(l.price)) return null; S.bought = [...S.bought.slice(-60), l.item.u]; const i = { ...l.item, u: mk('falco').u }; S.inv.push(i); bump(i.w, .02); save(); return i; }
/** contrattazione: il venditore accetta piu' facilmente vicino al suo prezzo */
export function haggle(l, offer) { if (l.tries >= 3) return { t: 'no' }; l.tries = (l.tries || 0) + 1; const min = Math.max(l.price * (.82 + H(l.item.u, 7) * .13), l.val * .6); if (offer >= min) { l.price = offer; return { t: 'ok' }; } const c = Math.round((l.price * .55 + min * .45) / 5) * 5; if (offer < min * .7 || l.tries >= 3) { l.tries = 3; return { t: 'no' }; } l.price = Math.max(c, offer); return { t: 'contro', p: l.price }; }
// le mie vendite
export function listItem(i, price) { if (!canPart(i) || S.sales.length >= 4) return false; drop(i); S.sales.push({ item: i, price, t: now(), last: now(), offers: [], sold: 0 }); save(); return true; }
export function tickSales() { // vende anche a gioco chiuso
  const ev = [], t = now(); for (const s of S.sales) {
    if (s.sold) continue; const dt = Math.min(6 * 3600, (t - s.last) / 1000); s.last = t; if (dt <= 0) continue; const r = s.price / value(s.item), T = 70 * Math.exp(4.2 * (r - .95));
    if (Math.random() < 1 - Math.exp(-dt / T)) { s.sold = s.price; s.buyer = BOT_NAMES[Math.floor(Math.random() * BOT_NAMES.length)]; ev.push(s); } else if (r < 2.2 && s.offers.length < 2 && Math.random() < 1 - Math.exp(-dt / 100)) { const p = Math.round(Math.min(s.price * .95, value(s.item) * (.78 + Math.random() * .24)) / 5) * 5; s.offers.push({ n: BOT_NAMES[Math.floor(Math.random() * BOT_NAMES.length)], p }); ev.push({ offer: p, item: s.item }); }
  } if (S.sales.length) save(); return ev;
}
export function collect(s) { S.sales = S.sales.filter(x => x !== s); if (s.sold) { S.coins += s.sold; S.stats.earn += s.sold; bump(s.item.w, -.02); } else S.inv.push(s.item); save(); }
export function acceptOffer(s, o) { s.sold = o.p; s.buyer = o.n; collect(s); }
export const refuse = (s, o) => { s.offers = s.offers.filter(x => x !== o); save(); };
