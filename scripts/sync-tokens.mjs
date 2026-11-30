// Regenera src/data/figmaTokens.js (lo que muestran Foundations y Tokens en la web) a partir de un
// export de las variables de Figma, regenera el bloque de Figma de tokens/tokens.css y corre el chequeo.
//
//   1. Correr scripts/figma-export.snippet.js con `use_figma` y guardar el JSON en figma-export/variables.json
//   2. npm run tokens:sync            (o: node scripts/sync-tokens.mjs ruta/al/export.json)
//
// Solo toca los bloques de datos (PRIMITIVES / ALIAS / MAPS / RESPONSIVE); el resto del archivo queda igual.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
const input = path.resolve(process.cwd(), process.argv[2] || path.join(here, '../figma-export/variables.json'));
const target = path.join(here, '../src/data/figmaTokens.js');

const data = JSON.parse(readFileSync(input, 'utf8'));
const BLOCKS = { Primitives: 'PRIMITIVES', Alias: 'ALIAS', Maps: 'MAPS', Responsive: 'RESPONSIVE' };

let src = readFileSync(target, 'utf8');
const summary = [];
for (const [colName, constName] of Object.entries(BLOCKS)) {
  const col = data.collections.find((c) => c.name === colName);
  if (!col) throw new Error(`El export no tiene la colección "${colName}".`);
  const lines = col.variables.map((v) => {
    const parts = [v.name, ...v.values];
    const hasMeta = v.scopes.length || v.description;
    if (hasMeta) parts.push(v.scopes.join(','));
    if (v.description) parts.push(v.description);
    return parts.join('|');
  });
  const re = new RegExp('(const ' + constName + ' = `\\n)[\\s\\S]*?(\\n`;)');
  if (!re.test(src)) throw new Error(`No encontré el bloque ${constName} en figmaTokens.js.`);
  src = src.replace(re, (_, a, b) => a + lines.join('\n').replace(/\$/g, '$$$$') + b);
  summary.push(`${colName}: ${lines.length}`);
}

writeFileSync(target, src);
console.log(`figmaTokens.js actualizado (${summary.join(' · ')})\n`);
const gen = spawnSync(process.execPath, [path.join(here, 'generate-tokens-css.mjs')], { stdio: 'inherit' });
if (gen.status) process.exit(gen.status);
const check = spawnSync(process.execPath, [path.join(here, 'check-tokens.mjs')], { stdio: 'inherit' });
process.exit(check.status ?? 0);
