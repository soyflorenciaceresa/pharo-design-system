import { Icon } from '@kit/icons/icons.jsx';
import { COLLECTIONS } from '../../data/figmaTokens.js';
import DocGrid from '../../lib/DocGrid.jsx';

const count = (name) => COLLECTIONS.find((c) => c.name === name).tokens.length;

const LEVELS = [
  { level: 'Primitives', what: 'Valores base de las paletas y las escalas, sin un significado de uso.', when: 'Solo como origen de los demás niveles. No se aplican directo a un componente.', example: 'color/blue/600 = #4059FD', n: count('Primitives') },
  { level: 'Alias', what: 'Decisiones con significado: le dan un rol a un valor primitivo.', when: 'Para componer pantallas: colores de texto y superficie, espaciados, radios.', example: 'color/primary/default → color/blue/600', n: count('Alias') },
  { level: 'Maps', what: 'Tokens de componente: asignan un alias a una parte concreta de una pieza.', when: 'Dentro de un componente. Tienen prioridad sobre los alias.', example: 'surface/action/default → color/primary/default', n: count('Maps') },
  { level: 'Responsive', what: 'Los mismos tokens con un valor por modo (Desktop y Mobile).', when: 'Cuando una medida cambia según el dispositivo.', example: 'spacing/padding-button-x: 16px en Desktop, 12px en Mobile', n: count('Responsive') },
];

// Un token de punta a punta: el azul del botón primario.
const CHAIN = [
  { label: 'Valor', value: '#4059FD' },
  { label: 'Primitive', value: 'color/blue/600' },
  { label: 'Alias', value: 'color/primary/default' },
  { label: 'Map', value: 'surface/action/default' },
  { label: 'CSS', value: '--surface-action-default' },
];

// Un cambio en un solo valor se propaga: un primitivo → un alias → los tres tipos de botón.
function TokenNode({ label, value, color }) {
  return (
    <div className="whyNode">
      <span className="whyNodeLabel">{label}</span>
      <span className="whyPill"><span className="whyDot" style={{ background: color }} /><code>{value}</code></span>
    </div>
  );
}

function WhyDiagram() {
  return (
    <figure className="whyFigure">
      <div className="whyPanel">
        <TokenNode label="Primitive" value="color/blue/600" color="var(--color-primary-default)" />
        <span className="whyLine" />
        <TokenNode label="Alias" value="color/primary/default" color="var(--color-primary-default)" />
        <span className="whyLine" />
        <div className="whyFan">
          <TokenNode label="Button · Primary" value="surface/action/default" color="var(--surface-action-default)" />
          <TokenNode label="Button · Secondary" value="border/action-secondary/default" color="var(--border-action-secondary-default)" />
          <TokenNode label="Button · Tertiary" value="text/action-secondary/default" color="var(--text-action-secondary-default)" />
        </div>
      </div>
      <figcaption>Si el azul principal cambia, se edita un solo valor y los tres tipos de botón se actualizan. Con los tokens se puede seguir cada cambio y mantener la consistencia entre productos.</figcaption>
    </figure>
  );
}

export default function TokensOverview() {
  return (
    <section className="tokSection docPage">
      <h1>Overview</h1>
      <p className="homeDesc">
        Los tokens son decisiones de diseño identificadas mediante nombres que expresan su propósito. Reemplazan valores aislados, como colores o medidas, por referencias reutilizables y compartidas entre diseño y desarrollo, facilitando la consistencia y el mantenimiento del sistema.
      </p>
      <div className="homeDivider" role="separator" />

      <div className="tokGroup">
        <h2>Estructura</h2>
        <DocGrid
          columns={[
            { key: 'level', label: 'Nivel', width: 130 },
            { key: 'what', label: 'Qué es' },
            { key: 'when', label: 'Cuándo se usa' },
            { key: 'example', label: 'Ejemplo', render: (r) => <code className="tokName">{r.example}</code> },
            { key: 'n', label: 'Variables', width: 100 },
          ]}
          rows={LEVELS}
        />
      </div>

      <div className="tokGroup">
        <h2>Un token de punta a punta</h2>
        <div className="demo demoHero tokenChain">
          {CHAIN.map((step, i) => (
            <div key={step.label} className="chainStep">
              <div className="chainCard">
                <span className="chainLabel">{step.label}</span>
                {/* Se permite cortar después de «/» y «-» para que los nombres no se partan a mitad de palabra. */}
                <code className="tokName">{step.value.replace(/([/-])/g, '$1\u200b')}</code>
              </div>
              {i < CHAIN.length - 1 && <Icon name="bi-chevron-right" size={16} className="chainArrow" />}
            </div>
          ))}
        </div>
      </div>

      <div className="tokGroup">
        <h2>¿Por qué son importantes?</h2>
        <p className="typeDesc">Los tokens dan una única fuente de verdad: un cambio en un valor se propaga a todo el sistema, en diseño y en código, y se puede seguir cada actualización.</p>
        <WhyDiagram />
      </div>
    </section>
  );
}
