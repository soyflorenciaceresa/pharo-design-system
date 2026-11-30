import { COLLECTIONS, resolve, unitFor } from '../../data/figmaTokens.js';
import DocGrid from '../../lib/DocGrid.jsx';

// Nombre de la variable CSS: el de Figma con "/" → "-" y prefijo "--". Solo se muestra si existe en tokens.css.
const cssName = (name) => `--${name.replace(/\//g, '-')}`;
const cssDefined = (v) => typeof document !== 'undefined' && getComputedStyle(document.documentElement).getPropertyValue(v).trim() !== '';

const decode = (s) => s.replace(/&quot;/g, '"');
const isColor = (v) => /^#[0-9a-f]{6}$/i.test(v);

function Value({ token, raw }) {
  const { value, root } = resolve(raw, token);
  const alias = raw.startsWith('→') ? raw.slice(1) : null;
  const shown = isColor(value) ? value : `${value}${unitFor(root || token.name)}`;
  return (
    <span className="tokValue">
      {isColor(value) && <span className="tokSwatch" style={{ background: value }} />}
      <span>
        {alias && <code className="tokAlias">→ {alias}</code>}
        <span className="mono">{shown}</span>
      </span>
    </span>
  );
}

// Agrupa por categoría (primer segmento del nombre: color, spacing, size…), conservando el
// orden de Figma tanto entre grupos (por primera aparición) como dentro de cada uno.
function groupByCategory(tokens) {
  const groups = new Map();
  for (const t of tokens) {
    const key = t.name.split('/')[0];
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(t);
  }
  return [...groups];
}

function Grid({ collection, tokens }) {
  const multi = collection.modes.length > 1;
  return (
    <DocGrid
      columns={[
        { key: 'name', label: 'Token', width: 260, render: (t) => <code className="tokName">{t.name}</code> },
        {
          key: 'value',
          label: 'Valor',
          width: 240,
          render: (t) =>
            multi ? (
              <div className="tokModes">
                {collection.modes.map((m, i) => (
                  <div key={m}><span className="tokMode">{m}</span><Value token={t} raw={t.values[i]} /></div>
                ))}
              </div>
            ) : (
              <Value token={t} raw={t.values[0]} />
            ),
        },
        {
          key: 'css',
          label: 'CSS',
          width: 250,
          render: (t) => (cssDefined(cssName(t.name)) ? <code className="tokName">{cssName(t.name)}</code> : <span className="muted">—</span>),
        },
        {
          key: 'use',
          label: 'Uso',
          render: (t) => (
            <div className="tokUse">
              {t.scopes.length ? <span className="tokScopes">{t.scopes.join(', ')}</span> : <span className="muted">Sin scope</span>}
              {t.description && <p className="tokDesc">{decode(t.description)}</p>}
            </div>
          ),
        },
      ]}
      rows={tokens.map((t) => ({ ...t }))}
    />
  );
}

export default function TokensCollection({ name }) {
  const c = COLLECTIONS.find((x) => x.name === name);
  return (
    <>
      <p className="tokMeta">
        {c.tokens.length} variables{c.modes.length > 1 ? ` · modos: ${c.modes.join(', ')}` : ''}
      </p>
      {groupByCategory(c.tokens).map(([category, tokens]) => (
        <div key={category} className="tokGroup">
          <h2>{category} <span className="tokCount">{tokens.length}</span></h2>
          <Grid collection={c} tokens={tokens} />
        </div>
      ))}
    </>
  );
}
