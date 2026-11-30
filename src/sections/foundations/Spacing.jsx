import { COLLECTIONS, resolve } from '../../data/figmaTokens.js';
import DocGrid from '../../lib/DocGrid.jsx';

// Los valores salen de las variables de Figma (colección Primitives), igual que la página de Color.
const spacingOf = (collection) =>
  COLLECTIONS.find((c) => c.name === collection).tokens
    .filter((t) => t.name.startsWith('spacing/'))
    .map((t) => ({ token: t, px: Number(resolve(t.values[0], t).value), alias: t.values[0].startsWith('→') ? t.values[0].slice(1) : null }))
    .sort((a, b) => a.px - b.px);

const GROUPS = [{ title: 'Primitives', rows: spacingOf('Primitives') }];

const columns = [
  { key: 'name', label: 'Token', width: 150, render: (r) => <code className="tokName">{r.token.name}</code> },
  {
    key: 'value',
    label: 'Valor',
    width: 100,
    render: (r) => (
      <span className="tokValue">
        <span>
          {r.alias && <code className="tokAlias">→ {r.alias}</code>}
          <span className="mono">{r.px}px</span>
        </span>
      </span>
    ),
  },
  { key: 'view', label: 'Vista', render: (r) => <span className="spaceBar" style={{ width: r.px, flexShrink: 0 }} /> },
];

export default function Spacing() {
  return (
    <section className="tokSection docPage">
      <h1>Spacing</h1>
      <p className="homeDesc">Define la escala de espaciado que organiza los elementos de la interfaz y mantiene una distribución visual consistente.</p>
      <div className="homeDivider" role="separator" />
      {GROUPS.map((g) => (
        <div key={g.title} className="tokGroup">
          <h2>{g.title}</h2>
          <DocGrid columns={columns} rows={g.rows} />
        </div>
      ))}
    </section>
  );
}
