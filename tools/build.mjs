// npm install three esbuild, poi: node tools/build.mjs [--watch]
import { createRequire } from 'module'; import path from 'path'; import { createHash } from 'crypto'; import { readdirSync, readFileSync } from 'fs';
const base = process.env.NPM_DIR ? path.resolve(process.env.NPM_DIR, 'x.js') : import.meta.url, esbuild = createRequire(base)('esbuild');
const ASSETS = Object.fromEntries(readdirSync('assets').filter(f => /\.(json|bin)$|^prev-/.test(f)).map(f => [f, createHash('sha1').update(readFileSync('assets/' + f)).digest('hex').slice(0, 8)]));
const r = await esbuild.build({ entryPoints: ['src/main.js'], bundle: true, define: { ASSETS: JSON.stringify(ASSETS) }, minify: true, format: 'esm', target: 'es2022', outfile: 'game.js', legalComments: 'linked', nodePaths: process.env.NPM_DIR ? [path.join(process.env.NPM_DIR, 'node_modules')] : [], metafile: true });
console.log((r.metafile.outputs['game.js'].bytes / 1024 | 0) + ' KB');
