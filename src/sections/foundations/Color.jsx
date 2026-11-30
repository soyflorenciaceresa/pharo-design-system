import { COLLECTIONS } from '../../data/figmaTokens.js';

const isHex = (v) => /^#[0-9a-f]{6}$/i.test(v);
const colorsOf = (name) =>
  COLLECTIONS.find((c) => c.name === name).tokens.filter((t) => t.name.startsWith('color/') && isHex(t.values[0]));

// Familias de Primitives (color/<familia>/<paso>), en el orden de la referencia; el resto después.
// Familias que son colores de módulo (acentos de Card-Module, Sidebar, etc.).
const MODULE_FAMILIES = ['amber', 'violet', 'cyan', 'pink', 'indigo'];
const FAMILY_ORDER = ['gray', 'blue', 'ink', 'red', 'green', 'yellow', 'amber'];

function buildFamilies() {
  const families = new Map();
  const add = (title, label, hex, sort) => {
    if (!families.has(title)) families.set(title, []);
    families.get(title).push({ label, hex, sort });
  };

  for (const t of colorsOf('Primitives')) {
    const [, family, step] = t.name.split('/');
    if (step === undefined) add('color/neutral', family, t.values[0], family === 'white' ? 0 : 1); // white / black
    else add(`color/${family}`, step, t.values[0], Number(step));
  }
  // Colores literales (no alias) de la colección Alias: acentos de módulo y similares.
  for (const t of colorsOf('Alias')) {
    const rest = t.name.replace(/^color\//, '');
    if (rest.startsWith('accent/')) add('color/accent', rest.replace('accent/', ''), t.values[0], 0);
    else add('color/otros', rest, t.values[0], 0);
  }

  const rank = (title) => {
    if (title === 'color/neutral') return -1;
    const f = title.replace('color/', '');
    const i = FAMILY_ORDER.indexOf(f);
    return i >= 0 ? i : FAMILY_ORDER.length + (f === 'accent' ? 0 : 1);
  };
  const sorted = [...families]
    .sort((a, b) => rank(a[0]) - rank(b[0]))
    .map(([title, list]) => [title, [...list].sort((a, b) => a.sort - b.sort)]);

  // Los colores de los módulos (una familia por acento) van juntos en un solo grupo, uno al lado del otro.
  const isModule = (title) => MODULE_FAMILIES.includes(title.replace('color/', ''));
  const moduleSwatches = sorted
    .filter(([title]) => isModule(title))
    .flatMap(([title, list]) => list.map((c) => ({ ...c, family: title.replace('color/', ''), label: `${title.replace('color/', '')}/${c.label}` })));
  const result = sorted.filter(([title]) => !isModule(title));
  const at = result.findIndex(([title]) => title === 'color/yellow') + 1;
  result.splice(at, 0, ['color/module', moduleSwatches]);
  return result;
}

const FAMILIES = buildFamilies();

function Swatch({ c }) {
  return (
    <div className="paletteItem">
      <div className="paletteSwatch" style={{ background: c.hex }} />
      <div className="paletteLabel">{c.label}</div>
      <div className="paletteHex">{c.hex.toUpperCase()}</div>
    </div>
  );
}

export default function Color() {
  return (
    <>
      <section className="tokSection">
      <h1>Color</h1>
      <p className="homeDesc">Define la paleta cromática del sistema y sus aplicaciones para comunicar jerarquías, estados y acciones de forma consistente.</p>
      <div className="homeDivider" role="separator" />
      <div className="palette">
      {FAMILIES.map(([title, list]) => (
        <div key={title} className="tokGroup">
          <h2>{title}</h2>
          <div className="paletteRow">
            {title === 'color/module'
              ? // Una columna por módulo: el tono claro arriba y su variante oscura debajo.
                MODULE_FAMILIES.map((f) => (
                  <div key={f} className="paletteCol">
                    {list.filter((c) => c.family === f).map((c) => <Swatch key={c.label} c={c} />)}
                  </div>
                ))
              : list.map((c) => <Swatch key={c.label} c={c} />)}
          </div>
        </div>
      ))}
      </div>
      </section>
    </>
  );
}
