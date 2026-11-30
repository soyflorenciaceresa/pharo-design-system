// Regenera, dentro de tokens/tokens.css, el bloque entre FIGMA:START y FIGMA:END con TODAS las variables
// de Figma (src/data/figmaTokens.js), con el mismo nombre y la misma cadena de alias que allá:
//   Primitives → Alias → Maps → Responsive (modo Desktop).
// Nombre: "color/primary/default" → "--color-primary-default". Un alias apunta con var() a su primitivo.
// Lo que está fuera de ese bloque (compatibilidad y tokens solo de código) se mantiene a mano.
//   Uso: npm run tokens:css
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { COLLECTIONS } from '../src/data/figmaTokens.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const target = path.resolve(here, '../tokens/tokens.css');

const cssName = (n) => '--' + n.replace(/\//g, '-');
const primitiveValue = (t) => {
  const v = t.values[0];
  if (/^#/.test(v)) return v;
  if (t.name === 'font-family/base') return `"${v}", system-ui, -apple-system, sans-serif`;
  if (/^(spacing|radius|border-width|font-size)\//.test(t.name)) return `${v}px`;
  if (/^line-height\//.test(t.name)) return String(Number(v) / 100);
  if (/^letter-spacing\//.test(t.name)) return `${v}em`;
  return v; // font-weight y otros números sin unidad
};

// Orden y nombres: lo que define una capa posterior (p. ej. Responsive) pisa a la anterior con el mismo nombre.
const entries = new Map();
const group = new Map();
for (const col of COLLECTIONS) {
  for (const t of col.tokens) {
    const name = cssName(t.name);
    const isAlias = t.values[0].startsWith('→');
    if (isAlias && cssName(t.values[0].slice(1)) === name) continue; // alias con el mismo nombre que su primitivo
    const value = isAlias ? `var(${cssName(t.values[0].slice(1))})` : primitiveValue(t);
    entries.delete(name); // la definición más reciente (capa posterior) queda al final
    entries.set(name, value);
    group.set(name, [col.name]);
  }
}

const lines = [];
let current = null;
for (const [name, value] of entries) {
  const col = group.get(name)[0];
  if (col !== current) {
    lines.push('', `  /* ── Figma · ${col}${col === 'Responsive' ? ' (modo Desktop)' : ''} ── */`);
    current = col;
  }
  lines.push(`  ${name}: ${value};`);
}
const block = lines.join('\n').replace(/^\n/, '');

let css = readFileSync(target, 'utf8');
const re = /( *\/\* FIGMA:START[^\n]*\*\/\n)[\s\S]*?(  \/\* FIGMA:END \*\/)/;
if (!re.test(css)) throw new Error('tokens.css no tiene los marcadores FIGMA:START / FIGMA:END.');
css = css.replace(re, (_, a, b) => a + block + '\n\n' + b);
writeFileSync(target, css);
console.log(`tokens.css: ${entries.size} variables de Figma generadas.`);
