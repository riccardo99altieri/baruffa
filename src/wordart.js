// Nomi delle mappe disegnati come insegne: ogni mondo ha forma, colori, rilievo e decorazioni sue.
// up = quanto si sposta ogni lettera (k va da -1 a 1 lungo la riga), rot = di quanto ruota.
const arc = a => ({ up: k => a * (1 - k * k), rot: k => k * a * .9 }), wave = (a, f = 3) => ({ up: k => a * Math.sin(k * f), rot: k => -a * .9 * Math.cos(k * f) }), hop = a => ({ up: (k, i) => i % 2 ? a : -a * .4, rot: (k, i) => i % 2 ? 5 : -5 }), flat = { up: () => 0, rot: () => 0 };
const star = (x, y, r, f) => `<path d="M${x} ${y - r}L${x + r * .28} ${y - r * .28}L${x + r} ${y}L${x + r * .28} ${y + r * .28}L${x} ${y + r}L${x - r * .28} ${y + r * .28}L${x - r} ${y}L${x - r * .28} ${y - r * .28}Z" fill="${f}"/>`, dot = (x, y, r, f, s = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${s}/>`;
const many = (P, f) => P.map(([x, y, r], i) => f(x, y, r, i)).join('');
const ART = {
  borgo: { l: ['Borgo', 'di Natale'], c: ['#fff', '#ffe3dc', '#e8394a', '#a81226'], ink: '#4a0713', ex: '#1f6b4a', w: arc(9), d: many([[24, 26, 9], [276, 30, 11], [252, 12, 6], [46, 10, 5]], (x, y, r) => star(x, y, r, '#ffd76a')) },
  porto: { l: ['Porto', 'Vecchio'], c: ['#ffe08a', '#ff9a3c', '#d9482a'], ink: '#12303f', ex: '#1f5f7a', w: wave(5), d: `<path d="M20 122q13-10 26 0t26 0 26 0 26 0 26 0 26 0 26 0 26 0 26 0 26 0" fill="none" stroke="#7fd0e0" stroke-width="5" stroke-linecap="round"/>` },
  caserma: { l: ['Caserma', 'Civetta'], c: ['#fff3c4', '#f0b942', '#b87416'], ink: '#10261f', ex: '#2f7d6d', w: flat, d: many([[24, 34, 13], [276, 34, 13]], (x, y, r) => dot(x, y, r, '#fff3c4', 'stroke="#10261f" stroke-width="4"') + dot(x, y, r * .5, '#10261f')) },
  rocca: { l: ['Rocca', 'Brina'], c: ['#ffffff', '#d9d2ff', '#8f7fe0'], ink: '#33246b', ex: '#e58ab0', w: { up: k => -7 * (1 - Math.abs(k)), rot: k => -k * 6 }, d: many([[26, 40, 13], [274, 36, 14], [250, 14, 7]], (x, y, r) => star(x, y, r, '#fff')) },
  serra: { l: ['Serra', 'Zero'], c: ['#ffd9a0', '#ff9445', '#a04ae0', '#5a22a0'], ink: '#1b0b33', ex: '#4fa35a', w: wave(6, 4), d: many([[30, 30, 8], [44, 14, 5], [270, 26, 9], [256, 46, 5], [22, 96, 6], [278, 100, 6]], (x, y, r, i) => dot(x, y, r, i % 2 ? '#ff9445' : '#c58cff', 'stroke="#1b0b33" stroke-width="2.500"')) },
  villa: { l: ['Villa', 'Girasole'], c: ['#fffbe0', '#ffd62e', '#f08a12'], ink: '#5a2a0a', ex: '#4f8f3a', w: arc(7), d: many([[32, 32, 15], [268, 32, 15]], (x, y, r) => Array.from({ length: 10 }, (_, i) => `<ellipse cx="${x}" cy="${y - r * .8}" rx="${r * .3}" ry="${r * .55}" fill="#ffd62e" stroke="#5a2a0a" stroke-width="1.500" transform="rotate(${i * 36} ${x} ${y})"/>`).join('') + dot(x, y, r * .5, '#5a2a0a')) },
  fabbrica: { l: ['Fabbrica', 'di Panettoni'], c: ['#ffffff', '#fff1dc', '#e0a45a', '#a8622a'], ink: '#4a1420', ex: '#c8433a', w: hop(2.5), d: many([[22, 20, 6], [278, 22, 6], [262, 10, 4], [38, 9, 4]], (x, y, r, i) => dot(x, y, r, i % 2 ? '#7fc64a' : '#e8394a', 'stroke="#4a1420" stroke-width="2.500"')) },
  arena: { l: ['Arena', 'Coriandoli'], c: ['#fff', '#fff'], ink: '#33195e', ex: '#7a4fb0', each: ['#ff5a4a', '#ffc53a', '#2fc0c4', '#ff8f3a', '#b98cff'], w: hop(5), d: many([[22, 24, 6], [40, 10, 5], [264, 14, 6], [280, 36, 5], [18, 100, 5], [282, 98, 6], [58, 22, 4], [242, 26, 4]], (x, y, r, i) => `<rect x="${x - r}" y="${y - r * .6}" width="${r * 2}" height="${r * 1.2}" fill="${['#ff5a4a', '#ffc53a', '#2fc0c4', '#b98cff'][i % 4]}" transform="rotate(${i * 47} ${x} ${y})"/>`) },
  lido: { l: ['Lido', 'Luna'], c: ['#fff6d0', '#ffc0d4', '#ff5f96'], ink: '#141c4a', ex: '#2f8f9a', glow: '#ff5f96', w: arc(8), d: `<path d="M272 14a17 17 0 1 0 14 27a20 20 0 0 1-14-27z" fill="#fff0b0" stroke="#141c4a" stroke-width="3"/>` + many([[28, 24, 8], [48, 46, 5], [24, 84, 5]], (x, y, r) => star(x, y, r, '#fff0b0')) }
};
const cx = document.createElement('canvas').getContext('2d'); let uid = 0;
export function wordart(id) {
  const A = ART[id], box = document.createElement('span'); box.className = 'wa'; box.setAttribute('aria-hidden', 'true'); if (!A) return box;
  const g = 'wa' + uid++, base = [58, 113]; cx.font = '100px Bowlby';
  const rows = A.l.map((t, r) => {
    const size = Math.min(r ? 54 : 56, 100 * 236 / cx.measureText(t).width), n = t.length; let py = 0; const dy = [], rot = [];
    for (let i = 0; i < n; i++) { const k = n > 1 ? i / (n - 1) * 2 - 1 : 0, y = -A.w.up(k, i); dy.push((y - py).toFixed(1)); py = y; rot.push(A.w.rot(k, i).toFixed(1)); }
    // l'arcobaleno di Arena colora una lettera alla volta
    const body = A.each ? c => [...t].map((ch, i) => `<tspan fill="${c || A.each[(i + r * 2) % A.each.length]}">${ch}</tspan>`).join('') : () => t;
    return (o, attr, c) => `<text x="150" y="${base[r] + o}" text-anchor="middle" font-size="${size.toFixed(1)}" dy="${dy.join(' ')}" rotate="${rot.join(' ')}" ${attr}>${body(c)}</text>`;
  });
  const all = (o, attr, c) => rows.map(f => f(o, attr, c)).join(''), line = (col, w) => `fill="${col}" stroke="${col}" stroke-width="${w}" stroke-linejoin="round"`;
  let s = all(9, line(A.ink, 13), A.ink); for (let o = 7; o > 1; o -= 1.5) s += all(o, line(A.ex, 7), A.ex); s += all(0, line(A.ink, 7), A.ink) + all(0, `fill="url(#${g})"`);
  box.innerHTML = `<svg viewBox="0 0 300 134" font-family="Bowlby"${A.glow ? ` style="filter:drop-shadow(0 0 5px ${A.glow})"` : ''}><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1">${A.c.map((c, i) => `<stop offset="${(.12 + .76 * i / (A.c.length - 1)).toFixed(2)}" stop-color="${c}"/>`).join('')}</linearGradient></defs>${A.d || ''}${s}</svg>`; return box;
}
