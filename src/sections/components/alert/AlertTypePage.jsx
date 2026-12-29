import { useEffect, useRef, useState } from 'react';
import Tabs from '@kit/components/Tabs/Tabs.jsx';
import DocGrid from '../../../lib/DocGrid.jsx';
import MeasureStage from '../../../lib/MeasureStage.jsx';
import ResourcesGrid from '../button/ResourcesGrid.jsx';
import TokenValue from '../button/TokenValue.jsx';
import AlertPreview, { ALERT_TYPES, alertLabel } from './AlertPreview.jsx';
import Pending from '../../../lib/Pending.jsx';

const TABS = [
  { id: 'spec', label: 'Spec' },
  { id: 'develop', label: 'Develop' },
  { id: 'accessibility', label: 'Accessibility' },
];

const SPEC_SECTIONS = ['Descripción', 'Semántica', 'Anatomía', 'Screen sizes', 'Medidas', 'Buenas prácticas', 'Tokens'];
// Secciones que todavía no están documentadas: muestran un aviso en lugar de quedar con el título solo.
const PENDING = ['Screen sizes', 'Buenas prácticas'];

const DESCRIPTIONS = {
  page: 'Aviso a nivel de página: franja de acento a la izquierda, fondo de color y esquinas rectas. Informa un resultado o un estado sin interrumpir lo que la persona está haciendo.',
  section: 'Aviso a nivel de sección: fondo de color y esquinas redondeadas, sin franja lateral. Informa un resultado o un estado de un bloque de la pantalla.',
  inline: 'Aviso en línea con el contenido: solo ícono, título y mensaje, sin fondo ni franja lateral.',
};

function NumberedBox({ placement }) {
  return (
    <>
      <div className="demo demoHero demoHeroTall">
        <div className="alStack">
          {ALERT_TYPES.map((t, i) => (
            <div key={t} className="alRow">
              <AlertPreview type={t} placement={placement} />
              <span className="numMark">{i + 1}</span>
            </div>
          ))}
        </div>
      </div>
      <ul className="typeList">
        {ALERT_TYPES.map((t, i) => (
          <li key={t}><span className="numMark numMarkSm">{i + 1}</span>{alertLabel(t)}</li>
        ))}
      </ul>
    </>
  );
}

function AnatMark({ n, side = 'top', left }) {
  return (
    <span className={`anatMk anatMk-${side}`} style={{ left }}>
      <span className="anatNum">{n}</span>
      <span className="anatLine" />
    </span>
  );
}

// Partes por placement y dónde va su marcador: [nombre, lado, x dentro del Alert].
const ANATOMY = {
  page: [
    ['Contenedor', 'bottom', (g) => g.box.w - 40],
    ['Franja de acento', 'bottom', () => 1.5],
    ['Ícono', 'top', (g) => g.icon.x + g.icon.w / 2],
    ['Título', 'top', (g) => g.title.x + 40],
    ['Mensaje', 'bottom', (g) => g.msg.x + 80],
    ['Botón cerrar', 'top', (g) => g.close.x + g.close.w / 2],
  ],
  section: [
    ['Contenedor', 'bottom', (g) => g.box.w - 40],
    ['Ícono', 'top', (g) => g.icon.x + g.icon.w / 2],
    ['Título', 'top', (g) => g.title.x + 40],
    ['Mensaje', 'bottom', (g) => g.msg.x + 80],
    ['Botón cerrar', 'top', (g) => g.close.x + g.close.w / 2],
  ],
  inline: [
    ['Ícono', 'top', (g) => g.icon.x + g.icon.w / 2],
    ['Título', 'top', (g) => g.title.x + 40],
    ['Mensaje', 'bottom', (g) => g.msg.x + 80],
    ['Botón cerrar', 'top', (g) => g.close.x + g.close.w / 2],
  ],
};

function AnatomyBox({ placement }) {
  const stage = useRef(null);
  const [g, setG] = useState(null);
  const parts = ANATOMY[placement];

  useEffect(() => {
    const st = stage.current;
    const o = st.getBoundingClientRect();
    const rel = (sel) => {
      const r = st.querySelector(sel).getBoundingClientRect();
      return { x: r.left - o.left, y: r.top - o.top, w: r.width, h: r.height };
    };
    setG({ box: rel('[class*="_alert_"]'), icon: rel('svg'), title: rel('[class*="_title_"]'), msg: rel('[class*="_message_"]'), close: rel('button') });
  }, []);

  return (
    <>
      <div className="demo demoHero anatomyFig">
        <figure className="anatCol">
          <div className="anatStage" style={{ width: 560, margin: '72px 48px' }} ref={stage}>
            <AlertPreview type="info" placement={placement} />
            {g && parts.map(([name, side, at], i) => <AnatMark key={name} n={i + 1} side={side} left={at(g)} />)}
          </div>
        </figure>
      </div>
      <ul className="typeList">
        {parts.map(([name], i) => (
          <li key={name}><span className="numMark numMarkSm">{i + 1}</span>{name}</li>
        ))}
      </ul>
    </>
  );
}

function MeasureBox({ placement }) {
  return (
    <MeasureStage
      zoom={1.4}
      build={(w, { rel, box, tag }) => {
        const c = rel(w.querySelector('[class*="_alert_"]'));
        const i = rel(w.querySelector('svg'));
        const t = rel(w.querySelector('[class*="_title_"]'));
        const m = rel(w.querySelector('[class*="_message_"]'));
        return [
          box(c, 'cotaBtn', { borderRadius: placement === 'section' ? 11 : 0 }),
          box(i),
          box(t),
          box(m),
          tag('p 16', c.x, c.y - 30),
          placement === 'page' && tag('franja 3', c.x - 8, c.y + c.h / 2 - 10, 'right'),
          placement === 'section' && tag('radio 8', c.x + c.w, c.y - 30, 'right'),
          tag('gap 16', i.x + i.w + (t.x - i.x - i.w) / 2, c.y - 54, 'center'),
          tag('ícono 20', i.x + i.w / 2, c.y + c.h + 12, 'center'),
          tag('gap 4', t.x + t.w + 16, t.y + t.h - 6),
          tag('16 · 600 / 400 · 1.4', c.x + c.w, c.y + c.h + 12, 'right'),
        ].filter(Boolean);
      }}
    >
      <div style={{ width: 420 }}><AlertPreview type="info" placement={placement} /></div>
    </MeasureStage>
  );
}

// Tokens según qué dibuja cada placement: [token, uso, tipo de valor].
const TYPE_TOKENS = [
  ['info', 'Info', '--color-info', '--color-primary-default'],
  ['success', 'Success', '--color-success', '--color-success-default'],
  ['error', 'Error', '--color-danger', '--color-danger-default'],
  ['warning', 'Warning', '--color-warning', '--color-warning-default'],
];

function tokensFor(placement) {
  const rows = [];
  for (const [, label, base, accent] of TYPE_TOKENS) {
    if (placement !== 'inline') rows.push([`${base}-subtle`, `Fondo · ${label}`, 'color']);
    rows.push([`${base}-on-subtle`, `Título, mensaje y botón cerrar · ${label}`, 'color']);
    rows.push([accent, `${placement === 'page' ? 'Franja e ícono' : 'Ícono'} · ${label}`, 'color']);
  }
  rows.push(['--spacing-md', 'Padding y gap entre ícono y texto', 'size']);
  rows.push(['--spacing-xs', 'Gap entre título y mensaje', 'size']);
  if (placement === 'section') rows.push(['--radius-md', 'Radio del contenedor', 'size']);
  rows.push(['--color-border-focus', 'Anillo de foco del botón cerrar', 'color']);
  rows.push(['--radius-sm', 'Radio del anillo de foco', 'size']);
  rows.push(['--font-family-base', 'Título y mensaje · familia tipográfica', 'family']);
  return rows;
}

function TokensGrid({ placement }) {
  return (
    <DocGrid
      columns={[
        { key: 'token', label: 'Token', width: 300, render: (r) => <code className="tokName">{r.token}</code> },
        { key: 'value', label: 'Valor', width: 200, render: (r) => <TokenValue token={r.token} kind={r.kind} /> },
        { key: 'use', label: 'Uso' },
      ]}
      rows={tokensFor(placement).map(([token, use, kind]) => ({ token, use, kind }))}
    />
  );
}

const GITHUB = 'https://github.com/soyflorenciaceresa/pharo-design-system/blob/main/lib/components/Alert/Alert.jsx';
const FIGMA = 'https://www.figma.com/design/bFoFYecHLZcuMroxIg8ZJI/Pharo-Design-System?node-id=782-1946';

// Figma solo define el diseño de Page; Section e Inline son variantes del código sin frame propio.
const RESOURCES = {
  page: [
    { type: 'Figma', label: 'Abrir en Figma', href: FIGMA, status: 'Disponible' },
    { type: 'Implementación', label: 'Ver en GitHub', href: GITHUB, status: 'Disponible' },
  ],
  section: [{ type: 'Implementación', label: 'Ver en GitHub', href: GITHUB, status: 'Disponible' }],
  inline: [{ type: 'Implementación', label: 'Ver en GitHub', href: GITHUB, status: 'Disponible' }],
};

// Accesibilidad: igual para los tres niveles. Roles según la semántica; contraste del anillo de foco medido contra cada fondo.
const ROLES = [
  { type: 'error', role: 'alert', live: 'Inmediato (assertive)' },
  { type: 'warning', role: 'alert', live: 'Inmediato (assertive)' },
  { type: 'info', role: 'status', live: 'Sin interrumpir (polite)' },
  { type: 'success', role: 'status', live: 'Sin interrumpir (polite)' },
];
// Anillo de foco (--color-border-focus, #667AFD) contra el fondo de cada semántica; mínimo WCAG 1.4.11: 3:1.
const FOCUS_CONTRAST = [
  { type: 'info', bg: '#ECEEFF', ratio: 3.16 },
  { type: 'success', bg: '#DCFCE7', ratio: 3.32 },
  { type: 'warning', bg: '#FEF3C7', ratio: 3.27 },
  { type: 'error', bg: '#FEE2E2', ratio: 2.98 },
];

function A11yTab({ placement }) {
  return (
    <>
      <div className="tokGroup">
        <h2>Guidelines</h2>
        <p className="typeDesc a11yText">El Alert informa sin interrumpir lo que la persona está haciendo. El significado no puede depender solo del color ni del ícono: el tipo de mensaje tiene que estar en el título o en el texto. El ícono es decorativo (<code>aria-hidden</code>).</p>
      </div>
      <div className="tokGroup">
        <h2>Roles y anuncios</h2>
        <p className="typeDesc a11yText">El lector de pantalla anuncia el Alert al aparecer, según su semántica.</p>
        <DocGrid
          columns={[
            { key: 'type', label: 'Semántica', width: 200, render: (r) => alertLabel(r.type) },
            { key: 'role', label: 'Rol', width: 200, render: (r) => <code className="tokName">role="{r.role}"</code> },
            { key: 'live', label: 'Anuncio' },
          ]}
          rows={ROLES}
        />
      </div>
      <div className="tokGroup">
        <h2>Interacción con teclado</h2>
        <p className="typeDesc a11yText">Lo único interactivo es el botón de cerrar, que está en el orden natural de tabulación. Enter o Espacio cierran el Alert. Si el mensaje incluye un link, el orden es primero el link y después el botón de cerrar. Hoy el Alert no tiene botón de acción.</p>
        <div className="demo demoHero demoHeroTall">
          <div className="alStack">
            <div className="sim-focus-alert"><AlertPreview type="info" placement={placement} /></div>
          </div>
        </div>
      </div>
      <div className="tokGroup">
        <h2>Botón de cerrar</h2>
        <ul className="typeList">
          <li>Tiene etiqueta accesible (<code>aria-label</code>, "Cerrar" por defecto) y se puede cambiar con <code>closeLabel</code>.</li>
          <li>Foco visible con anillo de <code>--color-border-focus</code>, a 2px del botón.</li>
          <li>Área táctil de 44×44 en pantallas táctiles, sin cambiar el tamaño visual (20×20).</li>
        </ul>
      </div>
      <div className="tokGroup">
        <h2>Indicador de foco y contraste</h2>
        <p className="typeDesc a11yText">El anillo de foco necesita al menos 3:1 contra el fondo (WCAG 1.4.11). Medido contra el fondo de cada semántica{placement === 'inline' ? ' (Inline no tiene fondo propio: el anillo apoya sobre el fondo de la página, 3.43:1)' : ''}:</p>
        <DocGrid
          columns={[
            { key: 'type', label: 'Semántica', width: 200, render: (r) => alertLabel(r.type) },
            { key: 'bg', label: 'Fondo', width: 200, render: (r) => <code className="tokName">{r.bg}</code> },
            { key: 'ratio', label: 'Contraste', render: (r) => <span>{r.ratio}:1 {r.ratio >= 3 ? '✓' : '✗ por debajo de 3:1'}</span> },
          ]}
          rows={FOCUS_CONTRAST}
        />
      </div>
    </>
  );
}

export default function AlertTypePage({ title, placement }) {
  const [tab, setTab] = useState('spec');
  return (
    <section className="tokSection docPage">
      <h1>{title}</h1>
      <p className="homeDesc">{DESCRIPTIONS[placement]}</p>
      <Tabs items={TABS} value={tab} onChange={setTab} />
      <div style={{ marginTop: 'var(--spacing-lg)' }} data-panel={tab}>
        {tab === 'spec' && SPEC_SECTIONS.map((t) => (
          <div key={t} className="tokGroup">
            {t !== 'Descripción' && <h2>{t}</h2>}
            {PENDING.includes(t) && <Pending />}
            {t === 'Descripción' && (
              <>
                <div className="demo demoHero demoHeroTall"><div className="alStack"><AlertPreview type="info" placement={placement} /></div></div>
              </>
            )}
            {t === 'Semántica' && <NumberedBox placement={placement} />}
            {t === 'Anatomía' && <AnatomyBox placement={placement} />}
            {t === 'Medidas' && <MeasureBox placement={placement} />}
            {t === 'Tokens' && <TokensGrid placement={placement} />}
          </div>
        ))}
        {tab === 'accessibility' && <A11yTab placement={placement} />}
        {tab === 'develop' && (
          <div className="tokGroup">
            <h2>Resources</h2>
            <ResourcesGrid rows={RESOURCES[placement]} />
          </div>
        )}
      </div>
    </section>
  );
}
