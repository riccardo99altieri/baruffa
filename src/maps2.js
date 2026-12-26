// Mappe originali a tema: caserma, rocca, serra, villa, fabbrica, arena, lido. Ricevono Builder da maps.js.
// env.bake = quanto rinforzare le lampade nel calcolo delle luci (non tocca l'illuminazione dei personaggi).
const S2 = [-1, 1], X4 = S2.flatMap(a => S2.map(b => [a, b]));
const around = (t, c, h, s = 5) => ({ t, s, c, rects: [[-200, -200, 200, -h], [-200, h, 200, 200], [-200, -h, -h, h], [h, -h, 200, h]] });
export const maps2 = B => {
  const walls = (m, h, y, mat, cap, t = .8) => { for (const s of S2) { m.box(-h, 0, s * h, h, y, s * (h - t), mat).box(s * h, 0, -h + t, s * (h - t), y, h - t, mat); if (cap) m.deco(-h - .08, y, s * (h + .08), h + .08, y + .16, s * (h - t - .08), cap).deco(s * (h + .08), y, -h + t + .08, s * (h - t - .08), y + .16, h - t - .08, cap); } };
  const posts = (m, l, y0, y1, r, mat) => l.forEach(([x, z]) => m.box(x - r, y0, z - r, x + r, y1, z + r, mat));
  const ringFar = (m, t, n, r, s, cols, solid = false) => { for (let i = 0; i < n; i++) { const a = i / n * 6.283 + .2, k = r + (i * 37 % 9); m.prop(t, Math.cos(a) * k, 0, Math.sin(a) * k, t === 'casetta' ? 270 - a * 57.3 : i * 50, s * (1 + (i % 3) * .15), cols ? cols[i % cols.length] : null, solid); } };
  const hills = (m, t, r, y = -3) => [0, .9, 1.9, 2.7, 3.7, 4.6, 5.5].forEach((a, i) => m.prop(t, Math.cos(a) * r, y, Math.sin(a) * r, i * 60, 1.9 + (i % 3) * .25, null, false));

  function caserma() {
    const m = new B('caserma', 'Caserma Civetta', 24, { bake: 2.2, sky: 'notte', fog: [0x1d2748, .01], sun: { dir: [.5, .6, .4], c: [.6, .7, 1], w: 1 }, amb: [.18, .21, .38], weather: 'niente', apron: around('ciottoli', 0x343b58, 24, 3.2) });
    m.box(-24, -1, -24, 24, 0, 24, 'lastricato').bounds(); walls(m, 24, 5, 'pietra', 'tegole');
    // palazzo a nord: uffici e archivio
    m.house(-22, -23, 22, -12, 3.4, [{ s: [['d', -15], ['d', 0], ['d', 15], ['w', -19.5], ['w', -10.5], ['w', -5.5], ['w', 5.5], ['w', 10.5], ['w', 19.5]] }, { s: [['d', -19.5], ['d', 19.5], ['w', -14], ['w', -9], ['w', -4], ['w', 4], ['w', 9], ['w', 14]] }], 'ocra', 'salvia', { floor: 'cotto' });
    for (const s of S2) {
      m.wall('z', s * 8, -22.7, -12.3, .06, 3.18, .25, 'crema', [[-14.8, 1.7, 0, 2.4]], 'salvia').wall('z', s * 8, -22.7, -12.3, 3.4, 6.58, .25, 'crema', [[-17, 1.7, 0, 2.4]], 'salvia');
      const a = s < 0 ? -21 : 15.6, b = s < 0 ? -15.6 : 21; m.slab(s < 0 ? -21.7 : 0, -22.7, s < 0 ? 0 : 21.7, -12.3, 3.4, .22, 'legno', [a, -22.7, b, -21.1]).ramp(a, .06, -22.7, b, 3.4, -21.1, s < 0 ? '+x' : '-x', 'pietra', { stairs: 1 }).rail('x', -21.05, a + (s > 0 ? .1 : 0), b - (s < 0 ? .1 : 0), 3.4, 'salvia');
      // loggia che porta alla terrazza sud
      m.box(s * 22, 3.18, -12, s * 17, 3.4, 12, 'legno').rail('z', s * 17.08, -12, 12, 3.4, 'salvia'); posts(m, [-9, -3, 3, 9].map(z => [s * 17.4, z]), 0, 3.18, .28, 'crema');
      m.box(s * 23.2, 0, -12, s * 22, 5, 12, 'ocra').light(s * 19.5, 2.7, 0, undefined, 45).light(s * 19.5, 2.7, 9, undefined, 25);
      m.box(s * 17, 3.4, 12, s * 2, 4.3, 12.35, 'ocra').box(s * 22, 3.4, 12, s * 21.65, 4.3, 22.65, 'ocra');
      // celle
      const cell = [6, 11.2, 16.4, 21.7]; m.wall('z', s * 6, 12.3, 22.7, .06, 3.18, .25, 'crema', [[14.8, 1.8, 0, 2.4]], 'salvia');
      for (let i = 0; i < 3; i++) { const u = cell[i], v = cell[i + 1]; if (i) m.box(s * (u - .12), .06, 17.4, s * (u + .12), 3.18, 22.7, 'crema'); const d0 = u + .9, d1 = u + 2.7; for (let q = u + .3; q < v; q += .32) if (q < d0 || q > d1) m.deco(s * q - .04, .06, 17.38, s * q + .04, 3.18, 17.46, 'legnoscuro'); m.clip(s * u, .06, 17.36, s * d0, 3.18, 17.48).clip(s * d1, .06, 17.36, s * v, 3.18, 17.48).deco(s * u, 2.5, 17.34, s * v, 2.62, 17.5, 'legnoscuro').prop('panchina', s * (u + v) / 2, .06, 21.9, 180).light(s * (u + v) / 2, 2.7, 19.8, undefined, 22); }
      m.light(s * 13, 2.7, 14.8, undefined, 45).light(s * 14.5, 2.8, -17, undefined, 70).light(s * 14.5, 6, -17, undefined, 70);
      m.prop('scrivania', s * 12.5, .06, -17.5, 0).prop('scaffale', s * 21.2, .06, -17, 90).prop('scrivania', s * 13.5, 3.4, -15, 180).prop('scaffale', s * 11.5, 3.4, -22.2).prop('cassa', s * 20.8, 3.4, -13.4, 0, .9);
    }
    m.slab(-21.7, -22.7, 21.7, -12.3, 6.8, .22, 'legnoscuro').gable(-22, -23, 22, -12, 6.8, 2.6, 'x', 'tegole').light(0, 2.8, -17, undefined, 70).light(0, 6, -17, undefined, 70);
    m.prop('scrivania', -3, .06, -18.5, 0).prop('scrivania', 3, .06, -18.5, 0).prop('vaso', 6.8, .06, -13.2).prop('vaso', -6.8, .06, -13.2).prop('tavolo', 0, 3.4, -17).prop('scaffale', -5, 3.4, -22.2).prop('scaffale', 5, 3.4, -22.2);
    // corpo a sud con terrazza
    m.house(-22, 12, 22, 23, 3.4, [{ n: [['d', -13], ['d', 13], ['w', -19.5], ['w', -8.5], ['w', 8.5], ['w', 19.5]] }], 'ocra', 'salvia', { floor: 'cemento' }).slab(-21.7, 12.3, 21.7, 22.7, 3.4, .22, 'cotto').box(-22, 3.4, 22.65, 22, 4.3, 23, 'ocra').ramp(-2, 0, 6, 2, 3.4, 12, '+z', 'pietra', { stairs: 1 }).light(0, 2.7, 18, undefined, 60);
    m.prop('scrivania', 0, .06, 19, 180).prop('scaffale', -4.6, .06, 22.2).prop('scaffale', 4.6, .06, 22.2).prop('cassa', -9, 3.4, 18).prop('cassa', 9, 3.4, 18).prop('cassa', 10.2, 3.4, 18.2, 0, .8).prop('vaso', -3, 3.4, 13).prop('vaso', 3, 3.4, 13).box(-3, 3.4, 18, 3, 4.5, 18.5, 'crema');
    // torre dell'orologio con la civetta
    m.box(-2.4, 0, -4.4, 2.4, 9, .4, 'mattoni').deco(-2.7, 0, -4.7, 2.7, .5, .7, 'pietra').deco(-2.7, 8.8, -4.7, 2.7, 9.3, .7, 'salvia').deco(-2.6, 5, -4.6, 2.6, 5.2, .6, 'salvia').prop('civetta', 0, 9.3, -2, 0, 1.3, null, false);
    for (const [z, d] of [[.4, 1], [-4.4, -1]]) m.deco(-1.3, 5.8, z, 1.3, 8.4, z + d * .08, 'crema').deco(-.06, 7.05, z + d * .08, .06, 8.1, z + d * .14, 'legnoscuro').deco(-.06, 7.05, z + d * .08, .8, 7.17, z + d * .14, 'legnoscuro').light(0, 7, z + d * 2.2, undefined, 30);
    m.prop('auto', -9.5, 0, -4.5, 35, 1, ['#e9dcc0', '#2f7d6d']).prop('auto', 9.5, 0, 2, 0, 1, ['#e9dcc0', '#2f7d6d']).box(-13, 0, 4.2, -6, 1.1, 5.2, 'muschio').box(6.5, 0, -8, 13, 1.1, -7, 'muschio').box(-6.4, 0, -8.6, -5.4, 1.1, -5, 'muschio').box(5.4, 0, 6, 6.4, 1.1, 9.4, 'muschio').prop('pozzo', -10, 0, 9).prop('panchina', 9.6, 0, 9.6, 180).prop('cassa', 14.4, 0, -3).prop('cassa', -14.6, 0, 1.4).prop('botte', 14.6, 0, 6.8).prop('botte', -14.8, 0, -8.6);
    [[-14, -10], [14, -10], [-4.4, 8], [4.4, 4]].forEach(([x, z]) => m.lamp(x, 0, z)); m.wires.push([[-17, 4.6, -10], [-2.4, 6, -2]], [[17, 4.6, -10], [2.4, 6, -2]], [[-17, 4.6, 10], [-2.4, 6, -2]], [[17, 4.6, 10], [2.4, 6, -2]]);
    ringFar(m, 'casetta', 14, 40, 1.3, [['#a07a4a', '#3a2618', 'sole'], ['#7d8a6a', '#3a2618', 'sole'], ['#9a5a40', '#3a2618', 'sole']]);
    [[-15, .06, -18.8], [15, .06, -18.8], [0, .06, -14.5], [-13, 3.4, -18.5], [13, 3.4, -18.5], [0, 3.4, -14], [-19.5, 3.4, 0], [19.5, 3.4, 0], [-19.5, 0, 6], [19.5, 0, -6], [-12, 3.4, 15], [12, 3.4, 15], [-13, .06, 15], [13, .06, 15], [0, .06, 15.5], [-8, 0, 0], [8, 0, -4], [0, 0, -8.5], [-19, .06, 19.6], [19, .06, 19.6]].forEach(p => m.spawn(...p));
    [[0, 3.4, -19.5], [0, 3.4, 20.5], [-19.5, 0, -6], [19.5, 0, 6], [-8.6, .06, 19.6], [8.6, .06, 19.6], [0, 0, 3.4]].forEach(p => m.medkit(...p)); return m;
  }

  function rocca() {
    const m = new B('rocca', 'Rocca Brina', 25, { bake: 4, sky: 'alba', fog: [0xd8b4cf, .006], sun: { dir: [-.6, .5, .45], c: [1, .78, .72], w: 3.4 }, amb: [.52, .54, .82], weather: 'neve', apron: around('neve', 0xcfc4e2, 25) });
    m.box(-25, -1, -25, 25, 0, 25, 'neve').bounds(); walls(m, 25, 6.2, 'brina', 'neve'); for (const s of S2) for (let i = -23.6; i < 24; i += 3.4) m.deco(i, 6.36, s * 25, i + 1.6, 7.3, s * 24.4, 'lilla').deco(s * 25, 6.36, i, s * 24.4, 7.3, i + 1.6, 'lilla');
    // quattro torri abitate
    for (const [a, b] of X4) {
      const f = {}, g = {}; f[a < 0 ? 'e' : 'w'] = [['d', b * 18]]; f[b < 0 ? 's' : 'n'] = [['d', a * 18]]; g[a < 0 ? 'e' : 'w'] = [['d', b * 20.7], ['w', b * 17]]; g[b < 0 ? 's' : 'n'] = [['d', a * 20.7], ['w', a * 17]];
      const x0 = Math.min(a * 15, a * 24.1), z0 = Math.min(b * 15, b * 24.1), x1 = x0 + 9.1, z1 = z0 + 9.1, hx = [a * 17, a * 22.2].sort((p, q) => p - q), hz = [b * 22.2, b * 23.8].sort((p, q) => p - q), roof = a * b > 0 ? 'rosatetto' : 'lilla';
      m.house(x0, z0, x1, z1, 3.4, [f, g], 'brina', 'lilla', { floor: 'legno' }).slab(x0 + .3, z0 + .3, x1 - .3, z1 - .3, 3.4, .22, 'legno', [hx[0], hz[0], hx[1], hz[1]]).ramp(hx[0], .06, hz[0], hx[1], 3.4, hz[1], a > 0 ? '+x' : '-x', 'brina', { stairs: 1 }).rail('x', b * 22.15, a > 0 ? hx[0] : hx[0] + .1, a > 0 ? hx[1] - .1 : hx[1], 3.4, 'legnoscuro');
      m.slab(x0 + .3, z0 + .3, x1 - .3, z1 - .3, 6.8, .22, 'legnoscuro').gable(x0, z0, x1, z1, 6.8, 5, a * b > 0 ? 'x' : 'z', roof, .4).light(a * 19.5, 2.8, b * 19.5, undefined, 60).light(a * 19.5, 6, b * 19.5, undefined, 60);
      m.prop(['tavolo', 'botte', 'scaffale', 'cassa'][(a + 1) + (b + 1) / 2], a * 22, .06, b * 17.2, 90).prop('cassa', a * 16.2, 3.4, b * 23, 0, .9);
      // muretti del belvedere centrale
      m.box(a * 8, 1.6, b * 8, a * 3.4, 2.55, b * 7.6, 'brina').box(a * 8, 1.6, b * 7.6, a * 7.6, 2.55, b * 3.4, 'brina').deco(a * 8.05, 2.55, b * 8.05, a * 3.35, 2.65, b * 7.55, 'neve').deco(a * 8.05, 2.55, b * 7.55, a * 7.55, 2.65, b * 3.35, 'neve').box(a * 5, 1.6, b * 5, a * 4.2, 5.4, b * 4.2, 'lilla').deco(a * 5.2, 1.6, b * 5.2, a * 4, 2, b * 4, 'brina');
      m.prop('abete', a * 9.8, 0, b * 13.2, a * 40, 1).lamp(a * 5, 0, b * 12.6);
    }
    // camminamenti
    for (const s of S2) {
      m.box(-15, 3.18, s * 19, 15, 3.4, s * 24.2, 'legno').box(s * 19, 3.18, -15, s * 24.2, 3.4, 15, 'legno').rail('x', s * 19.08, -15, -1.6, 3.4).rail('x', s * 19.08, 1.6, 15, 3.4).rail('z', s * 19.08, -15, 15, 3.4);
      posts(m, [-12, -6.5, 6.5, 12].flatMap(u => [[u, s * 19.35], [s * 19.35, u]]).concat([[s * 19.35, 0]]), 0, 3.18, .32, 'brina'); m.ramp(-1.6, 0, s * 13.4, 1.6, 3.4, s * 19, s > 0 ? '+z' : '-z', 'brina', { stairs: 1 });
      m.light(-8, 2.7, s * 21.5, undefined, 35).light(8, 2.7, s * 21.5, undefined, 35).light(s * 21.5, 2.7, -8, undefined, 35).light(s * 21.5, 2.7, 8, undefined, 35).prop('cassa', s * 8.6, 3.4, s * 23.3).prop('botte', s * 23.4, 3.4, s * 6).prop('regalo', -s * 23, 3.4, s * 3, 0, 1, ['#7a5fb0', '#f3e6f0']);
      m.box(s * 10.6, 0, -10.5, s * 18.4, .03, 10.5, 'ghiaccio').box(s * 13.2, 0, -7.2, s * 14.4, 1.3, -3.2, 'neve').box(s * 15.4, 0, 3, s * 16.6, 1.3, 7.4, 'neve').prop('cristallo', s * 16.2, .03, -1.4, 20, 1, null).prop('cristallo', s * 12.6, .03, 8, 70, .8, null).box(s * 9, 0, s * 15.6, s * 13, 1.1, s * 16.6, 'neve');
    }
    m.box(-8, 0, -8, 8, 1.6, 8, 'brina').ramp(-2.2, 0, -11.2, 2.2, 1.6, -8, '+z', 'pietra', { stairs: 1 }).ramp(-2.2, 0, 8, 2.2, 1.6, 11.2, '-z', 'pietra', { stairs: 1 }).ramp(-11.2, 0, -2.2, -8, 1.6, 2.2, '+x', 'pietra', { stairs: 1 }).ramp(8, 0, -2.2, 11.2, 1.6, 2.2, '-x', 'pietra', { stairs: 1 });
    m.box(-5.6, 5.4, -5.6, 5.6, 5.8, 5.6, 'lilla').gable(-5.6, -5.6, 5.6, 5.6, 5.8, 3.4, 'x', 'rosatetto', .3).prop('cristallo', 0, 1.6, 0, 0, 1.5, null).light(1.8, 3.2, 1.8, [.7, .75, 1], 50).light(-1.8, 3.2, -1.8, [1, .7, .85], 50).prop('pupazzo', -10, 0, -15.4, 30);
    hills(m, 'monte', 92, -2); ringFar(m, 'abete', 24, 40, 1.8);
    [[-18, .06, -18], [18, .06, -18], [-18, .06, 18], [18, .06, 18], [-18, 3.4, -18], [18, 3.4, -18], [-18, 3.4, 18], [18, 3.4, 18], [0, 3.4, -22], [0, 3.4, 22], [-21.5, 3.4, 0], [21.5, 3.4, 0], [-21.5, 0, 3], [21.5, 0, -3], [-6, 0, -22], [6, 0, 22], [-13, 0, 0], [13, 0, 0], [6, 1.6, -3], [-6, 1.6, 3]].forEach(p => m.spawn(...p));
    [[0, 1.6, 3.4], [0, 1.6, -3.4], [-21.5, 3.4, -10], [21.5, 3.4, 10], [0, 0, 22], [0, 0, -22], [-13, .03, -9], [13, .03, 9]].forEach(p => m.medkit(...p)); return m;
  }

  function serra() {
    const m = new B('serra', 'Serra Zero', 23, { bake: 1.5, sky: 'notte', fog: [0x2a2050, .01], sun: { dir: [-.3, .7, .5], c: [.62, .62, 1], w: 1.1 }, amb: [.22, .19, .40], weather: 'spore', apron: around('neve', 0x24303c, 23) });
    const V = [.78, .42, 1], A = [1, .72, .40]; m.box(-23, -1, -23, 23, 0, 23, 'muschio').bounds(); walls(m, 23, 5, 'pannello', 'viola');
    m.box(-11, 0, -1.6, 11, .05, 1.6, 'piastrelle').box(-1.6, 0, -13, 1.6, .05, -1.6, 'piastrelle').box(-1.6, 0, 1.6, 1.6, .05, 13, 'piastrelle');
    for (const s of S2) {
      // laboratori ovest/est (ruotati di 180 gradi l'uno rispetto all'altro)
      const side = s < 0 ? 'e' : 'w', a = s < 0 ? 's' : 'n', b = s < 0 ? 'n' : 's', M = (u, v) => s < 0 ? [u, v] : [-v, -u], [x0, x1] = M(-22, -11), f = {}; f[side] = [['g', -s * 5], ['b', s * 4.6]]; f[a] = [['d', s * 14]]; f[b] = [['d', s * 17]];
      m.house(x0, -9, x1, 9, 3.6, [f], 'pannello', 'viola', { floor: 'menta' }).slab(x0 + .3, -8.7, x1 - .3, 8.7, 3.6, .22, 'pannello'); const r = M(-21.6, -19.2), z = -s; m.ramp(r[0], 0, z * 9, r[1], 3.6, z * 15, z > 0 ? '-z' : '+z', 'acciaio', { stairs: 1 });
      const p = M(-19.1, -11); m.rail('x', z * 8.92, p[0], p[1], 3.6, 'viola').rail('x', -z * 8.92, x0, x1, 3.6, 'viola').rail('z', s * 11.08, -8.9, -1.4, 3.6, 'viola').rail('z', s * 11.08, 1.4, 8.9, 3.6, 'viola');
      m.light(s * 16.5, 3, -5, A, 70).light(s * 16.5, 3, 5, V, 70).light(s * 16.5, 6, 0, V, 50).prop('scrivania', s * 18.6, .06, 0, 90).prop('scaffale', s * 21.2, .06, -5, 90).prop('scaffale', s * 21.2, .06, 5, 90).prop('aiuola', s * 14.2, .06, s * -.4).prop('aiuola', s * 17.4, 3.6, 4.4).prop('aiuola', s * 16, 3.6, -4.6).prop('cassa', s * 20.6, 3.6, 0).box(s * 15, .06, -3.4, s * 18, 1.5, -3.1, 'viola');
      // padiglioni nord/sud, con scala sul fianco
      const n = {}; n[s < 0 ? 's' : 'n'] = [['g', 0], ['w', -5], ['w', 5]]; n.w = [['d', s * 19.6]]; n.e = [['d', s * 19.6]]; const z0 = s < 0 ? -22 : 13; m.house(-8, z0, 8, z0 + 9, 3.6, [n], 'pannello', 'arancio', { floor: 'menta' }).slab(-7.7, z0 + .3, 7.7, z0 + 8.7, 3.6, .22, 'pannello');
      const q = s < 0 ? [8, 14] : [-14, -8]; m.ramp(q[0], 0, s * 14, q[1], 3.6, s * 16.2, s < 0 ? '-x' : '+x', 'acciaio', { stairs: 1 }).rail('x', s * 13.08, -8, 8, 3.6, 'arancio').rail('z', s * 7.92, s < 0 ? -22 : 13, s < 0 ? -13 : 22, 3.6, 'arancio');
      m.light(0, 3, s * 17.5, A, 80).light(0, 6, s * 17.5, V, 40).prop('scrivania', -4.4, .06, s * 18).prop('scrivania', 4.4, .06, s * 18).prop('aiuola', 0, .06, s * 20.4).prop('scaffale', -4, 3.6, s * 20).prop('cassa', 4, 3.6, s * 18).prop('aiuola', 0, 3.6, s * 17);
      m.prop('fungone', s * 5.4, 0, -6.4, 30, 1.1, ['#8a4fd0', '#f0d8ff']).prop('fungone', s * 6, 0, 6.6, 70, 1, ['#e8813a', '#ffe6c8']).prop('fungone', s * 18, 0, s * 18, 10, 1.3, ['#8a4fd0', '#f0d8ff']).prop('aiuola', s * 9.4, 0, 9.8).prop('aiuola', s * 9.2, 0, -9.8).light(s * 5.4, 1.9, -4.6, V, 35).light(s * 6, 1.8, 8.4, A, 35).light(s * 16, 2.4, s * 17, V, 45);
      m.prop('roccia', s * 14.5, 0, s * 20, 20).prop('roccia', s * 18, 0, -s * 19.8, 70, 1.2).box(s * 11.4, 0, -s * 12, s * 14.6, 1.1, -s * 11.2, 'viola').prop('centina', 0, 0, s * 4.4, 0, 1, null, false).prop('centina', 0, 0, s * 9.4, 0, 1, null, false);
    }
    // passerella sopra il giardino
    m.box(-11, 3.38, -1.3, 11, 3.6, 1.3, 'acciaio').rail('x', -1.24, -11, 11, 3.6, 'viola').rail('x', 1.24, -11, 11, 3.6, 'viola'); posts(m, [[-3.4, -1], [-3.4, 1], [3.4, -1], [3.4, 1]], 0, 3.38, .16, 'viola'); m.prop('aiuola', 0, .05, 0).light(0, 2.6, 0, V, 50);
    hills(m, 'collina', 100); ringFar(m, 'fungone', 12, 32, 3.2, [['#8a4fd0', '#f0d8ff'], ['#e8813a', '#ffe6c8']]);
    [[-16.5, .06, 6.6], [16.5, .06, -6.6], [-14, 3.6, 0], [14, 3.6, 0], [-18, 3.6, 7], [18, 3.6, -7], [-6, .06, -15], [6, .06, 15], [5, 3.6, -15.6], [-5, 3.6, 15.6], [0, .05, -7], [0, .05, 7], [-9, 0, 4.4], [9, 0, -4.4], [-16, 0, -12.6], [16, 0, 12.6], [-19.6, 0, -17], [19.6, 0, 15], [0, 3.6, 0], [-11, 0, 19.6], [11, 0, -19.6]].forEach(p => m.spawn(...p));
    [[-6.5, 0, 0], [6.5, 0, 0], [0, 3.6, -20], [0, 3.6, 20], [-13, 3.6, 7], [13, 3.6, -7], [-16.5, .06, -6], [16.5, .06, 6]].forEach(p => m.medkit(...p)); return m;
  }

  function villa() {
    const m = new B('villa', 'Villa Girasole', 23, { bake: 4.5, sky: 'giorno', fog: [0xc4e0ee, .005], sun: { dir: [.45, .8, .5], c: [1, .93, .78], w: 4.6 }, amb: [.50, .62, .82], weather: 'niente', apron: around('neve', 0x7fa052, 23) });
    for (const a of [[-23, -23, 23, 2], [-23, 10, 23, 23], [-23, 2, -6, 10], [6, 2, 23, 10]]) m.box(a[0], -1, a[1], a[2], 0, a[3], 'prato'); m.bounds(); walls(m, 23, 3, 'panna', 'tegole', .6);
    // piscina bassa: si attraversa a piedi
    m.box(-6, -1, 2, 6, -.55, 10, 'menta').box(-6, -.55, 2, 6, -.27, 2.7, 'menta').box(-6, -.55, 9.3, 6, -.27, 10, 'menta').box(-6, -.55, 2.7, -5.3, -.27, 9.3, 'menta').box(5.3, -.55, 2.7, 6, -.27, 9.3, 'menta').deco(-6, -.5, 2, 6, -.2, 10, 'acqua');
    m.box(-8, 0, 0, 8, .05, 2, 'cotto').box(-8, 0, 10, 8, .05, 12, 'cotto').box(-8, 0, 2, -6, .05, 10, 'cotto').box(6, 0, 2, 8, .05, 10, 'cotto').box(-16, 0, -10, 16, .05, -6.4, 'cotto').box(-1.6, 0, -6.4, 1.6, .05, 0, 'cotto').box(-1.6, 0, 12, 1.6, .05, 22.4, 'cotto');
    // casa grande
    m.house(-16, -22, 16, -10, 3.3, [{ s: [['g', 0], ['d', -11], ['d', 11], ['w', -7], ['w', 7], ['w', -14], ['w', 14]], w: [['d', -16]], e: [['d', -16]] }, { s: [['d', -9], ['d', 9], ['w', -3], ['w', 3], ['w', -13], ['w', 13]], w: [['w', -16]], e: [['w', -16]] }], 'giallo', 'panna', { floor: 'cotto' });
    m.slab(-15.7, -21.7, 15.7, -10.3, 3.3, .22, 'legno', [-4.5, -21.7, 1.2, -20.1]).ramp(-4.5, .06, -21.7, 1.2, 3.3, -20.1, '+x', 'legnoscuro', { stairs: 1 }).rail('x', -20.05, -4.5, 1.1, 3.3, 'panna').slab(-15.7, -21.7, 15.7, -10.3, 6.6, .22, 'panna').gable(-16, -22, 16, -10, 6.6, 2.6, 'x', 'tegole');
    for (const s of S2) m.wall('z', s * 5, -21.7, -10.3, .06, 3.08, .25, 'celeste', [[-14, 2.2, 0, 2.5]], 'panna').wall('z', s * 5, -21.7, -10.3, 3.3, 6.38, .25, 'celeste', [[-13.4, 1.7, 0, 2.4]], 'panna').light(s * 10.5, 2.7, -16, [1, .85, .6], 60).light(s * 10.5, 5.9, -16, [1, .85, .6], 60); m.light(0, 2.7, -15, [1, .85, .6], 60).light(0, 5.9, -15, [1, .85, .6], 50);
    m.prop('divano', -10.4, .06, -18.4, 0, 1, ['#d8683e', '#f3d9a0']).prop('divano', -13.8, .06, -14.4, 90, 1, ['#d8683e', '#f3d9a0']).prop('tavolo', -10.2, .06, -15.4, 0, .7).prop('scaffale', -8, .06, -21.2).prop('tavolo', 10.4, .06, -15.6).prop('scaffale', 14.9, .06, -19.4, 90).box(6.4, .06, -21.6, 13, 1, -20.8, 'turchese').deco(6.3, 1, -21.65, 13.1, 1.08, -20.7, 'panna').prop('vaso', 3.9, .06, -11.2).prop('vaso', -3.9, .06, -11.2);
    m.prop('letto', -11.6, 3.3, -19.6, 0, 1, ['#3f8fa0', '#f6efe0']).prop('letto', 11.6, 3.3, -19.6, 0, 1, ['#e0a030', '#f6efe0']).prop('scaffale', -14.9, 3.3, -13, 90).prop('scaffale', 6, 3.3, -18.4, 90).prop('divano', 2.6, 3.3, -16.6, 180, .9, ['#4f8a6a', '#f3e6c8']);
    // balcone, ponte e dependance con terrazza
    m.box(-16, 3.08, -10, 16.6, 3.3, -7, 'cotto').box(14, 3.08, -7, 16.6, 3.3, -4, 'cotto').rail('x', -7.08, -16, 14, 3.3, 'panna').rail('z', 16.52, -10, -4, 3.3, 'panna').rail('z', 14.08, -7, -4, 3.3, 'panna').ramp(-22.2, 0, -9.6, -16, 3.3, -7.2, '+x', 'cotto', { stairs: 1 }); posts(m, [[-12.6, -7.3], [-5, -7.3], [5, -7.3], [12.6, -7.3], [16.3, -7.3]], 0, 3.08, .22, 'panna');
    m.house(14, -4, 22, 8, 3.3, [{ w: [['d', 2], ['w', -2], ['w', 6]], s: [['d', 20.4]], n: [['d', 19.4]] }], 'rosa', 'panna', { floor: 'cotto' }).slab(14.3, -3.7, 21.7, 7.7, 3.3, .22, 'cotto').box(16.6, 3.3, -4, 22, 4.1, -3.7, 'rosa').box(21.7, 3.3, -3.7, 22, 4.1, 8, 'rosa').box(14, 3.3, -4, 14.3, 4.1, 8, 'rosa').box(17.4, 3.3, 7.7, 21.7, 4.1, 8, 'rosa').ramp(14.4, 0, 8, 17.4, 3.3, 14, '-z', 'cotto', { stairs: 1 });
    m.prop('divano', 18, .06, 5.4, 180, 1, ['#3f8fa0', '#f3e6c8']).prop('scaffale', 18, .06, -3.2).prop('ombrellone', 19.6, 3.3, 4, 0, 1, ['#e0a030', '#f6efe0']).prop('tavolo', 19.4, 3.3, 1.4, 0, .8).prop('vaso', 15, 3.3, 6.6).light(18, 2.7, 2, [1, .85, .6], 60);
    // pergola a ovest
    m.box(-21.4, 0, -4.4, -11.4, .1, 7, 'legno'); posts(m, [-21, -16.4, -11.8].flatMap(x => [[x, -4], [x, 6.6]]), 0, 3, .16, 'legnoscuro'); for (let z = -4.6; z < 7.4; z += 1.2) m.deco(-21.8, 3.1, z, -11, 3.24, z + .18, 'legnoscuro'); for (const x of [-21, -16.4, -11.8]) m.deco(x - .1, 2.96, -4.6, x + .1, 3.12, 7.2, 'legnoscuro'); m.box(-19.8, 3.24, -3, -13.4, 3.4, 5.4, 'muschio').prop('tavolo', -16.4, .1, 1.2).prop('tavolo', -16.4, .1, -2).prop('panchina', -20.4, .1, 2, 90).prop('vaso', -12.4, .1, 5.6);
    // giardino: aiuole di girasoli, siepi e gazebo
    for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) m.prop('girasole', -11.8 + i * 1.25, .35, 13.5 + j * 1.1, i * 40 + j * 70, 1 + (i % 2) * .15, null, false).prop('girasole', 4.6 + i * 1.25, .35, 19 + j * 1.1, i * 60 + j * 30, 1 + (i % 2) * .15, null, false); m.box(-12.6, 0, 13, -6, .4, 15.2, 'cotto').clip(-12.6, .4, 13, -6, 2.1, 15.2).box(3.8, 0, 18.5, 10.4, .4, 20.7, 'cotto').clip(3.8, .4, 18.5, 10.4, 2.1, 20.7);
    m.box(-20.6, 0, 11.6, -15, .4, 21, 'cotto').box(-20.6, .4, 11.6, -20.2, 1.3, 21, 'panna').box(-20.2, .4, 20.6, -15, 1.3, 21, 'panna').box(3, 0, 14, 10.6, 1.15, 15, 'muschio').box(-9.6, 0, 18.4, -3, 1.15, 19.4, 'muschio').box(12, 0, 16.6, 13, 1.15, 21, 'muschio').prop('auto', 18.4, 0, 18.4, 20, 1, ['#e0683a', '#f3e6c8']); posts(m, [[-20.4, 11.8], [-15.2, 11.8], [-20.4, 20.8], [-15.2, 20.8]], .4, 3, .18, 'panna'); m.box(-21, 3, 11.2, -14.6, 3.16, 21.4, 'panna').gable(-20.8, 11.4, -14.8, 21.2, 3.16, 1.4, 'z', 'tegole', .2).prop('divano', -18.8, .4, 16.4, 90, 1, ['#e0a030', '#f6efe0']);
    m.prop('ombrellone', -9.6, 0, 3.4, 0, 1.1, ['#3f8fa0', '#f6efe0']).prop('ombrellone', 9.8, 0, 8.6, 0, 1.1, ['#e0683a', '#f6efe0']).prop('panchina', -9.8, 0, 6.6, 90).prop('panchina', 9.6, 0, 4, 270).prop('cassa', 11.6, 0, -4.4).prop('vaso', -8.6, 0, -5.8).prop('vaso', 8.4, 0, -5.8).prop('cipresso', -10.2, 0, -4.6).prop('cipresso', 10.4, 0, 12.4).prop('cipresso', -2.8, 0, 15.2).prop('cipresso', 21.4, 0, 11).prop('cipresso', -21.8, 0, 9.6);
    hills(m, 'collina', 96); ringFar(m, 'cipresso', 22, 30, 1.6); ringFar(m, 'casetta', 5, 52, 1.2, [['#e8b07a', '#b5573f', 'sole'], ['#ecd08a', '#b5573f', 'sole']]);
    [[-10, .06, -12], [8, .06, -13], [0, .06, -13], [-8, 3.3, -14.6], [8, 3.3, -14], [0, 3.3, -12], [-12, 3.3, -8.6], [6, 3.3, -8.6], [17, 3.3, 0], [18, .06, 1], [-19, .1, 5], [-13.6, .1, -3], [-18, 0, -12.4], [19, 0, -12], [20, 0, 13.6], [0, .05, 20], [-12, 0, 20], [8, 0, 17], [-10.6, 0, 10], [3, .05, -3]].forEach(p => m.spawn(...p));
    [[0, -.55, 6], [0, 3.3, -18.6], [19.4, 3.3, 6.6], [-16.4, .4, 14], [8, 0, 21.6], [-18, .1, -.4], [18, 0, -18]].forEach(p => m.medkit(...p)); return m;
  }

  function fabbrica() {
    const m = new B('fabbrica', 'Fabbrica di Panettoni', 22, { bake: 3.2, sky: 'giorno', fog: [0xe8cfae, .005], sun: { dir: [.3, .9, .25], c: [1, .92, .8], w: 4 }, amb: [.55, .62, .78], weather: 'niente' }), L = [1, .80, .52];
    m.box(-22, -1, -22, 22, 0, 22, 'piastrelle').bounds(); walls(m, 22, 8.5, 'panna', null); for (const s of S2) m.deco(-21.2, 0, s * 21.2, 21.2, 1.2, s * 21.12, 'ciliegia').deco(s * 21.2, 0, -21.1, s * 21.12, 1.2, 21.1, 'ciliegia').deco(-21.2, 3.2, s * 21.2, 21.2, 4.2, s * 21.12, 'menta').deco(s * 21.2, 3.2, -21.1, s * 21.12, 4.2, 21.1, 'menta');
    m.slab(-22, -22, 22, 22, 8.8, .3, 'panna', [-7, -7, 7, 7]); for (const u of [-14, -7, 7, 14]) m.deco(-21.2, 7.9, u - .15, 21.2, 8.5, u + .15, 'ciliegia'); for (const u of [-3.5, 0, 3.5]) m.deco(u - .08, 8.55, -7, u + .08, 8.75, 7, 'ciliegia');
    // ballatoio ad anello e ponte
    for (const s of S2) {
      m.box(-21.2, 2.98, s * 21.2, 21.2, 3.2, s * 16.6, 'legno').box(s * 21.2, 2.98, -16.6, s * 16.6, 3.2, 16.6, 'legno'); posts(m, [-16.8, -8.4, 0, 8.4, 16.8].map(u => [u, s * 16.8]).concat([[s * 16.8, -10.6], [s * 16.8, 10.6]]), 0, 2.98, .22, 'ciliegia');
      const a = s < 0 ? [[-16.6, -13.2], [-10.4, 16.6]] : [[-16.6, 10.4], [13.2, 16.6]]; for (const [p, q] of a) m.rail('x', s * 16.68, p, q, 3.2, 'ciliegia'); const b = s < 0 ? [[-16.6, -1.6], [1.6, 5.8], [8.6, 16.6]] : [[-16.6, -8.6], [-5.8, -1.6], [1.6, 16.6]]; for (const [p, q] of b) m.rail('z', s * 16.68, p, q, 3.2, 'ciliegia');
      m.ramp(s * 13.2, 0, s * 11, s * 10.4, 3.2, s * 16.6, s > 0 ? '+z' : '-z', 'acciaio', { stairs: 1 }).ramp(s * 11, 0, -s * 8.6, s * 16.6, 3.2, -s * 5.8, s > 0 ? '+x' : '-x', 'acciaio', { stairs: 1 });
      m.rail('x', s * 1.52, -16.6, 16.6, 3.2, 'ciliegia');
      // forni sotto il ballatoio, nastri e impastatrici
      for (const x of [-13, -4.5, 4.5, 13]) m.prop('forno', x, 0, s * 20.1, s < 0 ? 0 : 180, 1, x * s > 0 ? ['#c8433a'] : ['#3f8f86']).light(x, 1.8, s * 17.6, [1, .62, .32], 28);
      m.box(-9, 0, s * 9.6, -1.4, .95, s * 8.4, 'acciaio').box(1.4, 0, s * 9.6, 9, .95, s * 8.4, 'acciaio').deco(-9.05, .95, s * 9.5, -1.35, 1.02, s * 8.5, 'legnoscuro').deco(1.35, .95, s * 9.5, 9.05, 1.02, s * 8.5, 'legnoscuro'); for (const x of [-7.8, -5.6, -3.2, 3.2, 5.6, 7.8]) m.prop('panettone', x, 1.02, s * 9, x * 30, .85, null, false).clip(x - .35, 1.02, s * 9 - .35, x + .35, 1.75, s * 9 + .35);
      m.prop('impastatrice', s * 7.4, 0, s * 4.4, s * 90, 1, ['#3f8f86']).prop('panettone', -s * 6.6, 0, s * 4.4, 0, 2.6).prop('cassa', s * 13.8, 0, s * 3).prop('cassa', s * 13.8, 0, s * 4.3).prop('cassa', s * 13.8, 1.2, s * 3.6, 0, .9).prop('pallet', -s * 13.6, 0, s * 10.4).prop('muletto', -s * 13.4, 0, s * 13.6, 90, 1, ['#d9a02b', '#7a2b2b']).prop('scaffale', s * 20.6, 0, -11, 90).prop('scaffale', s * 20.6, 0, 11, 90).prop('scaffale', s * 20.6, 0, 3.4, 90).prop('botte', s * 20.4, 0, 0).prop('regalo', s * 19.8, 0, -4, 0, 1, ['#c8433a', '#f3e6c8']);
      m.prop('regalo', s * 19.8, 3.2, s * 19.6, 0, 1.1, ['#c8433a', '#f3e6c8']).prop('regalo', s * 18.4, 3.2, s * 20, 0, .8, ['#3f8f86', '#f0c860']).prop('scrivania', -s * 18.8, 3.2, s * 18.8, 0).prop('tavolo', -s * 5, 3.2, s * 19.4).prop('cassa', s * 6, 3.2, s * 20).prop('cassa', s * 20, 3.2, s * 8).prop('panettone', -s * 20, 3.2, s * 9, 0, 1.3).prop('scaffale', s * 1, 3.2, s * 20.7).box(-2.6, 0, s * 5.8, 2.6, 1.15, s * 5.3, 'ciliegia').box(-s * 11.6, 0, s * 1.2, -s * 11, 2.2, -s * 3, 'menta');
      for (const x of [-11, 0, 11]) m.light(x, 6.4, s * 11, L, 190, .4); m.light(s * 13, 6.4, 0, L, 190, .4).light(s * 19, 2.5, -8, L, 35).light(s * 19, 2.5, 8, L, 35).light(s * 19, 5.8, s * 19, L, 70).light(-s * 19, 5.8, s * 19, L, 70);
    }
    m.box(-16.6, 2.98, -1.6, 16.6, 3.2, 1.6, 'legno'); posts(m, [[-8.4, 0], [8.4, 0]], 0, 2.98, .3, 'ciliegia'); m.prop('cassa', 0, 0, 0, 0, 1.1).light(0, 2.4, 2.4, L, 22).light(0, 2.4, -2.4, L, 22);
    [[-18, 0, -14], [18, 0, 14], [-9, 0, -18], [9, 0, 18], [0, 0, -18], [0, 0, 18], [-18, 0, 7], [18, 0, -7.4], [-18.6, 3.2, -6], [18.6, 3.2, 5.6], [10, 3.2, -18.6], [-10, 3.2, 18.6], [0, 3.2, 0], [18.6, 3.2, -17], [-18.6, 3.2, 16], [0, 0, -11.6], [0, 0, 11.6], [-10.6, 0, 6.8], [10.6, 0, -11.6], [-3, 0, 3]].forEach(p => m.spawn(...p));
    [[0, 0, -7], [0, 0, 7], [-7, 3.2, 0], [7, 3.2, 0], [-18.6, 0, -8], [18.6, 0, 8], [0, 3.2, -18.4], [0, 3.2, 18.4]].forEach(p => m.medkit(...p)); return m;
  }

  function arena() {
    const m = new B('arena', 'Arena Coriandoli', 24, { bake: 4, sky: 'giorno', fog: [0xf0dcc0, .005], sun: { dir: [-.5, .75, .4], c: [1, .92, .76], w: 4.6 }, amb: [.52, .62, .82], weather: 'coriandoli', apron: around('neve', 0xc9b27c, 24) });
    m.box(-24, -1, -24, 24, 0, 24, 'sabbia').bounds(); const P = ['turchese', 'panna', 'arancio', 'panna'];
    for (let i = 0; i < 16; i++) for (const s of S2) { const u = -24 + i * 3; m.box(u, 0, s * 24, u + 3, 4, s * 23.2, P[i % 4]); const a = Math.max(-23.2, u), b = Math.min(23.2, u + 3); m.box(s * 24, 0, a, s * 23.2, 4, b, P[(i + 2) % 4]); } for (const s of S2) m.deco(-24.1, 4, s * 24.1, 24.1, 4.2, s * 23.1, 'viola').deco(s * 24.1, 4, -23.1, s * 23.1, 4.2, 23.1, 'viola');
    // podio a gradoni
    m.box(-5.4, 0, -5.4, 5.4, 1.2, 5.4, 'turchese').deco(-5.5, 1.08, -5.5, 5.5, 1.22, 5.5, 'panna').box(-2.8, 1.2, -2.8, 2.8, 2.4, 2.8, 'arancio').deco(-2.9, 2.28, -2.9, 2.9, 2.42, 2.9, 'panna').prop('tamburo', 0, 2.42, 0, 0, 1, ['#7a4fb0', '#f3e6c8']);
    m.ramp(-1.6, 0, -9, 1.6, 1.2, -5.4, '+z', 'legno').ramp(-1.6, 0, 5.4, 1.6, 1.2, 9, '-z', 'legno').ramp(-9, 0, -1.6, -5.4, 1.2, 1.6, '+x', 'legno').ramp(5.4, 0, -1.6, 9, 1.2, 1.6, '-x', 'legno').ramp(2.8, 1.2, -2.6, 5.3, 2.4, -1, '-x', 'legno').ramp(-5.3, 1.2, 1, -2.8, 2.4, 2.6, '+x', 'legno');
    for (const s of S2) {
      // gradinate
      for (let i = 0; i < 6; i++) m.box(-11, 0, s * (17.2 + i), 11, .45 * (i + 1), i < 5 ? s * (18.2 + i) : s * 23.2, i % 2 ? 'panna' : s > 0 ? 'viola' : 'ciliegia'); m.box(-4.4, 2.7, s * 22.4, 4.4, 3.8, s * 22.1, 'legno').prop('palloncini', -10, 2.7, s * 22.8, 0, 1, null, false).prop('palloncini', 10, 2.7, s * 22.8, 60, 1, null, false);
      // torrette laterali
      m.box(s * 23.2, 2.6, -5.5, s * 17.8, 2.8, 5.5, 'legno').rail('z', s * 17.88, -5.5, 5.5, 2.8, 'viola').ramp(s * 23.2, 0, 5.5, s * 20.6, 2.8, 11, '-z', 'legno').ramp(s * 23.2, 0, -11, s * 20.6, 2.8, -5.5, '+z', 'legno').rail('x', 5.42, s < 0 ? -20.6 : 17.8, s < 0 ? -17.8 : 20.6, 2.8, 'viola').rail('x', -5.42, s < 0 ? -20.6 : 17.8, s < 0 ? -17.8 : 20.6, 2.8, 'viola'); posts(m, [-5.2, 0, 5.2].map(z => [s * 18.1, z]), 0, 2.6, .2, 'legnoscuro'); m.prop('balla', s * 21.6, 2.8, 0, 90).prop('balla', s * 21.6, 0, 1.6, 90);
      m.box(s * 12, 0, -3, s * 12.8, 2.3, 3, 'viola').deco(s * 11.95, 2.3, -3.05, s * 12.85, 2.42, 3.05, 'panna').box(-3, 0, s * 12.2, 3, 2.3, s * 13, 'ciliegia').deco(-3.05, 2.3, s * 12.15, 3.05, 2.42, s * 13.05, 'panna');
    }
    // tendoni negli angoli
    X4.forEach(([a, b], k) => {
      const f = {}, c = ['turchese', 'arancio', 'ciliegia', 'viola'][k]; f[a < 0 ? 'e' : 'w'] = [['g', b * 18.6]]; f[b < 0 ? 's' : 'n'] = [['g', a * 18.6]]; const x0 = Math.min(a * 14.2, a * 23.1), z0 = Math.min(b * 14.2, b * 23.1);
      m.house(x0, z0, x0 + 8.9, z0 + 8.9, 3.4, [f], 'panna', c, { floor: 'legno' }).slab(x0 + .3, z0 + .3, x0 + 8.6, z0 + 8.6, 3.4, .2, c).gable(x0, z0, x0 + 8.9, z0 + 8.9, 3.4, 2.8, k % 3 ? 'x' : 'z', c, .5).light(a * 18.6, 2.8, b * 18.6, [1, .85, .6], 60).prop('tamburo', a * 21.4, .06, b * 21.4, 0, 1, ['#d8483a', '#f3e6c8']).prop('cassa', a * 21.8, .06, b * 16).prop('balla', a * 16.4, .06, b * 21.8);
      m.prop('balla', a * 9.6, 0, b * 6.4, k * 90).prop('balla', a * 9.6, k % 2 ? .9 : 0, b * (k % 2 ? 6.4 : 8), k * 90).prop('tamburo', a * 6.6, 0, b * 10.4, 0, 1, [['#d8483a', '#2f8f9a', '#e08a2e', '#7a4fb0'][k], '#f3e6c8']).box(a * 14.6, 0, b * 8.4, a * 17, 1.15, b * 9.4, ['arancio', 'turchese', 'viola', 'ciliegia'][k]).prop('palloncini', a * 13.4, 0, b * 13.4, k * 40, 1, null, false); m.wires.push([[a * 14, 4.6, b * 14], [0, 7, 0]]);
    });
    m.box(-.12, 2.42, -.12, .12, 7.2, .12, 'legnoscuro'); hills(m, 'collina', 98); ringFar(m, 'cipresso', 14, 34, 1.7);
    [[-18, .06, -18], [18, .06, -18], [-18, .06, 18], [18, .06, 18], [-20, 2.8, -3], [20, 2.8, 3], [-8, 2.25, -21.7], [8, 2.25, 21.7], [0, 0, -15], [0, 0, 15], [-15, 0, 0], [15, 0, 0], [-4, 1.22, -4], [4, 1.22, 4], [-12, 0, -9], [12, 0, 9], [12, 0, -10], [-12, 0, 10], [-19.4, 0, -2.6], [19.4, 0, -2.6]].forEach(p => m.spawn(...p));
    [[0, 2.42, 1.9], [-20, 2.8, 3.6], [20, 2.8, -3.6], [0, 0, 10.4], [0, 0, -10.4], [-16.6, .06, 18.6], [16.6, .06, -18.6]].forEach(p => m.medkit(...p)); return m;
  }

  function lido() {
    const m = new B('lido', 'Lido Luna', 25, { bake: 1.7, sky: 'notte', fog: [0x1c2a55, .008], sun: { dir: [.4, .55, .7], c: [.62, .72, 1], w: 1.2 }, amb: [.20, .24, .46], weather: 'niente', sea: -1.6 }), R = [1, .45, .6], T = [.4, .85, 1];
    m.box(-25, -.4, -25, 25, 0, 25, 'tavolato').bounds(); for (const s of S2) m.rail('x', s * 24.85, -25, 25, 0, 'panna', 1.05).rail('z', s * 24.85, -25, 25, 0, 'panna', 1.05); for (let x = -22; x < 24; x += 7.3) for (const s of S2) m.deco(x - .3, -3, s * 24.2, x + .3, -.4, s * 24.8, 'legnoscuro').deco(s * 24.2, -3, x - .3, s * 24.8, -.4, x + .3, 'legnoscuro');
    // sala giochi a due piani
    m.house(-23, -23, -7, -12, 3.3, [{ s: [['g', -11], ['w', -20], ['w', -16]], e: [['d', -20]], w: [['d', -15]] }, { e: [['d', -16]], s: [['d', -20.5], ['w', -15], ['w', -10]] }], 'rosa', 'turchese', { floor: 'menta' }).slab(-22.7, -22.7, -7.3, -12.3, 3.3, .22, 'legno', [-21.8, -22.7, -16.2, -21.1]).ramp(-21.8, .06, -22.7, -16.2, 3.3, -21.1, '+x', 'turchese', { stairs: 1 }).rail('x', -21.05, -21.8, -16.3, 3.3, 'panna').slab(-22.7, -22.7, -7.3, -12.3, 6.6, .22, 'turchese').box(-23, 6.6, -23, -7, 7.4, -22.7, 'rosa').box(-23, 6.6, -12.3, -7, 7.4, -12, 'rosa').box(-23, 6.6, -22.7, -22.7, 7.4, -12.3, 'rosa').box(-7.3, 6.6, -22.7, -7, 7.4, -12.3, 'rosa');
    for (const [x, z] of [[-20.6, -18.2], [-18, -18.2], [-15.4, -18.2], [-12.8, -18.2]]) m.prop('cabinato', x, .06, z, 0, 1, [['#d8486a', '#2f8f9a', '#e0a030', '#7a4fb0'][Math.round(-x) % 4]]); m.prop('cabinato', -9, 3.3, -21.8, 0, 1, ['#2f8f9a']).prop('cabinato', -10.6, 3.3, -21.8, 0, 1, ['#d8486a']).prop('divano', -14, 3.3, -16.6, 180, 1, ['#2f8f9a', '#f3e6c8']).prop('tavolo', -20, 3.3, -17).light(-15, 2.7, -15, R, 60).light(-12, 2.7, -20.6, T, 50).light(-15, 5.8, -17.5, undefined, 70);
    // balconata che scende verso le cabine
    m.box(-23, 3.08, -12, -18, 3.3, -8, 'tavolato').rail('z', -18.08, -12, -8, 3.3, 'panna').rail('z', -22.92, -12, -8, 3.3, 'panna').ramp(-22.8, 0, -8, -20, 3.3, -2, '-z', 'turchese', { stairs: 1 }).rail('x', -8.08, -20, -18, 3.3, 'panna'); posts(m, [[-18.3, -8.3]], 0, 3.08, .2, 'panna');
    // gelateria con terrazza e passerella
    m.house(7, -23, 21, -13, 3.3, [{ s: [['b', 10], ['d', 18.8]], w: [['d', -20]], e: [['d', -18]] }], 'menta', 'ciliegia', { floor: 'piastrelle' }).slab(7.3, -22.7, 20.7, -13.3, 3.3, .22, 'tavolato').box(7, 3.3, -23, 21, 4.1, -22.7, 'menta').box(20.7, 3.3, -22.7, 21, 4.1, -13, 'menta').box(7, 3.3, -22.7, 7.3, 4.1, -17.6, 'menta').box(7, 3.3, -14.4, 7.3, 4.1, -13, 'menta').box(7.3, 3.3, -13.3, 13, 4.1, -13, 'menta').box(16, 3.3, -13.3, 20.7, 4.1, -13, 'menta').ramp(13, 0, -13, 16, 3.3, -7, '-z', 'ciliegia', { stairs: 1 });
    m.box(-7, 3.08, -17.6, 7, 3.3, -14.4, 'tavolato').rail('x', -17.52, -7, 7, 3.3, 'panna').rail('x', -14.48, -7, 7, 3.3, 'panna'); posts(m, [[-2.6, -17.3], [2.6, -17.3], [-2.6, -14.7], [2.6, -14.7]], 0, 3.08, .2, 'panna'); m.box(8.4, .06, -17, 13.4, 1.1, -16.2, 'ciliegia').deco(8.3, 1.1, -17.1, 13.5, 1.18, -16.1, 'panna').prop('scaffale', 11, .06, -22.2).prop('scaffale', 15, .06, -22.2).prop('tavolo', 18, .06, -20.4).prop('ombrellone', 11, 3.3, -19, 0, 1, ['#d8486a', '#f3e6c8']).prop('tavolo', 11, 3.3, -19, 0, .8).prop('ombrellone', 18, 3.3, -18, 0, 1, ['#2f8f9a', '#f3e6c8']).prop('tavolo', 18, 3.3, -18, 0, .8).light(14, 2.7, -18, undefined, 80).light(14, 5.6, -18.4, undefined, 40);
    // giostra dei pesci
    m.prop('giostra', 0, 0, 0, 0, 1, ['#d8486a', '#f3e6c8', '#2f8f9a'], false).clip(-3.2, 0, -1.6, 3.2, .4, 1.6).clip(-1.6, 0, -3.2, 1.6, .4, 3.2).clip(-2.5, 0, -2.5, 2.5, .4, 2.5).clip(-.8, .4, -.8, .8, 3.8, .8); for (const [a, b] of X4) m.light(a * 2.2, 3, b * 2.2, [1, .75, .45], 28);
    // cabine a righe, spiaggetta
    [[-22.4, 1, 0], [-22.4, 3.6, 1], [-22.4, 6.2, 2], [-13.6, -4.4, 1], [-13.6, -1.8, 0], [-13.6, 4.4, 2], [-13.6, 7, 1]].forEach(([x, z, c]) => m.prop('capanno', x, 0, z, x < -20 ? 90 : 270, 1, [['#d8486a', '#2f8f9a', '#e0a030'][c], '#f6efe0'])); m.box(-24.4, 0, 10.4, -7.6, .14, 24.4, 'sabbia').prop('ombrellone', -20, .14, 14, 0, 1.1, ['#d8486a', '#f3e6c8']).prop('ombrellone', -13, .14, 20.6, 0, 1.1, ['#2f8f9a', '#f3e6c8']).prop('ombrellone', -10.4, .14, 14, 0, 1.1, ['#e0a030', '#f3e6c8']).box(-18.4, .14, 16.6, -14, 1.2, 17.6, 'sabbia').box(-12, .14, 16, -11, 1.2, 18.6, 'sabbia').prop('roccia', -22, .14, 21.6, 0, 1.2).prop('roccia', -9.4, .14, 22, 70, 1).prop('palma', -23, .14, 17.4, 40).prop('palma', -9, 0, 9, 100, 1.1).prop('palma', 9, 0, 9.4, 10, 1.1);
    // pesce luna su piedistallo
    m.box(-1.8, 0, 14.2, 1.8, 1.1, 17.8, 'turchese').deco(-2, 1, 14, 2, 1.12, 18, 'panna').prop('pesceluna', 0, 1.12, 16, 0, 1, null, false).clip(-1.4, 1.1, 15.6, 1.4, 4.4, 16.4).light(0, 3, 18.4, T, 40).light(0, 3, 13.6, T, 40);
    // palco a conchiglia
    m.box(10, 0, 13, 23.4, 1.1, 23.4, 'legno').ramp(12, 0, 10.4, 15, 1.1, 13, '+z', 'panna', { stairs: 1 }).ramp(7.4, 0, 19, 10, 1.1, 22, '+x', 'panna', { stairs: 1 }).prop('conchiglia', 17.4, 1.1, 22.6, 180, 1, ['#e58aa4', '#f6e2e0']).prop('cassa', 12, 1.1, 21.6).prop('cassa', 21.6, 1.1, 15).prop('tamburo', 15.4, 1.1, 18, 0, 1, ['#2f8f9a', '#f3e6c8']).prop('tamburo', 19.4, 1.1, 18.4, 0, .8, ['#d8486a', '#f3e6c8']).light(17.4, 4, 18.6, R, 80).light(21.6, 3.4, 20.6, T, 30);
    // pista delle macchinine
    for (const s of S2) m.box(10, 0, 2 + s * 6, 14.4, .75, 2 + s * 5.6, 'ciliegia').box(17.6, 0, 2 + s * 6, 23, .75, 2 + s * 5.6, 'ciliegia'); m.box(10, 0, -3.6, 10.4, .75, .4, 'ciliegia').box(10, 0, 3.6, 10.4, .75, 7.6, 'ciliegia').box(22.6, 0, -3.6, 23, .75, 7.6, 'ciliegia').box(10.4, 0, -3.6, 22.6, .04, 7.6, 'acciaio').prop('auto', 13, .04, 4.6, 40, .62, ['#d8486a', '#f3e6c8']).prop('auto', 19.4, .04, 5, 100, .62, ['#2f8f9a', '#f3e6c8']).prop('auto', 16.4, .04, .4, 200, .62, ['#e0a030', '#7a2b2b']).prop('auto', 20.4, .04, -1.4, 320, .62, ['#7a4fb0', '#f3e6c8']); posts(m, [[10.2, -3.8], [22.8, -3.8], [10.2, 7.8], [22.8, 7.8]], 0, 4, .14, 'panna');
    m.wires.push([[10.2, 4, -3.8], [22.8, 4, 7.8]], [[22.8, 4, -3.8], [10.2, 4, 7.8]], [[-7, 5.6, -13], [0, 5.6, 0]], [[7, 4.4, -13], [0, 5.6, 0]], [[-6, 3.2, 8], [0, 5.6, 0]], [[6, 3.2, 8], [0, 5.6, 0]]); m.light(16.4, 3.6, 2, undefined, 70);
    [[-6, 8], [6, 8], [-6, -8], [6, -8.6], [-18, 9.4], [23.6, 10], [-4.4, 22], [6, 23.4]].forEach(([x, z]) => m.lamp(x, 0, z)); m.prop('bancarella', -8.2, 0, 0, 90, 1, ['#d8486a', '#f3e6c8']).prop('bancarella', 6.8, 0, 3.4, 270, 1, ['#2f8f9a', '#f3e6c8']).light(-8.2, 1.95, 0, undefined, 28, .1).light(6.8, 1.95, 3.4, undefined, 28, .1).prop('panchina', 0, 0, 9).prop('panchina', 0, 0, -9, 180).prop('cassa', 3, 0, -20).prop('cassa', -3.4, 0, -21).prop('cassa', 22.8, 0, -10).prop('botte', 7, 0, -10.6).prop('palloncini', -5, 0, 4.6, 0, 1, null, false).prop('palloncini', 5, 0, -5, 50, 1, null, false).prop('cassa', 5, 0, 19.4).prop('cassa', -17.4, 0, -4.6);
    m.prop('vela', -50, -1.4, 40, 40, 1.4, ['#f3ead8', '#7a3b2a'], false).prop('vela', 44, -1.4, 60, 100, 1.6, ['#d8486a', '#2b2b30'], false).prop('vela', 62, -1.4, -20, 10, 1.5, ['#2f8f9a', '#f0e6d2'], false); [[-80, -120], [-20, -130], [50, -125], [110, -90], [-125, -50]].forEach(([x, z], i) => m.prop('collina', x, -4, z, i * 60, 2.1, null, false));
    [[-20, .06, -16], [-9, .06, -14], [-12, 3.3, -14], [-19, 3.3, -14.4], [-20, 3.3, -10], [0, 3.3, -16], [18, 3.3, -15], [18, .06, -15], [0, 0, -22], [23, 0, -17], [-18, 0, 2], [-20, .14, 18], [-11, .14, 22.8], [0, 0, 21], [18, 1.1, 15.4], [16.4, .04, 6], [21, .04, 2], [8.4, 0, 12], [-4, 0, 11], [-10.6, 0, -8]].forEach(p => m.spawn(...p));
    [[-20.6, 3.3, -14.2], [14, 3.3, -21], [0, 0, -12], [-18, 0, 6], [-15.6, .14, 22], [16.4, .04, 3], [20, 1.1, 21], [0, 0, 12]].forEach(p => m.medkit(...p)); return m;
  }
  return { caserma, rocca, serra, villa, fabbrica, arena, lido };
};
