// Verifica: ogni spawn/medikit e' libero e tutti sono raggiungibili tra loro.
import { MAPS } from '../src/maps.js'; import { World } from '../src/physics.js'; import { Nav } from '../src/nav.js'; let bad = 0;
for (const [k, f] of Object.entries(MAPS)) {
  const m = f(), w = new World(m); let t = performance.now(); const n = new Nav(w); console.log(k, 'nodi', n.N, 'principale', n.size, (performance.now() - t | 0) + 'ms');
  const P = [...m.spawns.map(p => ['spawn', p]), ...m.medkits.map(p => ['medkit', p])], ids = P.map(([, p]) => n.nearest(...p));
  P.forEach(([t, p], i) => { const g = w.ground(p[0], p[2], .25, p[1] + .6), b = w.blocked(p[0], g, p[2], .32, 1.75); if (b || Math.abs(g - p[1]) > .3) { bad++; console.log('  !', t, p, 'suolo', g.toFixed(2), b ? 'BLOCCATO' : ''); } });
  t = performance.now(); let c = 0; for (let i = 0; i < ids.length; i++) { const j = ids[0]; for (const [a, b] of [[ids[i], j], [j, ids[i]]]) { c++; if (!n.path(a, b)) { bad++; console.log('  ! nessun percorso', P[i], a === j ? 'verso' : 'da'); } } } console.log('  A* medio', ((performance.now() - t) / c).toFixed(2), 'ms');
}
console.log(bad ? bad + ' problemi' : 'OK'); process.exitCode = bad ? 1 : 0;
