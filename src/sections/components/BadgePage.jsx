import { useEffect, useRef, useState } from 'react';
import Badge from '@kit/components/Badge/Badge.jsx';
import Tabs from '@kit/components/Tabs/Tabs.jsx';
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
  'Etiqueta que comunica el estado de un registro, como activo, pendiente o rechazado. Es solo informativa: no se puede presionar.';

// Variantes: los cinco tipos del Badge (Figma 619:47).
const TYPES = [
  { name: 'Success', type: 'success', label: 'Badge' },
  { name: 'Warning', type: 'warning', label: 'Badge' },
  { name: 'Error', type: 'error', label: 'Badge' },
  { name: 'Info', type: 'info', label: 'Badge' },
  { name: 'Neutral', type: 'neutral', label: 'Badge' },
];

function VariantsBox() {
  return (
    <>
      <div className="demo demoHero demoHeroTall">
        {TYPES.map((t, i) => (
          <div key={t.name} className="heroItem">
            <Badge type={t.type}>{t.label}</Badge>
            <span className="numMark">{i + 1}</span>
          </div>
        ))}
      </div>
      <ul className="typeList">
        {TYPES.map((t, i) => (
          <li key={t.name}><span className="numMark numMarkSm">{i + 1}</span>{t.name}</li>
        ))}
      </ul>
    </>
  );
}

// Marcador numerado con línea guía hacia la parte (arriba o abajo).
function AnatMark({ n, side, left }) {
  return (
    <span className={`anatMk anatMk-${side}`} style={{ left }}>
      <span className="anatNum">{n}</span>
      <span className="anatLine" />
    </span>
  );
}

const PARTS = ['Contenedor', 'Dot', 'Label'];

function AnatomyBox() {
  return (
    <>
      <div className="demo demoHero anatomyFig">
        <figure className="anatCol">
          <div className="anatStage">
            <div className="badgeZoom badgeZoom-4"><Badge type="success">Badge</Badge></div>
            <AnatMark n={1} side="top" left="6%" />
            <AnatMark n={3} side="top" left="66%" />
            <AnatMark n={2} side="bottom" left="20%" />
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

// Figura de cotas: el Badge real a escala 6× con capas de medición (contenedor, dot, label).
function MeasureBox() {
  const wrap = useRef(null);
  const [g, setG] = useState(null);

  useEffect(() => {
    const w = wrap.current;
    if (!w) return;
    const o = w.getBoundingClientRect();
    const rel = (el) => {
      const r = el.getBoundingClientRect();
      return { x: r.left - o.left, y: r.top - o.top, w: r.width, h: r.height };
    };
    const badge = w.querySelector('[data-type]');
    const dot = badge.querySelector('[class*="_dot_"]');
    const label = badge.querySelector('[class*="_label_"]');
    setG({ badge: rel(badge), dot: rel(dot), label: rel(label) });
  }, []);

  const box = (r, cls) => <span className={cls} style={{ left: r.x, top: r.y, width: r.w, height: r.h }} />;
  const tag = (text, x, y, align = 'left') => (
    <span className="cota" style={{ left: x, top: y, transform: align === 'center' ? 'translateX(-50%)' : align === 'right' ? 'translateX(-100%)' : undefined }}>{text}</span>
  );

  return (
    <div className="demo demoHero measureBox">
      <div className="sizingPanel">
        <div className="sizingWrap" ref={wrap}>
          <div className="badgeZoom badgeZoom-6"><Badge type="success">Badge</Badge></div>
          {g && (
            <>
              <span className="cotaBtn" style={{ left: g.badge.x, top: g.badge.y, width: g.badge.w, height: g.badge.h, borderRadius: 9999 }} />
              {box(g.dot, 'cotaBox')}
              {box(g.label, 'cotaBox')}
              {tag('px 8', g.badge.x, g.badge.y - 34)}
              {tag('py 2', g.badge.x + g.badge.w / 2, g.badge.y - 34, 'center')}
              {tag('h 18.4', g.badge.x - 16, g.badge.y + g.badge.h / 2 - 10, 'right')}
              {tag('gap 4', g.dot.x + g.dot.w + (g.label.x - g.dot.x - g.dot.w) / 2, g.badge.y + g.badge.h + 14, 'center')}
              {tag('dot 6', g.badge.x + g.badge.w + 16, g.badge.y + g.badge.h / 2 - 10)}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// Tokens del Badge: [token, uso, tipo de valor].
const TOKENS = [
  ['--surface-badge-success', 'Success · fondo', 'color'],
  ['--text-badge-success', 'Success · texto y dot', 'color'],
  ['--surface-badge-warning', 'Warning · fondo', 'color'],
  ['--text-badge-warning', 'Warning · texto y dot', 'color'],
  ['--surface-badge-error', 'Error · fondo', 'color'],
  ['--text-badge-error', 'Error · texto y dot', 'color'],
  ['--surface-badge-info', 'Info · fondo', 'color'],
  ['--text-badge-info', 'Info · texto y dot', 'color'],
  ['--surface-badge-neutral', 'Neutral · fondo', 'color'],
  ['--text-badge-neutral', 'Neutral · texto y dot', 'color'],
  ['--spacing-padding-badge-x', 'Padding horizontal del contenedor', 'size'],
  ['--spacing-padding-badge-y', 'Padding vertical del contenedor', 'size'],
  ['--spacing-gap-badge', 'Gap entre dot y label', 'size'],
  ['--radius-badge', 'Radio del contenedor (redondeado completo)', 'size'],
  ['--font-family-base', 'Label · familia tipográfica', 'family'],
  ['--font-size-label', 'Label · tamaño', 'size'],
  ['--font-weight-medium', 'Label · peso', 'weight'],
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
  { type: 'Figma', label: 'Abrir en Figma', href: 'https://www.figma.com/design/bFoFYecHLZcuMroxIg8ZJI/Pharo-Design-System?node-id=619-47', status: 'Disponible' },
  { type: 'Implementación', label: 'Ver en GitHub', href: 'https://github.com/soyflorenciaceresa/pharo-design-system/blob/main/lib/components/Badge/Badge.jsx', status: 'Disponible' },
];

// Secciones de la pestaña Spec. Las que el Badge no tiene (estados, tamaños, buenas prácticas) quedan solo con el título.
const SPEC_SECTIONS = ['Anatomía', 'Size', 'Medidas', 'Buenas prácticas', 'Tokens'];
// Secciones que todavía no están documentadas: muestran un aviso en lugar de quedar con el título solo.
const PENDING = ['Size', 'Buenas prácticas'];

// Contraste del texto sobre el fondo de cada tipo (mínimo WCAG 1.4.3 para texto de 12px: 4.5:1).
const CONTRAST = [
  { type: 'Success', fg: '#166534', bg: '#DCFCE7', ratio: 6.49 },
  { type: 'Warning', fg: '#92400E', bg: '#FEF3C7', ratio: 6.37 },
  { type: 'Error', fg: '#991B1B', bg: '#FEE2E2', ratio: 6.8 },
  { type: 'Info', fg: '#2D3EB1', bg: '#ECEEFF', ratio: 7.49 },
  { type: 'Neutral', fg: '#445664', bg: '#EEEFF1', ratio: 6.61 },
];

function A11yTab() {
  return (
    <>
      <div className="tokGroup">
        <h2>Guidelines</h2>
        <p className="typeDesc a11yText">El Badge es una etiqueta estática y solo informativa. Su nombre accesible es su propio texto, así que el significado nunca depende solo del color: cada tipo lleva siempre un texto corto. El punto de color es decorativo (<code>aria-hidden</code>).</p>
        <div className="demo demoHero demoHeroTall">
          <Badge type="success">Activo</Badge>
          <Badge type="warning">Pendiente</Badge>
          <Badge type="error">Rechazado</Badge>
        </div>
      </div>
      <div className="tokGroup">
        <h2>Interacción con teclado</h2>
        <p className="typeDesc a11yText">El Badge no recibe foco ni emite eventos. Puede ir dentro de otro control, como un botón o un link, pero por sí solo no es enfocable.</p>
        <DocGrid
          columns={[
            { key: 'a', label: 'Elemento', width: 240 },
            { key: 'b', label: 'Orden de Tab' },
          ]}
          rows={[{ a: 'Badge', b: 'No aplica (no está en la secuencia de Tab)' }]}
        />
      </div>
      <div className="tokGroup">
        <h2>Etiquetado</h2>
        <ul className="typeList">
          <li>El texto del Badge es lo que lee el lector de pantalla; no necesita <code>aria-label</code> propio.</li>
          <li>Si el Badge va dentro de un control (por ejemplo, un contador sobre un botón de carrito), el nombre del control tiene que incluir el valor, como "Carrito, 2 notificaciones".</li>
          <li>Un Badge sin texto no se renderiza: no existe un Badge solo de color.</li>
          <li>Si el texto es largo y se corta con "…", el texto completo queda disponible en el atributo <code>title</code>.</li>
        </ul>
      </div>
      <div className="tokGroup">
        <h2>Contraste</h2>
        <p className="typeDesc a11yText">El texto necesita al menos 4.5:1 contra el fondo (WCAG 1.4.3). Medido para cada tipo:</p>
        <DocGrid
          columns={[
            { key: 'type', label: 'Tipo', width: 160 },
            { key: 'fg', label: 'Texto', width: 160, render: (r) => <code className="tokName">{r.fg}</code> },
            { key: 'bg', label: 'Fondo', width: 160, render: (r) => <code className="tokName">{r.bg}</code> },
            { key: 'ratio', label: 'Contraste', render: (r) => <span>{r.ratio}:1 {r.ratio >= 4.5 ? '✓' : '✗'}</span> },
          ]}
          rows={CONTRAST}
        />
      </div>
    </>
  );
}

export default function BadgePage() {
  const [tab, setTab] = useState('spec');
  return (
    <section className="tokSection docPage">
      <h1>Badge</h1>
      <Tabs items={TABS} value={tab} onChange={setTab} />
      <div style={{ marginTop: 'var(--spacing-lg)' }} data-panel={tab}>
        {tab === 'spec' && (
          <>
            <div className="tokGroup">
              <h2>Descripción</h2>
              <p className="typeDesc">{DESCRIPTION}</p>
              <div className="demo demoHero demoHeroTall">
                <Badge type="success">Badge</Badge>
              </div>
            </div>
            <div className="tokGroup">
              <h2>Semántica</h2>
              <VariantsBox />
            </div>
            {SPEC_SECTIONS.map((t) => (
              <div key={t} className="tokGroup">
                <h2>{t}</h2>
                {PENDING.includes(t) && <Pending />}
                {t === 'Anatomía' && <AnatomyBox />}
                {t === 'Medidas' && <MeasureBox />}
                {t === 'Tokens' && <TokensGrid />}
              </div>
            ))}
          </>
        )}
        {tab === 'accessibility' && <A11yTab />}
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
