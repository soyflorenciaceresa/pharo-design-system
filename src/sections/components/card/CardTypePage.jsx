import { useEffect, useRef, useState } from 'react';
import CardModule from '@kit/components/CardModule/CardModule.jsx';
import CardQuickAccess from '@kit/components/CardQuickAccess/CardQuickAccess.jsx';
import CardMetric from '@kit/components/CardMetric/CardMetric.jsx';
import Tabs from '@kit/components/Tabs/Tabs.jsx';
import DocGrid from '../../../lib/DocGrid.jsx';
import MeasureStage from '../../../lib/MeasureStage.jsx';
import ResourcesGrid from '../button/ResourcesGrid.jsx';
import TokenValue from '../button/TokenValue.jsx';
import Pending from '../../../lib/Pending.jsx';

const TABS = [
  { id: 'spec', label: 'Spec' },
  { id: 'develop', label: 'Develop' },
  { id: 'accessibility', label: 'Accessibility' },
];
const SPEC_SECTIONS = ['Descripción', 'Variantes', 'Anatomía', 'Estados', 'Size', 'Medidas', 'Buenas prácticas', 'Tokens'];
// Secciones que todavía no están documentadas: muestran un aviso en lugar de quedar con el título solo.
const PENDING = ['Size', 'Buenas prácticas'];

const ACCENTS = ['blue', 'violet', 'green', 'amber', 'red', 'cyan', 'pink', 'indigo', 'neutral'];
const cap = (s) => s[0].toUpperCase() + s.slice(1);
const GITHUB = 'https://github.com/soyflorenciaceresa/pharo-design-system/blob/main/lib/components';
const FIGMA = 'https://www.figma.com/design/bFoFYecHLZcuMroxIg8ZJI/Pharo-Design-System?node-id=';

// Tokens de acento (ícono y fondo del badge). Blue y neutral usan tokens propios; cada card define cuál es el fondo azul.
const accentTokens = (blueBg) => [
  ['--color-primary-default', 'Ícono · Blue', 'color'],
  [blueBg, 'Fondo del badge · Blue', 'color'],
  ...ACCENTS.slice(1, 8).flatMap((a) => [
    [`--color-accent-${a}`, `Ícono · ${cap(a)}`, 'color'],
    [`--color-accent-${a}-subtle`, `Fondo del badge · ${cap(a)}`, 'color'],
  ]),
  ['--color-text-secondary', 'Ícono · Neutral', 'color'],
  ['--color-surface-selected', 'Fondo del badge · Neutral', 'color'],
];

// Configuración de cada tipo de card. `at(sel, frac)` de las partes: marcador sobre ese elemento.
const CONFIG = {
  module: {
    description: 'Card de módulo (launcher): badge de ícono con acento, título y descripción apilados. Con href abre en pestaña nueva.',
    selection: true,
    props: [
      ['icon', 'string', 'Ícono del badge (clave de `icons.jsx`); `app-window` por defecto.'],
      ['accent', '"blue" | "violet" | "green" | "amber" | "red" | "cyan" | "pink" | "indigo" | "neutral"', 'Color del badge; `blue` por defecto.'],
      ['title / description', 'string', 'Nombre y descripción del módulo.'],
      ['href', 'string', 'Convierte la card en un enlace que abre en una pestaña nueva.'],
      ['onClick', '() => void', 'Click de la card cuando no es un enlace.'],
      ['selectable', 'boolean', 'Variante con selección: contenedor plano con un checkbox para habilitar o deshabilitar el módulo. Ignora `href` y `onClick`.'],
      ['checked / onChange', 'boolean / (event) => void', 'Estado y cambio del checkbox, solo con `selectable`.'],
    ],
    width: 174,
    sample: (p) => <CardModule title="Ports" description="Gestión de operaciones portuarias" {...p} />,
    accents: true,
    variants: ACCENTS.map((a) => ({ name: cap(a), props: { accent: a } })),
    parts: [
      ['Contenedor', 'top', '_card_', 0.85],
      ['Ícono del módulo (Module icon)', 'right', '_moduleIcon_'],
      ['Ícono', 'top', 'svg', 0.5],
      ['Título', 'right', '_title_'],
      ['Descripción', 'right', '_description_'],
    ],
    states: [['Default', ''], ['Hover', 'sim-hover-cm'], ['Focus', 'sim-focus-card']],
    measures: (w, { rel, box, tag }) => {
      const c = rel(w.querySelector('[class*="_card_"]'));
      const b = rel(w.querySelector('[class*="_moduleIcon_"]'));
      const t = rel(w.querySelector('[class*="_title_"]'));
      return [
        box(c, 'cotaBtn', { borderRadius: 22 }),
        box(b),
        tag('p 16', c.x, c.y - 30),
        tag('radio 16', c.x + c.w, c.y - 30, 'right'),
        tag('badge 36', b.x + b.w + 12, b.y + b.h / 2 - 10),
        tag('gap 16', c.x + c.w + 12, b.y + b.h + 4),
        tag('11 · 500 / 400', t.x, c.y + c.h + 12),
        tag('borde 1', c.x + c.w, c.y + c.h + 12, 'right'),
      ];
    },
    tokens: [
      ['--surface-card', 'Fondo de la card', 'color'],
      ['--color-border-default', 'Borde de la card', 'color'],
      ...accentTokens('--color-primary-disabled'),
      ['--color-text-default', 'Título', 'color'],
      ['--color-text-secondary', 'Descripción', 'color'],
      ['--color-accent-sidebar', 'Anillo de foco', 'color'],
      ['--radius-card', 'Radio de la card', 'size'],
      ['--radius-md', 'Radio del badge de ícono', 'size'],
      ['--spacing-md', 'Padding y gap entre badge y texto', 'size'],
      ['--spacing-xs', 'Gap entre título y descripción', 'size'],
      ['--font-family-base', 'Título y descripción · familia tipográfica', 'family'],
    ],
    resources: [
      { type: 'Figma', label: 'Abrir en Figma', href: `${FIGMA}857-168`, status: 'Disponible' },
      { type: 'Implementación', label: 'Ver en GitHub', href: `${GITHUB}/CardModule/CardModule.jsx`, status: 'Disponible' },
    ],
  },
  quick: {
    description: 'Acceso rápido: badge de ícono con acento, título y subtítulo opcional en fila.',
    width: 169,
    sample: (p) => <CardQuickAccess title="Mapa de calor" subtitle="Ports" {...p} />,
    accents: true,
    variants: ACCENTS.map((a) => ({ name: cap(a), props: { accent: a } })),
    parts: [
      ['Contenedor', 'top', '_card_', 0.85],
      ['Ícono del módulo (Module icon)', 'top', '_moduleIcon_', 0.5],
      ['Ícono', 'bottom', 'svg', 0.5],
      ['Título', 'top', '_title_', 0.3],
      ['Subtítulo', 'bottom', '_subtitle_', 0.3],
    ],
    states: [['Default', ''], ['Hover', 'sim-hover-cq'], ['Focus', 'sim-focus-card']],
    measures: (w, { rel, box, tag }) => {
      const c = rel(w.querySelector('[class*="_card_"]'));
      const b = rel(w.querySelector('[class*="_moduleIcon_"]'));
      const t = rel(w.querySelector('[class*="_title_"]'));
      return [
        box(c, 'cotaBtn', { borderRadius: 22 }),
        box(b),
        tag('p 16', c.x, c.y - 30),
        tag('radio 16', c.x + c.w, c.y - 30, 'right'),
        tag('gap 7', b.x + b.w + (t.x - b.x - b.w) / 2, c.y - 54, 'center'),
        tag('badge 36', b.x + b.w / 2, c.y + c.h + 12, 'center'),
        tag('11 · 500', c.x + c.w, c.y + c.h + 12, 'right'),
      ];
    },
    tokens: [
      ['--surface-card', 'Fondo de la card', 'color'],
      ['--color-border-default', 'Borde de la card', 'color'],
      ...accentTokens('--color-primary-subtle'),
      ['--color-text-default', 'Título', 'color'],
      ['--color-text-secondary', 'Subtítulo', 'color'],
      ['--color-accent-sidebar', 'Anillo de foco', 'color'],
      ['--radius-card', 'Radio de la card', 'size'],
      ['--radius-md', 'Radio del badge de ícono', 'size'],
      ['--spacing-md', 'Padding', 'size'],
      ['--spacing-xs', 'Gap entre título y subtítulo', 'size'],
      ['--font-family-base', 'Título y subtítulo · familia tipográfica', 'family'],
    ],
    resources: [
      { type: 'Figma', label: 'Abrir en Figma', href: `${FIGMA}858-128`, status: 'Disponible' },
      { type: 'Implementación', label: 'Ver en GitHub', href: `${GITHUB}/CardQuickAccess/CardQuickAccess.jsx`, status: 'Disponible' },
    ],
  },
  metric: {
    description: 'Card de métrica: etiqueta, valor y tendencia, con franja de acento a la izquierda.',
    width: 200,
    sample: (p) => <CardMetric label="Recepciones activas" value={47} trendLabel="+8 vs ayer" trendDirection="up" {...p} />,
    accents: false,
    variants: [
      { name: 'Tendencia al alza', props: {} },
      { name: 'Tendencia a la baja', props: { trendDirection: 'down', trendLabel: '-3 vs ayer' } },
      { name: 'Sin tendencia', props: { trendLabel: undefined } },
    ],
    parts: [
      ['Franja de acento', 'top', '_accentWrap_', 0.02],
      ['Contenedor', 'top', '_card_', 0.85],
      ['Etiqueta', 'top', '_label_', 0.3],
      ['Valor', 'bottom', '_value_', 0.4],
      ['Tendencia', 'bottom', '_trend_', 0.5],
    ],
    states: [['Default', ''], ['Hover', 'sim-hover-cmet']],
    measures: (w, { rel, box, tag }) => {
      const a = rel(w.querySelector('[class*="_accentWrap_"]'));
      const c = rel(w.querySelector('[class*="_card_"]'));
      const v = rel(w.querySelector('[class*="_value_"]'));
      return [
        box(a, 'cotaBtn', { borderRadius: 22 }),
        box(v),
        tag('franja 4', a.x - 8, a.y + a.h / 2 - 10, 'right'),
        tag('p 16', c.x, a.y - 30),
        tag('radio 16', a.x + a.w, a.y - 30, 'right'),
        tag('valor 26 · 700', v.x, a.y + a.h + 12),
        tag('11 · 500 / 10 · 600', a.x + a.w, a.y + a.h + 12, 'right'),
      ];
    },
    tokens: [
      ['--color-primary-default', 'Franja de acento y tendencia', 'color'],
      ['--surface-card', 'Fondo de la card', 'color'],
      ['--color-border-default', 'Borde de la card', 'color'],
      ['--color-text-secondary', 'Etiqueta', 'color'],
      ['--color-text-default', 'Valor', 'color'],
      ['--radius-card', 'Radio de la card', 'size'],
      ['--spacing-md', 'Padding y gap interno', 'size'],
      ['--spacing-xs', 'Ancho de la franja de acento', 'size'],
      ['--font-family-base', 'Etiqueta y tendencia · familia tipográfica', 'family'],
      ['--font-mono', 'Valor · familia tipográfica', 'family'],
    ],
    resources: [
      { type: 'Figma', label: 'Abrir en Figma', href: `${FIGMA}860-42`, status: 'Disponible' },
      { type: 'Implementación', label: 'Ver en GitHub', href: `${GITHUB}/CardMetric/CardMetric.jsx`, status: 'Disponible' },
    ],
  },
};

function NumberedBox({ items, itemWidth }) {
  return (
    <>
      <div className="demo demoHero demoHeroTall cardTypes">
        {items.map((it, i) => (
          <div key={it.name} className="heroItem" style={{ width: itemWidth }}>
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

// Marcador lateral: línea horizontal desde el elemento hasta el borde derecho de la figura y el número.
function SideMark({ n, x, y, to }) {
  return (
    <span className="cardSideMk" style={{ left: x, top: y }}>
      <span className="cardSideLine" style={{ width: to - x + 24 }} />
      <span className="anatNum">{n}</span>
    </span>
  );
}
function AnatMark({ n, side, left }) {
  return (
    <span className={`anatMk anatMk-${side}`} style={{ left }}>
      <span className="anatNum">{n}</span>
      <span className="anatLine" />
    </span>
  );
}

function AnatomyBox({ cfg }) {
  const stage = useRef(null);
  const [rects, setRects] = useState(null);
  const [stageW, setStageW] = useState(0);

  useEffect(() => {
    const st = stage.current;
    const o = st.getBoundingClientRect();
    const out = cfg.parts.map(([, , sel]) => {
      const el = st.querySelector(sel === 'svg' ? 'svg' : `[class*="${sel}"]`);
      const r = el.getBoundingClientRect();
      return { x: r.left - o.left, y: r.top - o.top, w: r.width, h: r.height };
    });
    setStageW(o.width);
    setRects(out);
  }, [cfg]);

  return (
    <>
      <div className="demo demoHero anatomyFig">
        <figure className="anatCol">
          <div className="anatStage" style={{ margin: '72px 96px' }} ref={stage}>
            <div style={{ zoom: 1.6, width: cfg.stageWidth }}>{cfg.sample({})}</div>
            {rects && cfg.parts.map(([name, side, , frac], i) => {
              const r = rects[i];
              if (side === 'right') return <SideMark key={name} n={i + 1} x={r.x + r.w} y={r.y + r.h / 2} to={stageW} />;
              return <AnatMark key={name} n={i + 1} side={side} left={r.x + r.w * (frac ?? 0.5)} />;
            })}
          </div>
        </figure>
      </div>
      <ul className="typeList">
        {cfg.parts.map(([name], i) => (
          <li key={name}><span className="numMark numMarkSm">{i + 1}</span>{name}</li>
        ))}
      </ul>
    </>
  );
}

function StatesBox({ cfg }) {
  const items = cfg.states.map(([name, cls]) => ({ name, node: <div className={cls}>{cfg.sample({})}</div> }));
  return <NumberedBox items={items} itemWidth={cfg.width} />;
}

function TokensGrid({ rows }) {
  return (
    <DocGrid
      columns={[
        { key: 'token', label: 'Token', width: 300, render: (r) => <code className="tokName">{r.token}</code> },
        { key: 'value', label: 'Valor', width: 200, render: (r) => <TokenValue token={r.token} kind={r.kind} /> },
        { key: 'use', label: 'Uso' },
      ]}
      rows={rows.map(([token, use, kind]) => ({ token, use, kind }))}
    />
  );
}

export default function CardTypePage({ title, kind }) {
  const [tab, setTab] = useState('spec');
  const cfg = CONFIG[kind];
  // Card Module suma la variante con selección después de Estados.
  const sections = cfg.selection ? [...SPEC_SECTIONS.slice(0, 4), 'Con selección', ...SPEC_SECTIONS.slice(4)] : SPEC_SECTIONS;
  const selectionItems = cfg.selection
    ? [
        { name: 'Sin marcar', node: <CardModule selectable onChange={() => {}} title="Ports" description="Gestión de operaciones portuarias" /> },
        { name: 'Marcada', node: <CardModule selectable checked onChange={() => {}} title="Ports" description="Gestión de operaciones portuarias" /> },
      ]
    : [];
  const variantItems = cfg.variants.map((v) => ({ name: v.name, node: cfg.sample(v.props) }));
  return (
    <section className="tokSection docPage">
      <h1>{title}</h1>
      <p className="homeDesc">{cfg.description}</p>
      <Tabs items={TABS} value={tab} onChange={setTab} />
      <div style={{ marginTop: 'var(--spacing-lg)' }} data-panel={tab}>
        {tab === 'spec' && sections.map((t) => (
          <div key={t} className="tokGroup">
            {t !== 'Descripción' && <h2>{t}</h2>}
            {PENDING.includes(t) && <Pending />}
            {t === 'Descripción' && (
              <>
                <div className="demo demoHero demoHeroTall"><div style={{ width: cfg.width }}>{cfg.sample({})}</div></div>
              </>
            )}
            {t === 'Variantes' && <NumberedBox items={variantItems} itemWidth={cfg.width} />}
            {t === 'Anatomía' && <AnatomyBox cfg={{ ...cfg, stageWidth: cfg.width + 40 }} />}
            {t === 'Estados' && <StatesBox cfg={cfg} />}
            {t === 'Con selección' && (
              <>
                <p className="typeDesc a11yText">Con `selectable`, la card sirve para habilitar o deshabilitar un módulo (por ejemplo por empresa) y no para abrirlo. Muestra un checkbox arriba a la derecha del badge y pasa de botón a contenedor plano: no navega, no tiene hover ni foco propio y solo se marca con el checkbox. Un checkbox dentro de un botón o un enlace es HTML inválido y confunde al lector de pantalla. Conserva el tamaño, el texto y el diseño de la card.</p>
                <NumberedBox items={selectionItems} itemWidth={cfg.width} />
              </>
            )}
            {t === 'Medidas' && (
              <MeasureStage zoom={1.4} build={cfg.measures}>
                <div style={{ width: cfg.width + 40 }}>{cfg.sample({})}</div>
              </MeasureStage>
            )}
            {t === 'Tokens' && <TokensGrid rows={cfg.tokens} />}
          </div>
        ))}
        {tab === 'develop' && (
          <>
            {cfg.props && (
              <div className="tokGroup">
                <h2>Props</h2>
                <DocGrid
                  columns={[
                    { key: 'a', label: 'Prop', width: 200, render: (r) => <code className="tokName">{r.a}</code> },
                    { key: 'b', label: 'Tipo', width: 320 },
                    { key: 'c', label: 'Descripción' },
                  ]}
                  rows={cfg.props.map(([a, b, c]) => ({ a, b, c }))}
                />
              </div>
            )}
            <div className="tokGroup">
              <h2>Resources</h2>
              <ResourcesGrid rows={cfg.resources} />
            </div>
          </>
        )}
      </div>
    </section>
  );
}
