import { useEffect, useRef, useState } from 'react';
import ActivityItem from '@kit/components/ActivityItem/ActivityItem.jsx';
import Tabs from '@kit/components/Tabs/Tabs.jsx';
import DocGrid from '../../lib/DocGrid.jsx';
import AnatMark from '../../lib/AnatMark.jsx';
import MeasureStage from '../../lib/MeasureStage.jsx';
import ResourcesGrid from './button/ResourcesGrid.jsx';
import TokenValue from './button/TokenValue.jsx';
import Pending from '../../lib/Pending.jsx';

const TABS = [
  { id: 'spec', label: 'Spec' },
  { id: 'develop', label: 'Develop' },
  { id: 'accessibility', label: 'Accessibility' },
];

const DESCRIPTION =
  'Fila que resume una acción reciente de una persona: avatar con sus iniciales, nombre, hora y una descripción corta. Es solo informativa y está pensada para apilarse en una lista.';

const SAMPLE = { name: 'Carlos Mendoza', time: 'hace 3 min', description: 'Aprobó el turno de camión' };

// El item real suelto: como está pensado para apilarse no trae borde superior, así que la documentación se lo agrega.
const Demo = () => (
  <div className="actSingle"><ActivityItem {...SAMPLE} /></div>
);

const PARTS = ['Avatar', 'Nombre', 'Hora', 'Descripción'];

function AnatomyBox() {
  const stage = useRef(null);
  const [g, setG] = useState(null);
  useEffect(() => {
    const st = stage.current;
    const o = st.getBoundingClientRect();
    const rel = (sel) => {
      const r = st.querySelector(sel).getBoundingClientRect();
      return { x: r.left - o.left, y: r.top - o.top, w: r.width, h: r.height };
    };
    setG({ item: rel('[class*="_item_"]'), avatar: rel('[class*="_avatar_"]'), name: rel('[class*="_name_"]'), time: rel('[class*="_time_"]'), desc: rel('[class*="_description_"]') });
  }, []);
  return (
    <>
      <div className="demo demoHero anatomyFig">
        <figure className="anatCol">
          <div className="anatStage actStage" ref={stage}>
            <Demo />
            {g && (
              <>
                {[[1, g.avatar, g.avatar.w / 2], [2, g.name, g.name.w / 2], [3, g.time, g.time.w / 2]].map(([n, p, dx]) => (
                  <AnatMark key={n} n={n} side="top" left={p.x + dx} top={g.item.y - 36} line={p.y - g.item.y + 8} />
                ))}
                <AnatMark n={4} side="bottom" left={g.desc.x + 40} top={g.desc.y + g.desc.h} line={g.item.y + g.item.h + 8 - (g.desc.y + g.desc.h)} />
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

// Estados: en reposo y con el cursor encima (hover simulado con una clase de la documentación).
const STATES = [
  { name: 'Default', node: <Demo /> },
  { name: 'Hover', node: <div className="sim-hover-act"><Demo /></div> },
];

function StatesBox() {
  return (
    <>
      <div className="demo demoHero demoHeroTall accItems">
        {STATES.map((s, i) => (
          <div key={s.name} className="heroItem accItem">
            {s.node}
            <span className="numMark">{i + 1}</span>
          </div>
        ))}
      </div>
      <ul className="typeList">
        {STATES.map((s, i) => (
          <li key={s.name}><span className="numMark numMarkSm">{i + 1}</span>{s.name}</li>
        ))}
      </ul>
    </>
  );
}

function MeasureBox() {
  return (
    <MeasureStage
      zoom={2}
      build={(root, { rel, box, tag }) => {
        const item = rel(root.querySelector('[class*="_item_"]'));
        const avatar = rel(root.querySelector('[class*="_avatar_"]'));
        const body = rel(root.querySelector('[class*="_body_"]'));
        return (
          <>
            {box(item, 'cotaBtn', { borderRadius: 0 })}
            {box(avatar)}
            {box(body)}
            {tag('p 15', item.x, item.y - 22)}
            {tag('avatar 24.5', avatar.x + avatar.w / 2, item.y + item.h + 8, 'center')}
            {tag('gap 10.5', avatar.x + avatar.w + (body.x - avatar.x - avatar.w) / 2, item.y - 22, 'center')}
          </>
        );
      }}
    >
      <ActivityItem {...SAMPLE} />
    </MeasureStage>
  );
}

// Tokens del Activity item: [token, uso, tipo de valor].
const TOKENS = [
  ['--surface-card', 'Fondo del ítem', 'color'],
  ['--color-surface-hover', 'Fondo en hover', 'color'],
  ['--color-border-default', 'Bordes laterales e inferior', 'color'],
  ['--color-text-default', 'Nombre', 'color'],
  ['--color-text-secondary', 'Hora y descripción', 'color'],
  ['--color-text-inverse', 'Iniciales del avatar', 'color'],
  ['--color-avatar-1', 'Fondo del avatar (1 de 6, según la persona)', 'color'],
  ['--radius-full', 'Radio del avatar', 'size'],
  ['--spacing-sm', 'Gap entre nombre y hora', 'size'],
  ['--font-family-base', 'Familia tipográfica', 'family'],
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
  { type: 'Figma', label: 'Abrir en Figma', href: 'https://www.figma.com/design/bFoFYecHLZcuMroxIg8ZJI/Pharo-Design-System?node-id=433-2719', status: 'Disponible' },
  { type: 'Implementación', label: 'Ver en GitHub', href: 'https://github.com/soyflorenciaceresa/pharo-design-system/blob/main/lib/components/ActivityItem/ActivityItem.jsx', status: 'Disponible' },
];

// Las secciones sin información (buenas prácticas) quedan solo con el título.
const SPEC_SECTIONS = ['Anatomía', 'Estados', 'Medidas', 'Buenas prácticas', 'Tokens'];
// Secciones que todavía no están documentadas: muestran un aviso en lugar de quedar con el título solo.
const PENDING = ['Buenas prácticas'];

// Contraste medido con los colores de los tokens. Texto de 9–11px: 4.5:1 (WCAG 1.4.3).
const CONTRAST = [
  { part: 'Nombre', fg: '#061E30', bg: '#FFFFFF', ratio: 16.99 },
  { part: 'Nombre en hover', fg: '#061E30', bg: '#F7F8FA', ratio: 15.99 },
  { part: 'Hora y descripción', fg: '#6A7883', bg: '#FFFFFF', ratio: 4.54 },
  { part: 'Hora y descripción en hover', fg: '#6A7883', bg: '#F7F8FA', ratio: 4.27 },
  { part: 'Iniciales sobre avatar 1', fg: '#FFFFFF', bg: '#3563E9', ratio: 5.11 },
  { part: 'Iniciales sobre avatar 2', fg: '#FFFFFF', bg: '#14B8A6', ratio: 2.49 },
  { part: 'Iniciales sobre avatar 3', fg: '#FFFFFF', bg: '#8B5CF6', ratio: 4.23 },
  { part: 'Iniciales sobre avatar 4', fg: '#FFFFFF', bg: '#F97316', ratio: 2.8 },
  { part: 'Iniciales sobre avatar 5', fg: '#FFFFFF', bg: '#EC4899', ratio: 3.53 },
  { part: 'Iniciales sobre avatar 6', fg: '#FFFFFF', bg: '#22C55E', ratio: 2.28 },
];

function A11yTab() {
  return (
    <>
      <div className="tokGroup">
        <h2>Guidelines</h2>
        <p className="typeDesc a11yText">El Activity item es informativo y no interactivo: está hecho con elementos de texto comunes, sin rol propio. No recibe foco ni emite eventos, y la información no debe depender del color del avatar ni del hover.</p>
        <div className="demo demoHero demoHeroTall"><Demo /></div>
      </div>
      <div className="tokGroup">
        <h2>Interacción con teclado</h2>
        <p className="typeDesc a11yText">No está en el orden de Tab ni tiene indicador de foco. El hover solo cambia el fondo para dar contexto visual y no revela información ni acciones adicionales.</p>
        <DocGrid
          columns={[
            { key: 'a', label: 'Elemento', width: 240 },
            { key: 'b', label: 'Orden de Tab' },
          ]}
          rows={[{ a: 'Activity item', b: 'No aplica (no está en la secuencia de Tab)' }]}
        />
      </div>
      <div className="tokGroup">
        <h2>Orden de lectura</h2>
        <p className="typeDesc a11yText">El lector de pantalla lee el contenido en este orden:</p>
        <ul className="typeList">
          <li>Iniciales del avatar.</li>
          <li>Nombre.</li>
          <li>Hora.</li>
          <li>Descripción.</li>
        </ul>
        <p className="typeDesc a11yText">La hora se escribe como texto relativo (“hace 3 min”). Si el mismo ítem se muestra en un momento distinto, el texto puede quedar desactualizado: conviene que la pantalla lo recalcule.</p>
      </div>
      <div className="tokGroup">
        <h2>Contraste</h2>
        <p className="typeDesc a11yText">El texto necesita al menos 4.5:1 contra su fondo (WCAG 1.4.3), y estos textos son de entre 9 y 11 px. Medido para cada parte:</p>
        <DocGrid
          columns={[
            { key: 'part', label: 'Parte' },
            { key: 'fg', label: 'Texto', width: 110, render: (r) => <code className="tokName">{r.fg}</code> },
            { key: 'bg', label: 'Fondo', width: 110, render: (r) => <code className="tokName">{r.bg}</code> },
            { key: 'ratio', label: 'Contraste', width: 240, render: (r) => <span>{r.ratio}:1 {r.ratio >= 4.5 ? '✓' : '✗ por debajo de 4.5:1'}</span> },
          ]}
          rows={CONTRAST}
        />
        <p className="typeDesc a11yText">Cinco de los seis colores de avatar no alcanzan 4.5:1 con las iniciales blancas, y la hora y la descripción pasan al hacer hover por muy poco (4.27:1). Son puntos a resolver con diseño, por ejemplo con colores de avatar más oscuros.</p>
      </div>
      <div className="tokGroup">
        <h2>Otros</h2>
        <ul className="typeList">
          <li>La transición del fondo en hover se desactiva con <code>prefers-reduced-motion</code>.</li>
        </ul>
      </div>
      <div className="tokGroup">
        <h2>Pendientes</h2>
        <ul className="typeList">
          <li>Las iniciales del avatar repiten el nombre y hoy el lector de pantalla las lee en voz alta: deberían ocultarse (<code>aria-hidden</code>).</li>
          <li>La hora podría marcarse con <code>&lt;time datetime&gt;</code> para dar la fecha exacta.</li>
          <li>El Activity list apila los ítems sin marcarlos como lista (<code>&lt;ul&gt;</code> y <code>&lt;li&gt;</code>), así que el lector no anuncia cuántos elementos hay.</li>
        </ul>
      </div>
    </>
  );
}

export default function ActivityItemPage() {
  const [tab, setTab] = useState('spec');
  return (
    <section className="tokSection docPage">
      <h1>Activity item</h1>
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
                {t === 'Estados' && <StatesBox />}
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
