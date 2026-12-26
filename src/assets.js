import * as THREE from 'three';
export const A = {}; // chars, weapons, borgo, porto
const cache = {};
const VER = typeof ASSETS === 'undefined' ? {} : ASSETS; export const url = f => `assets/${f}?v=${VER[f] || 0}`; // impronta messa dal build: json e bin restano sempre della stessa versione
async function bin(name) {
  const [h, b] = await Promise.all([fetch(url(name + '.json')).then(r => r.json()), fetch(url(name + '.bin')).then(r => r.arrayBuffer())]); h.buf = b; return A[name] = h;
}
export const load = name => cache[name] ||= bin(name).catch(e => { delete cache[name]; throw e; });
const T = { pos: [Int16Array, 3], nor: [Int8Array, 3], sn: [Int8Array, 3], zone: [Uint8Array, 1], ao: [Uint8Array, 1], jo: [Uint8Array, 4], we: [Uint8Array, 4], reg: [Uint8Array, 1] };
export function piece(set, name) {
  const h = A[set], e = h.pieces[name]; if (!e) return null; if (e.d) return e.d; const d = { n: e.n, meta: e, scale: 1 / (h.scale || 16000) };
  for (const k in T) if (e[k] !== undefined) d[k] = new T[k][0](h.buf, e[k], e.n * T[k][1]); d.idx = new Uint16Array(h.buf, e.idx, e.i); return e.d = d;
}
const tl = new THREE.TextureLoader();
export const texture = (url, srgb = true) => cache[url] ||= tl.loadAsync(url).then(t => { t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; return t; });
