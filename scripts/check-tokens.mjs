// Compara las variables de Figma (src/data/figmaTokens.js) con tokens/tokens.css.
// Uso: npm run tokens:check   (sale con código 1 si hay valores distintos)
//
// Regla de nombres Figma → CSS: "color/primary/default" → "--color-primary-default".
// Se compara el valor ya resuelto (siguiendo alias y var()) y, en Responsive, el modo Desktop.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { COLLECTIONS, resolve } from '../src/data/figmaTokens.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const css = readFileSync(path.resolve(here, '../tokens/tokens.css'), 'utf8');

const vars = new Map();
for (const m of css.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) if (!vars.has(m[1])) vars.set(m[1], m[2].trim());

function cssValue(name, seen = new Set()) {
  let v = vars.get(name);
  if (v === undefined || seen.has(name)) return undefined;
  seen.add(name);
  const ref = v.match(/^var\((--[\w-]+)(?:\s*,\s*([^)]+))?\)$/);
  return ref ? cssValue(ref[1], seen) ?? ref[2]?.trim() : v;
}

const norm = (v) => {
  if (v == null) return v;
  let s = String(v).trim().toLowerCase().replace(/\s+/g, ' ').replace(/^"|"$/g, '');
  if (/^#[0-9a-f]{3}$/.test(s)) s = '#' + [...s.slice(1)].map((c) => c + c).join('');
  s = s.replace(/^(-?\d*\.?\d+)(px|em)$/, '$1');
  if (s.includes(',')) s = s.split(',')[0].replace(/["']/g, '').trim(); // familias tipográficas: solo la principal
  return s;
};

const rows = { ok: 0, prim: 0, diff: [], missing: [] };
for (const col of COLLECTIONS) {
  for (const t of col.tokens) {
    const css_name = '--' + t.name.replace(/\//g, '-');
    const r = resolve(t.values[0], t);
    let expected = norm(r.value);
    if (/^line-height\//.test(r.root || t.name) && expected !== '?' && !isNaN(expected)) expected = String(Number(expected) / 100);
    const actual = norm(cssValue(css_name));
    if (actual === undefined && col.name === 'Primitives') rows.prim++;
    else if (actual === undefined) rows.missing.push({ col: col.name, name: t.name, css: css_name });
    else if (actual !== expected) rows.diff.push({ col: col.name, name: t.name, css: css_name, figma: expected, code: actual });
    else rows.ok++;
  }
}

console.log(`Tokens de Figma: ${COLLECTIONS.reduce((n, c) => n + c.tokens.length, 0)}`);
console.log(`  ✓ coinciden con tokens.css: ${rows.ok}`);
console.log(`  ≠ valor distinto:           ${rows.diff.length}`);
console.log(`  · sin variable en el CSS:   ${rows.missing.length}  (más ${rows.prim} primitivos, que el código no usa directo)`);
if (rows.diff.length) {
  console.log('\nValores distintos (Figma vs código):');
  for (const d of rows.diff) console.log(`  [${d.col}] ${d.name}  →  ${d.css}\n      Figma: ${d.figma}   código: ${d.code}`);
}
if (rows.missing.length && process.argv.includes('--missing')) {
  console.log('\nSin variable en el CSS:');
  for (const m of rows.missing) console.log(`  [${m.col}] ${m.name}  →  ${m.css}`);
}
// Regla: fuera de Primitives, un token siempre apunta a otro token (alias), nunca a un valor fijo.
const hardcoded = COLLECTIONS.filter((c) => c.name !== 'Primitives').flatMap((c) =>
  c.tokens.filter((t) => t.values.some((v) => !v.startsWith('→'))).map((t) => ({ col: c.name, name: t.name, value: t.values.join(' / ') })));
console.log(`  ! con valor fijo (deberían apuntar a un primitivo): ${hardcoded.length}`);
for (const h of hardcoded) console.log(`      [${h.col}] ${h.name} = ${h.value}`);
process.exit(rows.diff.length || hardcoded.length ? 1 : 0);
