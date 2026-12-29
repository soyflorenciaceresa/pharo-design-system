import { useEffect, useRef, useState } from 'react';
import Dialog from '@kit/components/Dialog/Dialog.jsx'
import Button from '@kit/components/Button/Button.jsx';;
import Dropdown from '@kit/components/Input/Dropdown/Dropdown.jsx';
import Tabs from '@kit/components/Tabs/Tabs.jsx';
import DocGrid from '../../lib/DocGrid.jsx';
import MeasureStage from '../../lib/MeasureStage.jsx';
import ResourcesGrid from './button/ResourcesGrid.jsx';
import TokenValue from './button/TokenValue.jsx';
import Pending from '../../lib/Pending.jsx';

const TABS = [
  { id: 'spec', label: 'Spec' },
  { id: 'develop', label: 'Develop' },
  { id: 'accessibility', label: 'Accessibility' },
];
const SPEC_SECTIONS = ['Descripción', 'Variantes', 'Anatomía', 'Estados', 'Size', 'Medidas', 'Buenas prácticas', 'Tokens'];
// Secciones que todavía no están documentadas: muestran un aviso en lugar de quedar con el título solo.
const PENDING = ['Estados', 'Size', 'Buenas prácticas'];

const DESCRIPTION =
  'Ventana modal sobre el contenido, con el fondo bloqueado. Pide un dato o una decisión puntual antes de seguir.';

const noop = () => {};
const OPTIONS = [{ value: 'a', label: 'Concesionario Norte' }, { value: 'b', label: 'Concesionario Sur' }];

// El Dialog real, sin el fondo: en la documentación se muestra en el flujo de la página (ver `.dlgPreview`).
function DialogSample({ footer = true }) {
  return (
    <div className="dlgPreview">
      <Dialog
        open
        title="Agregar concesionario"
        onClose={noop}
        footer={footer ? (
          <>
            <Button onClick={noop}>Agregar</Button>
            <Button variant="secondary" onClick={noop}>Cancelar</Button>
          </>
        ) : undefined}
      >
        <Dropdown label="Concesionario" value="" onChange={noop} options={OPTIONS} placeholder="Seleccioná un concesionario" />
      </Dialog>
    </div>
  );
}

const VARIANTS = [
  { name: 'Con footer', node: <DialogSample /> },
  { name: 'Sin footer', node: <DialogSample footer={false} /> },
];

function NumberedBox({ items }) {
  return (
    <>
      <div className="demo demoHero demoHeroTall cardTypes">
        {items.map((it, i) => (
          <div key={it.name} className="heroItem" style={{ width: 380 }}>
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

function SideMark({ n, x, y, to }) {
  return (
    <span className="cardSideMk" style={{ left: x, top: y }}>
      <span className="cardSideLine" style={{ width: to - x + 24 }} />
      <span className="anatNum">{n}</span>
    </span>
  );
}

// [nombre, selector]
const PARTS = [
  ['Contenedor', '[class*="_card_"]'],
  ['Título', '[class*="_title_"]'],
  ['Botón cerrar', '[class*="_closeBtn_"]'],
  ['Divisor', '[class*="_divider_"]'],
  ['Contenido', '[class*="_content_"]'],
  ['Footer', '[class*="_footer_"]'],
];

function AnatomyBox() {
  const stage = useRef(null);
  const [g, setG] = useState(null);

  useEffect(() => {
    const st = stage.current;
    const o = st.getBoundingClientRect();
    const rects = PARTS.map(([, sel]) => {
      const r = st.querySelector(sel).getBoundingClientRect();
      return { x: r.left - o.left, y: r.top - o.top, w: r.width, h: r.height };
    });
    setG({ rects, w: o.width });
  }, []);

  return (
    <>
      <div className="demo demoHero anatomyFig">
        <figure className="anatCol">
          <div className="anatStage" style={{ margin: '24px 96px 24px 24px', display: 'block', width: 440 }} ref={stage}>
            <DialogSample />
            {g && PARTS.map(([name], i) => {
              const r = g.rects[i];
              return <SideMark key={name} n={i + 1} x={r.x + r.w} y={r.y + r.h / 2} to={g.w} />;
            })}
          </div>
        </figure>
      </div>
      <ul className="typeList">
        {PARTS.map(([name], i) => (
          <li key={name}><span className="numMark numMarkSm">{i + 1}</span>{name}</li>
        ))}
      </ul>
    </>
  );
}

function MeasureBox() {
  return (
    <MeasureStage
      zoom={1}
      build={(w, { rel, box, tag }) => {
        const c = rel(w.querySelector('[class*="_card_"]'));
        const t = rel(w.querySelector('[class*="_title_"]'));
        const x = rel(w.querySelector('[class*="_closeBtn_"]'));
        const f = rel(w.querySelector('[class*="_footer_"]'));
        return [
          box(c, 'cotaBtn', { borderRadius: 16 }),
          box(x),
          box(t),
          tag('p 24', c.x, c.y - 30),
          tag('ancho máx 440', c.x + c.w / 2, c.y - 30, 'center'),
          tag('radio 16', c.x + c.w, c.y - 30, 'right'),
          tag('cerrar 32', x.x - 8, x.y + x.h / 2 - 10, 'right'),
          tag('gap 8', f.x + f.w, f.y + f.h + 12, 'right'),
          tag('18 · 600', c.x, c.y + c.h + 12),
        ];
      }}
    >
      <div style={{ width: 440 }}><DialogSample /></div>
    </MeasureStage>
  );
}

const TOKENS = [
  ['--color-surface-default', 'Fondo del diálogo', 'color'],
  ['--color-border-default', 'Divisores', 'color'],
  ['--color-text-default', 'Título', 'color'],
  ['--color-text-secondary', 'Botón cerrar', 'color'],
  ['--color-surface-hover', 'Fondo del botón cerrar al pasar el mouse', 'color'],
  ['--color-border-focus', 'Anillo de foco del botón cerrar', 'color'],
  ['--radius-card', 'Radio del diálogo', 'size'],
  ['--radius-full', 'Radio del botón cerrar', 'size'],
  ['--spacing-lg', 'Padding del encabezado, el contenido y el footer', 'size'],
  ['--spacing-md', 'Gap del contenido y del encabezado', 'size'],
  ['--spacing-sm', 'Gap entre los botones del footer', 'size'],
  ['--spacing-xl', 'Margen entre el diálogo y el borde de la pantalla', 'size'],
  ['--font-family-base', 'Título · familia tipográfica', 'family'],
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
  { type: 'Implementación', label: 'Ver en GitHub', href: 'https://github.com/soyflorenciaceresa/pharo-design-system/blob/main/lib/components/Dialog/Dialog.jsx', status: 'Disponible' },
];

export default function DialogPage() {
  const [tab, setTab] = useState('spec');
  return (
    <section className="tokSection docPage">
      <h1>Dialog</h1>
      <p className="homeDesc">{DESCRIPTION}</p>
      <Tabs items={TABS} value={tab} onChange={setTab} />
      <div style={{ marginTop: 'var(--spacing-lg)' }} data-panel={tab}>
        {tab === 'spec' && SPEC_SECTIONS.map((t) => (
          <div key={t} className="tokGroup">
            {t !== 'Descripción' && <h2>{t}</h2>}
            {PENDING.includes(t) && <Pending />}
            {t === 'Descripción' && (
              <>
                <div className="demo demoHero demoHeroTall"><div style={{ width: 380 }}><DialogSample /></div></div>
              </>
            )}
            {t === 'Variantes' && <NumberedBox items={VARIANTS} />}
            {t === 'Anatomía' && <AnatomyBox />}
            {t === 'Medidas' && <MeasureBox />}
            {t === 'Tokens' && <TokensGrid />}
          </div>
        ))}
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
