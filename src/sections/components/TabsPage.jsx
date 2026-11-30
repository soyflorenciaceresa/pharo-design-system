import { useEffect, useRef, useState } from 'react';
import Tabs from '@kit/components/Tabs/Tabs.jsx';
import MeasureStage from '../../lib/MeasureStage.jsx';
import DocGrid from '../../lib/DocGrid.jsx';
import ResourcesGrid from './button/ResourcesGrid.jsx';
import TokenValue from './button/TokenValue.jsx';
import Pending from '../../lib/Pending.jsx';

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
          <div className="anatStage" style={{ width: 420, margin: '64px 48px' }} ref={stage}>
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
      zoom={2}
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

const SPEC_SECTIONS = ['Anatomía', 'Estados', 'Medidas', 'Buenas prácticas', 'Tokens'];
// Secciones que todavía no están documentadas: muestran un aviso en lugar de quedar con el título solo.
const PENDING = ['Buenas prácticas'];

export default function TabsPage() {
  const [tab, setTab] = useState('spec');
  return (
    <section className="tokSection docPage">
      <h1>Tabs</h1>
      <Tabs items={PAGE_TABS} value={tab} onChange={setTab} />
      <div style={{ marginTop: 'var(--spacing-lg)' }} data-panel={tab}>
        {tab === 'spec' && (
          <>
            <div className="tokGroup">
              <h2>Descripción</h2>
              <p className="typeDesc">{DESCRIPTION}</p>
              <div className="demo demoHero demoHeroTall">
                <Interactive />
              </div>
            </div>
            {SPEC_SECTIONS.map((t) => (
              <div key={t} className="tokGroup">
                <h2>{t}</h2>
                {PENDING.includes(t) && <Pending />}
                {t === 'Anatomía' && <AnatomyBox />}
                {t === 'Estados' && <NumberedBox items={STATES} />}
                {t === 'Medidas' && <MeasureBox />}
                {t === 'Tokens' && <TokensGrid />}
              </div>
            ))}
          </>
        )}
        {tab === 'develop' && (
          <div className="tokGroup">
            <h2>Resources</h2>
            <ResourcesGrid rows={RESOURCES} />
          </div>
        )}
      </div>
    </section>
  );
}
