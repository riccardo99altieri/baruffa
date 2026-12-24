// npm install three esbuild, poi: node tools/build.mjs [--watch]
import { createRequire } from 'module'; import path from 'path';
const base = process.env.NPM_DIR ? path.resolve(process.env.NPM_DIR, 'x.js') : import.meta.url, esbuild = createRequire(base)('esbuild');
const r = await esbuild.build({ entryPoints: ['src/main.js'], bundle: true, minify: true, format: 'esm', target: 'es2022', outfile: 'game.js', legalComments: 'linked', nodePaths: process.env.NPM_DIR ? [path.join(process.env.NPM_DIR, 'node_modules')] : [], metafile: true });
console.log((r.metafile.outputs['game.js'].bytes / 1024 | 0) + ' KB');
