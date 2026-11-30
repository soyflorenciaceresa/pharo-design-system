import { TEXT_STYLES } from '../../data/textStyles.js';
import DocGrid from '../../lib/DocGrid.jsx';

const Ref = ({ token }) => (token ? <code className="textRef">{token}</code> : null);

// ── Semantic: los estilos de texto de Figma. Columnas: Title, Value, Example (como la referencia). ──
function Semantic() {
  return (
    <DocGrid
      columns={[
        { key: 'name', label: 'Title', width: 200, render: (s) => <code className="tokName">{s.name}</code> },
        {
          key: 'value',
          label: 'Value',
          render: (s) => (
            <ul className="textProps">
              <li>fontFamily: {s.family} <Ref token={s.tokens.fontFamily} /></li>
              <li>fontSize: {s.size}px <Ref token={s.tokens.fontSize} /></li>
              <li>fontWeight: {s.weight} ({s.style}) <Ref token={s.tokens.fontWeight} /></li>
              <li>lineHeight: {s.lineHeight}</li>
              <li>letterSpacing: {s.letterSpacing}</li>
            </ul>
          ),
        },
        {
          key: 'example',
          label: 'Example',
          width: 180,
          render: (s) => (
            <span style={{ fontFamily: `'${s.family}', sans-serif`, fontSize: s.size, fontWeight: s.weight, lineHeight: s.lineHeight.endsWith('%') ? s.lineHeight : s.lineHeight }}>
              Aa
            </span>
          ),
        },
      ]}
      rows={TEXT_STYLES.map((s) => ({ ...s, id: s.name }))}
    />
  );
}

export default function Text() {
  return (
    <section className="tokSection docPage">
      <h1>Text</h1>
      <p className="homeDesc">Establece los estilos tipográficos del sistema para garantizar una comunicación clara, jerarquías visuales y una lectura consistente.</p>
      <div className="homeDivider" role="separator" />
      <Semantic />
    </section>
  );
}
