import { useEffect, useRef, useState } from 'react';
import PageHeader from '@kit/components/PageHeader/PageHeader.jsx';
import Tabs from '@kit/components/Tabs/Tabs.jsx';
import MeasureStage from '../../lib/MeasureStage.jsx';
import DocGrid from '../../lib/DocGrid.jsx';
import ResourcesGrid from './button/ResourcesGrid.jsx';
import TokenValue from './button/TokenValue.jsx';
import Pending from '../../lib/Pending.jsx';

const TABS = [
  { id: 'spec', label: 'Spec' },
  { id: 'develop', label: 'Develop' },
  { id: 'accessibility', label: 'Accessibility' },
];

const DESCRIPTION =
  'Muestra la ubicación de la pantalla dentro del sistema y permite volver a niveles anteriores. En el kit no es un componente suelto: vive dentro de Page header (tipos Maestro y Form).';

const ITEMS = [
  { label: 'Buque', href: '/buques' },
  { label: 'Editar Buque', href: '/buques/1/editar' },
  { label: 'Datos generales' },
];

// Se renderiza el Page header real y se oculta su título para mostrar solo la ruta.
const Demo = ({ items = ITEMS }) => (
  <div className="bcDemo" onClick={(e) => e.target.closest('a') && e.preventDefault()}>
    <PageHeader type="form" breadcrumb={items} title="Título" />
  </div>
);

const STATES = [
  { name: 'Link', node: <Demo items={[{ label: 'Buque', href: '/buques' }, { label: 'Actual' }]} /> },
  { name: 'Hover', node: <div className="sim-hover-bc"><Demo items={[{ label: 'Buque', href: '/buques' }, { label: 'Actual' }]} /></div> },
  { name: 'Current', node: <Demo items={[{ label: 'Actual' }]} /> },
];

function NumberedBox({ items }) {
  return (
    <>
      <div className="demo demoHero demoHeroTall accItems cbItems">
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

function AnatMark({ n, left, side = 'top' }) {
  return (
    <span className={`anatMk anatMk-${side}`} style={{ left }}>
      <span className="anatNum">{n}</span>
      <span className="anatLine" />
    </span>
  );
}

const PARTS = ['Ítem (link)', 'Chevron', 'Ítem actual'];

function AnatomyBox() {
  const stage = useRef(null);
  const [g, setG] = useState(null);

  useEffect(() => {
    const st = stage.current;
    const o = st.getBoundingClientRect();
    const rel = (el) => {
      const r = el.getBoundingClientRect();
      return { x: r.left - o.left, w: r.width };
    };
    setG({
      link: rel(st.querySelector('a')),
      chevron: rel(st.querySelector('[class*="_breadcrumbChevron_"]')),
      current: rel(st.querySelector('[aria-current="page"]')),
    });
  }, []);

  return (
    <>
      <div className="demo demoHero anatomyFig">
        <figure className="anatCol">
          <div className="anatStage" style={{ margin: '64px 96px' }} ref={stage}>
            <Demo />
            {g && (
              <>
                <AnatMark n={1} left={g.link.x + g.link.w / 2} />
                <AnatMark n={2} side="bottom" left={g.chevron.x + g.chevron.w / 2} />
                <AnatMark n={3} left={g.current.x + g.current.w / 2} />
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
        const items = w.querySelectorAll('li');
        const a = rel(items[0].querySelector('a'));
        const ch = rel(items[0].querySelector('[class*="_breadcrumbChevron_"]'));
        const cur = rel(w.querySelector('[aria-current="page"]'));
        return [
          box(a, 'cotaBtn', { borderRadius: 0 }),
          box(ch),
          box(cur, 'cotaBtn', { borderRadius: 0 }),
          tag('gap 8', a.x + a.w + (ch.x - a.x - a.w) / 2, a.y - 30, 'center'),
          tag('gap 8', ch.x + ch.w + (cur.x - ch.x - ch.w) / 2, a.y - 30, 'center'),
          tag('chevron 16', ch.x + ch.w / 2, a.y + a.h + 12, 'center'),
          tag('14 · 400 · 1.4', cur.x + cur.w, a.y + a.h + 12, 'right'),
        ];
      }}
    >
      <Demo items={[{ label: 'Buque', href: '/buques' }, { label: 'Actual' }]} />
    </MeasureStage>
  );
}

const TOKENS = [
  ['--color-text-secondary', 'Ítems anteriores y chevron', 'color'],
  ['--color-text-default', 'Ítem actual', 'color'],
  ['--spacing-sm', 'Gap entre ítem y chevron, y entre ítems', 'size'],
  ['--font-family-base', 'Texto · familia tipográfica', 'family'],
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
  { type: 'Implementación', label: 'Ver en GitHub (Page header)', href: 'https://github.com/soyflorenciaceresa/pharo-design-system/blob/main/lib/components/PageHeader/PageHeader.jsx', status: 'Disponible' },
];

const SPEC_SECTIONS = ['Anatomía', 'Behavior', 'Estados', 'Screen sizes', 'Medidas', 'Buenas prácticas', 'Tokens'];
// Secciones que todavía no están documentadas: muestran un aviso en lugar de quedar con el título solo.
const PENDING = ['Buenas prácticas'];

const LONG_TRAIL = [
  { label: 'Operaciones', href: '/operaciones' },
  { label: 'Maestros', href: '/maestros' },
  { label: 'Familias de productos', href: '/familias' },
  { label: 'Productos fitosanitarios', href: '/productos' },
  { label: 'Editar producto', href: '/editar' },
  { label: 'Datos generales' },
];

// Hoy la ruta no colapsa ni se trunca: se documenta explícitamente para que no se asuma que existe.
function NoOverflow({ narrow }) {
  return (
    <>
      <p className="typeDesc a11yText">
        <strong>Hoy el Breadcrumb no tiene desborde.</strong> Todos los niveles se muestran siempre, cada uno en una sola línea, sin colapsar los intermedios en un control de desborde y sin truncar los nombres largos. Si la ruta no entra en el ancho disponible, no se adapta: la ruta queda cortada en el borde del contenedor o se desborda horizontalmente.
      </p>
      <div className="demo demoHero demoHeroTall">
        <div className={narrow ? 'bcNarrow' : 'bcWide'}>
          <Demo items={LONG_TRAIL} />
        </div>
      </div>
      <ul className="typeList">
        <li>Mantené la ruta corta: pocos niveles y nombres breves, ya que el componente no resuelve el exceso.</li>
        <li>Si en el futuro se agrega desborde, la referencia (eBay) colapsa los niveles intermedios cuando hay 4 o más visibles y deja siempre visibles el primero y el último.</li>
      </ul>
    </>
  );
}

export default function BreadcrumbPage() {
  const [tab, setTab] = useState('spec');
  return (
    <section className="tokSection docPage">
      <h1>Breadcrumb</h1>
      <Tabs items={TABS} value={tab} onChange={setTab} />
      <div style={{ marginTop: 'var(--spacing-lg)' }} data-panel={tab}>
        {tab === 'spec' && (
          <>
            <div className="tokGroup">
              <h2>Descripción</h2>
              <p className="typeDesc">{DESCRIPTION}</p>
              <div className="demo demoHero demoHeroTall"><Demo /></div>
            </div>
            {SPEC_SECTIONS.map((t) => (
              <div key={t} className="tokGroup">
                <h2>{t}</h2>
                {PENDING.includes(t) && <Pending />}
                {t === 'Anatomía' && <AnatomyBox />}
                {t === 'Behavior' && <NoOverflow />}
                {t === 'Estados' && <NumberedBox items={STATES} />}
                {t === 'Screen sizes' && <NoOverflow narrow />}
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
