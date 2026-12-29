import { useEffect, useRef, useState } from 'react';
import Tabs from '@kit/components/Tabs/Tabs.jsx';
import MeasureStage from '../../lib/MeasureStage.jsx';
import DocGrid from '../../lib/DocGrid.jsx';
import ResourcesGrid from './button/ResourcesGrid.jsx';
import TokenValue from './button/TokenValue.jsx';
import Pair from '../../lib/BestPracticePair.jsx';

const PAGE_TABS = [
  { id: 'spec', label: 'Spec' },
  { id: 'develop', label: 'Develop' },
  { id: 'accessibility', label: 'Accessibility' },
];

const DESCRIPTION =
  'Cambia entre paneles de contenido dentro de la misma página, uno visible a la vez. Las tabs no tienen orden: la persona salta libremente de una a otra.';

const ITEMS = [
  { id: 'a', label: 'Datos generales' },
  { id: 'b', label: 'Contactos' },
  { id: 'c', label: 'Documentos' },
];

function Interactive() {
  const [v, setV] = useState('a');
  return <div className="tabsDemo"><Tabs items={ITEMS} value={v} onChange={setV} /></div>;
}

const Static = ({ value = 'a' }) => <div className="tabsDemo"><Tabs items={ITEMS} value={value} /></div>;

// Estados: sin seleccionar, seleccionada y con foco de teclado (simulado con una clase de la documentación).
const STATES = [
  { name: 'Default', node: <div className="tabsDemo tabsDemoSm"><Tabs items={ITEMS.slice(0, 1)} value="" /></div> },
  { name: 'Active', node: <div className="tabsDemo tabsDemoSm"><Tabs items={ITEMS.slice(0, 1)} value="a" /></div> },
  { name: 'Focus', node: <div className="tabsDemo tabsDemoSm sim-focus-tab"><Tabs items={ITEMS.slice(0, 1)} value="" /></div> },
];

// Variantes: horizontal (por defecto) y vertical. Cada ejemplo se puede usar.
function Variant({ name, n, ...props }) {
  const [v, setV] = useState('a');
  return (
    <div className="heroItem">
      <Tabs items={ITEMS.slice(0, 2)} value={v} onChange={setV} aria-label={name} {...props} />
      <span className="numMark">{n}</span>
    </div>
  );
}
const VARIANTS = [
  { name: 'Horizontal (por defecto)', props: {} },
  { name: 'Vertical (orientation="vertical")', props: { orientation: 'vertical' } },
];

// Cuándo usar cada variante. Horizontal es la opción por defecto; vertical es la excepción.
const USAGE = [
  { variant: 'Horizontal (por defecto)', when: 'En casi todos los casos: hasta 5 pestañas con nombres cortos que entran en una fila. Por ejemplo, Empresas / Perfiles / Roles dentro de un formulario.' },
  { variant: 'Vertical', when: 'Cuando son 6 o más secciones o los nombres son largos, y la pantalla es ancha. Por ejemplo, las secciones de una configuración.' },
];

function VariantsBox() {
  return (
    <>
      <p className="typeDesc a11yText">Usá la horizontal. Pasá a la vertical solo si las pestañas no entran en una fila y sobra ancho. En pantallas angostas, siempre horizontal.</p>
      <div className="demo demoHero demoHeroTall" style={{ flexDirection: 'column', alignItems: 'center' }}>
        {VARIANTS.map((v, i) => <Variant key={v.name} name={v.name} n={i + 1} {...v.props} />)}
      </div>
      <ul className="typeList">
        {VARIANTS.map((v, i) => (
          <li key={v.name}><span className="numMark numMarkSm">{i + 1}</span>{v.name}</li>
        ))}
      </ul>
      <DocGrid columns={[{ key: 'variant', label: 'Variante', width: 180 }, { key: 'when', label: 'Cuándo usarla' }]} rows={USAGE} />
    </>
  );
}

const Sample = ({ labels, vertical }) => (
  <Tabs orientation={vertical ? 'vertical' : 'horizontal'} items={labels.map((l) => ({ id: l, label: l }))} value={labels[0]} onChange={() => {}} />
);
const SHORT = ['Datos', 'Contactos'];
const MANY = ['General', 'Usuarios', 'Permisos', 'Correo', 'Integraciones', 'Auditoría'];

function BestPractices() {
  return (
    <>
      <Pair
        title="Pocas secciones"
        good={<Sample labels={SHORT} />}
        bad={<Sample labels={SHORT} vertical />}
        goodText="Con pocas pestañas cortas, usá la horizontal."
        badText="La vertical le quita ancho al contenido sin ganar nada."
      />
      <Pair
        title="Muchas secciones"
        good={<Sample labels={MANY} vertical />}
        bad={<div style={{ zoom: 0.6 }}><Sample labels={MANY} /></div>}
        goodText="Con 6 o más, la vertical las muestra todas."
        badText="En una fila quedan apretadas o se salen de la pantalla."
      />
    </>
  );
}

function NumberedBox({ items }) {
  return (
    <>
      <div className="demo demoHero demoHeroTall accItems">
        {items.map((it, i) => (
          <div key={it.name} className="heroItem accItem">
            {it.node}
            <span className="numMark">{i + 1}</span>
          </div>
        ))}
      </div>
      <ul className="typeList">
        {items.map((it, i) => (
          <li key={it.name}><span className="numMark numMarkSm">{i + 1}</span>{it.name}</li>
        ))}
      </ul>
    </>
  );
}

function AnatMark({ n, left }) {
  return (
    <span className="anatMk anatMk-top" style={{ left }}>
      <span className="anatNum">{n}</span>
      <span className="anatLine" />
    </span>
  );
}

const PARTS = ['Tab', 'Label', 'Indicador', 'Divisor'];

function AnatomyBox() {
  const stage = useRef(null);
  const [g, setG] = useState(null);

  useEffect(() => {
    const st = stage.current;
    const o = st.getBoundingClientRect();
    const rel = (sel) => {
      const r = st.querySelector(sel).getBoundingClientRect();
      return { x: r.left - o.left, w: r.width };
    };
    setG({ tab: rel('[role="tab"]'), label: rel('[class*="_label_"]'), indicator: rel('[class*="_indicator_"]'), border: rel('[class*="_border_"]') });
  }, []);

  return (
    <>
      <div className="demo demoHero anatomyFig">
        <figure className="anatCol">
          <div className="anatStage" style={{ width: '100%', maxWidth: 340, margin: '64px 0' }} ref={stage}>
            <Static />
            {g && (
              <>
                <AnatMark n={1} left={g.tab.x + 8} />
                <AnatMark n={2} left={g.label.x + g.label.w / 2} />
                <AnatMark n={3} left={g.indicator.x + g.indicator.w - 8} />
                <AnatMark n={4} left={g.border.x + g.border.w - 16} />
              </>
            )}
          </div>
        </figure>
      </div>
      <ul className="typeList">
        {PARTS.map((name, i) => (
          <li key={name}><span className="numMark numMarkSm">{i + 1}</span>{name}</li>
        ))}
      </ul>
    </>
  );
}

function MeasureBox() {
  return (
    <MeasureStage
      zoom={1.4}
      build={(w, { rel, box, tag }) => {
        const tabs = w.querySelectorAll('[role="tab"]');
        const t1 = rel(tabs[0]);
        const t2 = rel(tabs[1]);
        const l1 = rel(tabs[0].querySelector('[class*="_label_"]'));
        const i1 = rel(tabs[0].querySelector('[class*="_indicator_"]'));
        const d = rel(w.querySelector('[class*="_border_"]'));
        return [
          box(t1, 'cotaBtn', { borderRadius: 0 }),
          box(t2, 'cotaBtn', { borderRadius: 0 }),
          box(i1),
          box(d),
          tag('gap 32', t1.x + t1.w + (t2.x - t1.x - t1.w) / 2, t1.y - 30, 'center'),
          tag('label 14 · 500', l1.x, t1.y - 30),
          tag('gap 8', t1.x - 16, l1.y + l1.h - 4, 'right'),
          tag('indicador h 2', i1.x + i1.w / 2, d.y + 14, 'center'),
          tag('divisor h 1', d.x + d.w, d.y + 40, 'right'),
        ];
      }}
    >
      <div style={{ width: 260 }}><Tabs items={ITEMS.slice(0, 2)} value="a" /></div>
    </MeasureStage>
  );
}

const TOKENS = [
  ['--color-primary-default', 'Label e indicador de la tab activa', 'color'],
  ['--color-text-secondary', 'Label de las tabs sin seleccionar', 'color'],
  ['--color-border-default', 'Divisor a todo el ancho', 'color'],
  ['--color-border-focus', 'Anillo de foco', 'color'],
  ['--spacing-xl', 'Gap entre tabs', 'size'],
  ['--spacing-sm', 'Gap entre el label y el indicador', 'size'],
  ['--radius-sm', 'Radio del anillo de foco', 'size'],
  ['--font-family-base', 'Label · familia tipográfica', 'family'],
];

function TokensGrid() {
  return (
    <DocGrid
      columns={[
        { key: 'token', label: 'Token', width: 300, render: (r) => <code className="tokName">{r.token}</code> },
        { key: 'value', label: 'Valor', width: 200, render: (r) => <TokenValue token={r.token} kind={r.kind} /> },
        { key: 'use', label: 'Uso' },
      ]}
      rows={TOKENS.map(([token, use, kind]) => ({ token, use, kind }))}
    />
  );
}

const RESOURCES = [
  { type: 'Implementación', label: 'Ver en GitHub', href: 'https://github.com/soyflorenciaceresa/pharo-design-system/blob/main/lib/components/Tabs/Tabs.jsx', status: 'Disponible' },
];

const SPEC_SECTIONS = ['Variantes', 'Anatomía', 'Estados', 'Medidas', 'Buenas prácticas', 'Tokens'];

export default function TabsPage() {
  const [tab, setTab] = useState('spec');
  return (
    <section className="tokSection docPage">
      <h1>Tabs</h1>
      <p className="homeDesc">{DESCRIPTION}</p>
      <Tabs items={PAGE_TABS} value={tab} onChange={setTab} />
      <div style={{ marginTop: 'var(--spacing-lg)' }} data-panel={tab}>
        {tab === 'spec' && (
          <>
            <div className="tokGroup">
              <div className="demo demoHero demoHeroTall">
                <Interactive />
              </div>
            </div>
            {SPEC_SECTIONS.map((t) => (
              <div key={t} className="tokGroup">
                <h2>{t}</h2>
                {t === 'Buenas prácticas' && <BestPractices />}
                {t === 'Variantes' && <VariantsBox />}
                {t === 'Anatomía' && <AnatomyBox />}
                {t === 'Estados' && <NumberedBox items={STATES} />}
                {t === 'Medidas' && <MeasureBox />}
                {t === 'Tokens' && <TokensGrid />}
              </div>
            ))}
          </>
        )}
        {tab === 'develop' && (
          <>
            <div className="tokGroup">
              <h2>Código</h2>
              <pre style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}><code>{`import Tabs from '@pharo/design-system/components/Tabs/Tabs.jsx';

<Tabs
  aria-label="Detalle"
  items={[{ id: 'datos', label: 'Datos generales' }, { id: 'docs', label: 'Documentos' }]}
  value={tab}
  onChange={setTab}               // recibe el id
  orientation="horizontal"        // o "vertical"
/>`}</code></pre>
            </div>
            <div className="tokGroup">
              <h2>Resources</h2>
              <ResourcesGrid rows={RESOURCES} />
            </div>
          </>
        )}
        {tab === 'accessibility' && (
          <div className="tokGroup">
            <h2>Interacción con teclado</h2>
            <ul className="typeList">
              <li>Tab entra en la pestaña activa y sale de la lista.</li>
              <li>Las flechas pasan de una pestaña a otra y la activan: izquierda y derecha, o arriba y abajo si es vertical.</li>
              <li>Inicio y Fin saltan a la primera y a la última.</li>
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
