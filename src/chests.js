// Casse: probabilità, casse gratis del giorno, scaffale del mercato e apertura animata.
import { h, icon, num, coins } from './dom.js';
import { WEAPONS, RARITY, rarity, sigSkin } from './data.js';
import { S, save, mk, pay } from './store.js';
import { play } from './audio.js';

/** odds[n] = probabilità in % che la n-esima arma sia [comune, rara, epica]; ogni riga somma 100 */
export const CHESTS = {
  comune: { n: 'Cassa comune', price: 1900, r: 0, odds: [[90, 9, 1], [80, 18, 2], [65, 30, 5]] },
  rara: { n: 'Cassa rara', price: 3400, r: 1, odds: [[55, 40, 5], [40, 50, 10], [0, 80, 20]] },
  epica: { n: 'Cassa epica', price: 5200, r: 2, odds: [[25, 55, 20], [0, 65, 35], [0, 0, 100]] }
};
export const FREE = 3; // casse comuni gratis al giorno, una per partita finita

const today = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
export const freeToday = () => S.box.day === today() ? S.box.n : 0;
export const owned = id => S.box.own[id] || 0;
export const waiting = () => Object.keys(CHESTS).reduce((s, id) => s + owned(id), 0);

/** a fine partita: regala una cassa comune se oggi ne restano; ritorna quante ne hai avute oggi, 0 se erano finite */
export function giveFree() {
  const n = freeToday(); if (n >= FREE) return 0;
  S.box.day = today(); S.box.n = n + 1; S.box.own.comune = owned('comune') + 1; save(true); return n + 1;
}
export function buyChest(id) {
  if (!pay(CHESTS[id].price)) return false;
  S.box.own[id] = owned(id) + 1; save(true); return true;
}
/** tre armi sempre diverse tra loro */
export function roll(id, r = Math.random) {
  const out = [];
  for (const odds of CHESTS[id].odds) {
    let x = r() * 100; const q = Math.max(0, odds.findIndex(p => (x -= p) < 0));
    const l = Object.keys(WEAPONS).filter(w => WEAPONS[w].r === q && !out.includes(w));
    out.push(l[Math.floor(r() * l.length)]);
  }
  return out;
}
/** le armi entrano subito nell'arsenale: se il gioco si chiude durante l'animazione non si perde nulla */
function open(id) {
  if (!owned(id)) return null; const had = new Set(S.inv.map(i => i.w));
  S.box.own[id]--; const l = roll(id).map(w => { const i = mk(w); i.skin = sigSkin(w); return i; });
  S.inv.push(...l); save(true); return l.map(i => ({ i, fresh: !had.has(i.w) }));
}

// ---- disegno
const TINT = [
  { a: '#b97a42', b: '#8f5a2c', c: '#6b401d', m: '#8d9ba1', n: '#667379' },
  { a: '#3a93d8', b: '#256fae', c: '#184f82', m: '#e4edf0', n: '#a9bac1' },
  { a: '#9a4fdc', b: '#7432b4', c: '#512080', m: '#ffc23f', n: '#c98a12' }
];
export function chestArt(r) {
  const t = TINT[r], e = h('div.chest'), strap = (x, y, H) => `<rect x="${x}" y="${y}" width="20" height="${H}" fill="${t.m}"/><rect x="${x + 13}" y="${y}" width="7" height="${H}" fill="${t.n}" stroke="none"/><rect x="${x}" y="${y}" width="20" height="${H}" fill="none"/>`;
  e.innerHTML = `<svg viewBox="0 0 200 170" fill="none" stroke="#0f2a33" stroke-width="5" stroke-linejoin="round" aria-hidden="true">
<rect class="inner" x="22" y="50" width="156" height="50"/><ellipse class="glow" cx="100" cy="92" rx="70" ry="26" stroke="none"/>
<g><rect x="16" y="86" width="168" height="74" rx="7" fill="${t.a}"/><path d="M19 124h162v28q0 5-5 5H24q-5 0-5-5z" fill="${t.b}" stroke="none"/><path d="M18 124h164" stroke="${t.c}" stroke-width="4"/>${strap(38, 86, 74)}${strap(142, 86, 74)}<rect x="16" y="86" width="168" height="74" rx="7"/></g>
<g class="lid"><path d="M12 88V62Q12 18 58 18H142Q188 18 188 62V88Z" fill="${t.a}"/><path d="M15 66h170v20H15z" fill="${t.b}" stroke="none"/><path d="M30 46Q36 30 58 29H118" stroke="#fff" stroke-opacity=".45" stroke-width="6" stroke-linecap="round"/>${strap(38, 22, 66)}${strap(142, 22, 66)}<path d="M12 88V62Q12 18 58 18H142Q188 18 188 62V88Z"/>
<rect x="80" y="68" width="40" height="42" rx="7" fill="${t.m}"/><circle cx="100" cy="85" r="6" fill="#0f2a33" stroke="none"/><path d="M100 86v12" stroke-width="6" stroke-linecap="round"/></g></svg>`;
  return e;
}

// ---- scaffale nel mercato
export function shelf(ui) {
  const n = freeToday(), left = FREE - n;
  const card = ([id, C]) => {
    const have = owned(id);
    return h('div.cc', { style: { '--q': RARITY[C.r].c } },
      h('div.cct', chestArt(C.r), h('div', h('h2', C.n), h('p', '3 armi diverse'), have ? h('b.have', have === 1 ? 'Ne hai 1' : `Ne hai ${have}`) : null)),
      h('div.ccb', have ? ui.btn('red', 'Apri', () => opening(ui, id), 'swap') : null,
        h('button.btn' + (have ? '' : '.red'), { onclick: () => { if (!buyChest(id)) { play('no'); return ui.toast('Monete insufficienti: vinci partite o vendi un’arma', 'no'); } play('buy'); ui.market(); } }, 'Compra ', coins(C.price))),
      h('table.odds', h('thead', h('tr', h('th', 'Probabilità'), RARITY.map(r => h('th', { style: { '--q': r.c } }, h('i'), r.n)))),
        h('tbody', C.odds.map((o, i) => h('tr', h('td', `${i + 1}ª arma`), o.map(p => h('td' + (p ? '' : '.zero'), p + '%')))))));
  };
  return [h('div.free', h('span.pips', { 'aria-hidden': 'true' }, Array.from({ length: FREE }, (_, i) => h('i' + (i < n ? '.on' : '')))),
    h('p', h('b', `Casse comuni gratis di oggi: ${n} su ${FREE}. `), left ? 'Finisci una partita per averne una.' : 'Domani ne trovi altre 3.')),
  h('div.ccs', Object.entries(CHESTS).map(card))];
}

// ---- apertura
/** attese che un tocco accorcia; se la schermata cambia la sequenza si ferma */
function clock(el) {
  let go = null; el.addEventListener('click', () => go?.());
  return ms => new Promise((ok, stop) => {
    const end = () => { clearTimeout(t); go = null; el.isConnected ? ok() : stop(GONE); }, t = setTimeout(end, ms); go = end;
  });
}
const GONE = Symbol('schermata chiusa');
const buzz = p => { if (S.set.vib) navigator.vibrate?.(p); };
/** riavvia un'animazione css */
const kick = (e, c) => { e.classList.remove(c); void e.offsetWidth; e.classList.add(c); };
function sparks(at, col, n) {
  const box = h('div.sparks', Array.from({ length: n }, (_, i) => { const a = i / n * 6.283 + Math.random() * .4, d = 6 + Math.random() * 9; return h('i', { style: { '--x': Math.cos(a) * d + 'rem', '--y': Math.sin(a) * d * .8 + 'rem', '--t': .6 + Math.random() * .6 + 's', '--c': i % 3 ? col : '#fff3dc' } }); }));
  at.append(box); setTimeout(() => box.remove(), 1400);
}

export async function opening(ui, id) {
  const got = open(id); if (!got) return; ui.market('casse');
  const C = CHESTS[id], best = Math.max(...got.map(g => WEAPONS[g.i.w].r)), chest = chestArt(C.r);
  const rays = h('div.rays'), stage = h('div.och', rays, chest), foot = h('div.ofoot');
  const say = h('p.osay', { role: 'status' }), light = r => ov.style.setProperty('--g', RARITY[r].c);
  const cards = got.map(({ i, fresh }) => {
    const D = WEAPONS[i.w], q = rarity(i.w), eq = h('div.oeq');
    const put = () => eq.replaceChildren(S.load[D.slot] === i.u ? h('span.used', icon('check'), 'In uso') : ui.btn('mini', 'Equipaggia', () => { S.load[D.slot] = i.u; save(); cards.forEach(c => c.put()); }, 'swap'));
    const front = h('div.of1', { 'aria-hidden': 'true' }, ui.app.thumbs.weapon(i), h('b', D.name), h('span', D.kind), h('em', q.n), fresh ? h('i.tg', 'Nuova!') : null);
    const e = h('div.ocard', { style: { '--q': q.c } }, h('div.flip', h('div.of0', '?'), front), eq);
    return { e, put, front, r: D.r, name: D.name };
  });
  const row = h('div.orow', cards.map(c => c.e)), ov = h('div.open', { role: 'dialog', 'aria-label': C.n }, stage, row, say, foot);
  light(0); ui.r.append(ov); const wait = clock(ov);
  try {
    // la cassa cade, trema sempre più forte e la luce tradisce l'arma migliore
    play('land'); say.textContent = C.n; await wait(750);
    for (let k = 0; k < 4; k++) {
      ov.style.setProperty('--f', k + 1); ov.classList.add('lit'); light(Math.min(best, Math.max(0, k - 1)));
      kick(chest, 'shake'); play('drum', null, .5 + k * .2); buzz(15 + k * 12); await wait(820 - k * 90);
    }
    chest.classList.remove('shake'); chest.classList.add('hold'); play('rise'); await wait(900);
    chest.classList.remove('hold'); chest.classList.add('up'); rays.classList.add('on'); say.textContent = ''; play('burst'); buzz([30, 30, 60]); sparks(stage, RARITY[best].c, 26); await wait(650);
    // le carte escono coperte
    ov.classList.add('deal');
    for (const c of cards) { c.e.classList.add('in'); play('swish'); await wait(170); }
    await wait(500);
    // si girano una alla volta: più sono rare, più si fanno aspettare
    for (const c of cards) {
      light(0); c.e.classList.add('wait'); play('drum', null, .6); await wait(600);
      for (let k = 1; k <= c.r; k++) { light(k); c.e.style.setProperty('--w', RARITY[k].c); play('drum', null, .8 + k * .2); buzz(25); await wait(750); }
      c.e.classList.remove('wait'); c.e.classList.add('show'); c.front.removeAttribute('aria-hidden');
      play(['card', 'rare', 'epic'][c.r]); if (c.r) { sparks(c.e, RARITY[c.r].c, 10 + c.r * 10); buzz(c.r * 40); }
      say.textContent = c.name + ', ' + RARITY[c.r].n.toLowerCase(); await wait(650 + c.r * 450);
    }
    light(best); say.textContent = 'Sono già nel tuo arsenale'; cards.forEach(c => c.put());
    const n = owned(id);
    foot.append(ui.btn('', 'Chiudi', () => { ov.remove(); ui.market(); }, 'back'), n ? ui.btn('red', `Apri un’altra (${n})`, () => { ov.remove(); opening(ui, id); }, 'swap') : ''); ov.classList.add('done');
  } catch (e) { if (e !== GONE) throw e; }
}
