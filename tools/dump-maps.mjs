// Esporta le mappe in JSON per Blender: node tools/dump-maps.mjs <cartella>
import { MAPS, MATS } from '../src/maps.js'; import { writeFileSync } from 'fs';
for (const [k, f] of Object.entries(MAPS)) { const m = f(); writeFileSync(`${process.argv[2]}/${k}.json`, JSON.stringify({ ...m, mats: MATS })); console.log(k, m.boxes.length, 'box', m.ramps.length, 'rampe', m.props.length, 'oggetti'); }
