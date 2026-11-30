import { useEffect, useRef, useState } from 'react';
import Tabs from '@kit/components/Tabs/Tabs.jsx';
import ToggleButton from '@kit/components/ToggleButton/ToggleButton.jsx';
import MeasureStage from '../../lib/MeasureStage.jsx';
import DocGrid from '../../lib/DocGrid.jsx';
import AnatMark from '../../lib/AnatMark.jsx';
import ResourcesGrid from './button/ResourcesGrid.jsx';
import TokenValue from './button/TokenValue.jsx';
import Pending from '../../lib/Pending.jsx';

const TABS = [
  { id: 'spec', label: 'Spec' },
  { id: 'develop', label: 'Develop' },
  { id: 'accessibility', label: 'Accessibility' },
];

const DESCRIPTION =
  'Botón de ícono que marca y desmarca una opción, y se muestra como una estrella: contorno cuando no está marcado y rellena cuando sí. En el kit se usa para marcar como favorito un maestro o proceso, y va a la derecha del título de la pantalla.';

const noop = () => {};

function Interactive() {
  const [fav, setFav] = useState(false);
  return <ToggleButton favorite={fav} onToggle={() => setFav((v) => !v)} />;
}

const STATES = [
  { name: 'Inactivo (sin marcar)', node: <ToggleButton favorite={false} onToggle={noop} /> },
  { name: 'Activo (marcado)', node: <ToggleButton favorite onToggle={noop} /> },
  { name: 'Foco', node: <div className="simFocusToggle"><ToggleButton favorite={false} onToggle={noop} /></div> },
];

function NumberedBox({ items }) {
  return (
    <>
      <div className="demo demoHero demoHeroTall accItems tgItems">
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

const PARTS = ['Ícono (estrella de 20 × 20)', 'Área clicable (24 × 24; 44 × 44 en pantallas táctiles)'];

function AnatomyBox() {
  const stage = useRef(null);
  const [g, setG] = useState(null);
  useEffect(() => {
    const st = stage.current;
    const o = st.getBoundingClientRect();
    const rel = (el) => {
      const r = el.getBoundingClientRect();
      return { x: r.left - o.left, y: r.top - o.top, w: r.width, h: r.height };
    };
    setG({ icon: rel(st.querySelector('svg')), btn: rel(st.querySelector('button')) });
  }, []);
  return (
    <>
      <div className="demo demoHero anatomyFig">
        <figure className="anatCol">
          <div className="anatStage tgAnat" ref={stage}>
            <div className="tgZoom"><ToggleButton favorite onToggle={noop} /></div>
            {g && (
              <>
                <span className="tgHit" style={{ left: g.btn.x - 2 * 3, top: g.btn.y - 2 * 3, width: g.btn.w + 4 * 3, height: g.btn.h + 4 * 3 }} />
                <AnatMark n={1} side="top" left={g.icon.x + g.icon.w / 2} top={g.btn.y - 6 - 56} line={24} />
                <AnatMark n={2} side="bottom" left={g.icon.x + g.icon.w / 2} top={g.btn.y + g.btn.h + 6} line={24} />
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
      zoom={4}
      build={(w, { rel, box, tag }) => {
        const b = rel(w.querySelector('button'));
        const ic = rel(w.querySelector('svg'));
        const hit = { x: b.x - 2 * 4, y: b.y - 2 * 4, w: b.w + 4 * 4, h: b.h + 4 * 4 };
        return [
          box(hit, 'cotaBox'),
          box(ic, 'cotaBox'),
          tag('ícono 20 × 20', ic.x + ic.w / 2, hit.y - 26, 'center'),
          tag('área clicable 24 × 24', hit.x + hit.w + 14, hit.y + hit.h / 2 - 10),
        ];
      }}
    >
      <ToggleButton favorite onToggle={noop} />
    </MeasureStage>
  );
}

const TOKENS = [
  ['--color-yellow-500', 'Color de la estrella, marcada o no', 'color'],
  ['--border-width-focus', 'Grosor del anillo de foco', 'size'],
  ['--color-border-focus', 'Color del anillo de foco', 'color'],
  ['--radius-sm', 'Esquinas del anillo de foco', 'size'],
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

const PROPS = [
  ['favorite', 'boolean', 'Si está marcado (estrella rellena). Default false.'],
  ['onToggle', '() => void', 'Se llama al hacer clic; la pantalla cambia el valor de `favorite`.'],
  ['aria-label', 'string', 'Nombre accesible. Por defecto es fijo: "Favorito".'],
  ['...resto', 'props de <button>', 'Cualquier otra prop nativa se pasa al botón.'],
];

const RESOURCES = [
  { type: 'Figma', label: 'Abrir en Figma (Toggle Icon)', href: 'https://www.figma.com/design/bFoFYecHLZcuMroxIg8ZJI/Pharo-Design-System?node-id=657-39', status: 'Disponible' },
  { type: 'Figma', label: 'Toggle Icon - Spec', href: 'https://www.figma.com/design/bFoFYecHLZcuMroxIg8ZJI/Pharo-Design-System?node-id=660-2', status: 'Disponible' },
  { type: 'Figma', label: 'Toggle Icon - Handoff Dev', href: 'https://www.figma.com/design/bFoFYecHLZcuMroxIg8ZJI/Pharo-Design-System?node-id=663-5', status: 'Disponible' },
  { type: 'Implementación', label: 'Ver en GitHub', href: 'https://github.com/soyflorenciaceresa/pharo-design-system/blob/main/lib/components/ToggleButton/ToggleButton.jsx', status: 'Disponible' },
];

// Las secciones sin información (buenas prácticas) quedan solo con el título.
const SPEC_SECTIONS = ['Anatomía', 'Estados', 'Medidas', 'Buenas prácticas', 'Tokens'];
// Secciones que todavía no están documentadas: muestran un aviso en lugar de quedar con el título solo.
const PENDING = ['Buenas prácticas'];

// Contraste medido con los colores de los tokens. Elementos de interfaz: 3:1 (WCAG 1.4.11).
const CONTRAST = [
  { part: 'Estrella sobre blanco', a: '#EAB308', b: '#FFFFFF', ratio: 1.92, min: 3 },
  { part: 'Estrella sobre el fondo de página', a: '#EAB308', b: '#F8F8F9', ratio: 1.81, min: 3 },
];

function A11yTab() {
  return (
    <>
      <div className="tokGroup">
        <h2>Guidelines</h2>
        <p className="typeDesc a11yText">Es un botón de alternancia (toggle button): el estado marcado lo comunica <code>aria-pressed</code>, no la etiqueta. Por eso el nombre accesible es fijo ("Favorito"); si cambiara entre "Agregar a favoritos" y "Quitar de favoritos" junto con <code>aria-pressed</code>, el lector anunciaría la acción y el estado a la vez. La estrella es decorativa para el lector.</p>
        <div className="demo demoHero demoHeroTall"><Interactive /></div>
      </div>
      <div className="tokGroup">
        <h2>Interacción con teclado</h2>
        <DocGrid
          columns={[
            { key: 'a', label: 'Tecla', width: 200 },
            { key: 'b', label: 'Acción' },
          ]}
          rows={[
            { a: 'Tab', b: 'Lleva el foco al botón; el anillo de foco rodea la estrella' },
            { a: 'Enter / Espacio', b: 'Marca o desmarca' },
          ]}
        />
      </div>
      <div className="tokGroup">
        <h2>Área táctil</h2>
        <p className="typeDesc a11yText">La estrella mide 20 × 20 px, menos que el mínimo AA de 24 × 24. Un área invisible la amplía sin cambiar su tamaño visual: 24 × 24 px con mouse y 44 × 44 px en pantallas táctiles (este último valor es un supuesto pendiente de validar con diseño).</p>
      </div>
      <div className="tokGroup">
        <h2>Contraste</h2>
        <DocGrid
          columns={[
            { key: 'part', label: 'Parte' },
            { key: 'a', label: 'Color', width: 110, render: (r) => <code className="tokName">{r.a}</code> },
            { key: 'b', label: 'Fondo', width: 110, render: (r) => <code className="tokName">{r.b}</code> },
            { key: 'ratio', label: 'Contraste', width: 280, render: (r) => <span>{r.ratio}:1 {r.ratio >= r.min ? '✓' : `✗ por debajo de ${r.min}:1`}</span> },
          ]}
          rows={CONTRAST}
        />
        <p className="typeDesc a11yText">El criterio para elementos de interfaz es 3:1 (WCAG 1.4.11). Como el estado se comunica además con el relleno de la estrella y con <code>aria-pressed</code>, el color no es lo único que lo indica, pero el amarillo sobre blanco es difícil de ver. Conviene un amarillo más oscuro para el ícono.</p>
      </div>
      <div className="tokGroup">
        <h2>Pendientes</h2>
        <ul className="typeList">
          <li>Hover, Pressed y Disabled no tienen diseño: hoy solo cambia el cursor.</li>
          <li>La etiqueta fija "Favorito" es una decisión recomendada en el handoff, todavía sin validar con el equipo.</li>
          <li>El anillo de foco es una propuesta del handoff, sin diseño en Figma.</li>
        </ul>
      </div>
    </>
  );
}

export default function ToggleButtonPage() {
  const [tab, setTab] = useState('spec');
  return (
    <section className="tokSection docPage">
      <h1>Toggle button</h1>
      <Tabs items={TABS} value={tab} onChange={setTab} />
      <div style={{ marginTop: 'var(--spacing-lg)' }} data-panel={tab}>
        {tab === 'spec' && (
          <>
            <div className="tokGroup">
              <h2>Descripción</h2>
              <p className="typeDesc a11yText">{DESCRIPTION}</p>
              <div className="demo demoHero demoHeroTall"><Interactive /></div>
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
        {tab === 'accessibility' && <A11yTab />}
        {tab === 'develop' && (
          <>
            <div className="tokGroup">
              <h2>Props</h2>
              <DocGrid
                columns={[
                  { key: 'a', label: 'Prop', width: 200, render: (r) => <code className="tokName">{r.a}</code> },
                  { key: 'b', label: 'Tipo', width: 200 },
                  { key: 'c', label: 'Descripción' },
                ]}
                rows={PROPS.map(([a, b, c]) => ({ a, b, c }))}
              />
            </div>
            <div className="tokGroup">
              <h2>Resources</h2>
              <ResourcesGrid rows={RESOURCES} />
            </div>
          </>
        )}
      </div>
    </section>
  );
}
