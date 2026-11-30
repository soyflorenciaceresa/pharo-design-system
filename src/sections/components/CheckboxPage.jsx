import { useEffect, useRef, useState } from 'react';
import Checkbox from '@kit/components/Checkbox/Checkbox.jsx';
import Tabs from '@kit/components/Tabs/Tabs.jsx';
import MeasureStage from '../../lib/MeasureStage.jsx';
import CheckboxBestPractices from './CheckboxBestPractices.jsx';
import DocGrid from '../../lib/DocGrid.jsx';
import ResourcesGrid from './button/ResourcesGrid.jsx';
import TokenValue from './button/TokenValue.jsx';

const TABS = [
  { id: 'spec', label: 'Spec' },
  { id: 'develop', label: 'Develop' },
  { id: 'accessibility', label: 'Accessibility' },
];

const DESCRIPTION =
  'Control de formulario para activar o desactivar una opción de forma independiente. Se usa solo o en una lista vertical, un checkbox por línea.';

function Interactive() {
  const [v, setV] = useState(true);
  return <Checkbox label="Checkbox" checked={v} onChange={(e) => setV(e.target.checked)} />;
}

const Demo = (props) => <Checkbox label="Checkbox" onChange={() => {}} {...props} />;

const STATES = [
  { name: 'Unchecked', node: <Demo /> },
  { name: 'Checked', node: <Demo checked /> },
  { name: 'Focus', node: <div className="sim-focus-cb"><Demo /></div> },
  { name: 'Disabled', node: <Demo disabled /> },
  { name: 'Disabled checked', node: <Demo disabled checked /> },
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

const PARTS = ['Caja', 'Check', 'Label'];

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
    setG({ box: rel('[class*="_boxVisual_"]'), check: rel('svg'), label: rel('[class*="_label_"]') });
  }, []);

  return (
    <>
      <div className="demo demoHero anatomyFig">
        <figure className="anatCol">
          <div className="anatStage" style={{ margin: '64px 96px' }} ref={stage}>
            <Demo checked />
            {g && (
              <>
                <AnatMark n={1} left={g.box.x + g.box.w / 2} />
                <AnatMark n={2} side="bottom" left={g.check.x + g.check.w / 2} />
                <AnatMark n={3} left={g.label.x + g.label.w / 2} />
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
      zoom={3}
      build={(w, { rel, box, tag }) => {
        const b = rel(w.querySelector('[class*="_boxVisual_"]'));
        const c = rel(w.querySelector('svg'));
        const l = rel(w.querySelector('[class*="_label_"]'));
        return [
          box(b, 'cotaBtn', { borderRadius: 12, outline: '1px dashed var(--color-danger-default)', outlineOffset: 3 }),
          box(c),
          box(l),
          tag('caja 20', b.x + b.w / 2, b.y - 34, 'center'),
          tag('gap 8', b.x + b.w + (l.x - b.x - b.w) / 2, b.y - 60, 'center'),
          tag('check 13', c.x + c.w / 2, b.y + b.h + 12, 'center'),
          tag('radio 4', b.x + b.w / 2, b.y + b.h + 36, 'center'),
          tag('14 · 400 · 1.4', l.x + l.w, b.y + b.h + 12, 'right'),
        ];
      }}
    >
      <Demo checked />
    </MeasureStage>
  );
}

const TOKENS = [
  ['--color-primary-default', 'Fondo y borde de la caja marcada', 'color'],
  ['--color-surface-default', 'Fondo de la caja sin marcar', 'color'],
  ['--color-border-default', 'Borde de la caja sin marcar', 'color'],
  ['--color-text-default', 'Label', 'color'],
  ['--color-accent-sidebar', 'Anillo de foco', 'color'],
  ['--surface-input-disabled', 'Fondo de la caja deshabilitada', 'color'],
  ['--border-input-disabled', 'Borde de la caja deshabilitada', 'color'],
  ['--color-text-disabled', 'Label deshabilitado', 'color'],
  ['--radius-sm', 'Radio de la caja', 'size'],
  ['--spacing-sm', 'Gap entre caja y label', 'size'],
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
  { type: 'Implementación', label: 'Ver en GitHub', href: 'https://github.com/soyflorenciaceresa/pharo-design-system/blob/main/lib/components/Checkbox/Checkbox.jsx', status: 'Disponible' },
];

const SPEC_SECTIONS = ['Anatomía', 'Estados', 'Medidas', 'Buenas prácticas', 'Tokens'];

// Contraste medido con los colores de los tokens. Texto: 4.5:1 (WCAG 1.4.3); bordes de controles, relleno y foco: 3:1 (1.4.11).
const CONTRAST = [
  { part: 'Texto de la etiqueta', a: '#061E30', b: '#FFFFFF', ratio: 16.99, min: 4.5 },
  { part: 'Caja marcada (relleno) contra el fondo', a: '#4059FD', b: '#FFFFFF', ratio: 5.17, min: 3 },
  { part: 'Check contra el relleno', a: '#FFFFFF', b: '#4059FD', ratio: 5.17, min: 3 },
  { part: 'Caja sin marcar (borde) contra el fondo', a: '#E3E5EA', b: '#FFFFFF', ratio: 1.26, min: 3 },
  { part: 'Anillo de foco contra el fondo de la página', a: '#448EFF', b: '#F7F8FA', ratio: 3.01, min: 3 },
  { part: 'Deshabilitado: texto', a: '#A3A3A3', b: '#FFFFFF', ratio: 2.52, min: 4.5, exempt: true },
];

function A11yTab() {
  return (
    <>
      <div className="tokGroup">
        <h2>Guidelines</h2>
        <p className="typeDesc a11yText">El Checkbox es un <code>&lt;input type="checkbox"&gt;</code> nativo con la caja dibujada encima, así que el navegador y los lectores de pantalla ya conocen su rol y si está marcado o no. En el kit se usa como checkbox de formulario: los cambios se envían con el formulario, sin menús.</p>
      </div>
      <div className="tokGroup">
        <h2>Interacción con teclado</h2>
        <p className="typeDesc a11yText">Cada checkbox es una parada propia en el orden de Tab (Shift+Tab retrocede). Espacio lo marca y lo desmarca.</p>
        <div className="demo demoHero demoHeroTall"><div className="sim-focus-cb"><Checkbox label="Checkbox" checked onChange={() => {}} /></div></div>
      </div>
      <div className="tokGroup">
        <h2>Indicador de foco</h2>
        <p className="typeDesc a11yText">El anillo de 2px (separado 2px de la caja) aparece solo con teclado (<code>:focus-visible</code>) y rodea únicamente la caja, no la etiqueta.</p>
      </div>
      <div className="tokGroup">
        <h2>Etiquetado</h2>
        <ul className="typeList">
          <li>La etiqueta está asociada a la caja (<code>htmlFor</code> e <code>id</code>): el lector de pantalla la anuncia y hacer clic en ella marca el checkbox, lo que agranda el área clicable.</li>
          <li>Una lista de checkboxes relacionados debería ir agrupada y con un título que la nombre (<code>&lt;fieldset&gt;</code> y <code>&lt;legend&gt;</code>). Hoy el kit no lo hace: es un pendiente.</li>
          <li>No agregues interacción extra a la etiqueta, como un tooltip.</li>
        </ul>
      </div>
      <div className="tokGroup">
        <h2>Estado deshabilitado</h2>
        <p className="typeDesc a11yText">Un checkbox deshabilitado sale del orden de Tab y no se puede marcar. La caja y la etiqueta se ven atenuadas.</p>
      </div>
      <div className="tokGroup">
        <h2>Área táctil</h2>
        <p className="typeDesc a11yText">La caja mide 20×20 px y la etiqueta también es clicable, así que el área activa es más grande que la caja. A diferencia del Button, hoy no hay un área mínima de 44×44 en pantallas táctiles: es un pendiente.</p>
      </div>
      <div className="tokGroup">
        <h2>Contraste</h2>
        <p className="typeDesc a11yText">El texto necesita 4.5:1 (WCAG 1.4.3). Los bordes, el relleno y el foco de un control necesitan 3:1 (WCAG 1.4.11). El estado deshabilitado está exento.</p>
        <DocGrid
          columns={[
            { key: 'part', label: 'Parte' },
            { key: 'a', label: 'Color', width: 110, render: (r) => <code className="tokName">{r.a}</code> },
            { key: 'b', label: 'Fondo', width: 110, render: (r) => <code className="tokName">{r.b}</code> },
            { key: 'ratio', label: 'Contraste', width: 280, render: (r) => <span>{r.ratio}:1 {r.ratio >= r.min ? '✓' : r.exempt ? '(exento: deshabilitado)' : `✗ por debajo de ${r.min}:1`}</span> },
          ]}
          rows={CONTRAST}
        />
        <p className="typeDesc a11yText">El borde de la caja sin marcar (#E3E5EA) casi no se distingue del fondo blanco. Es un punto a resolver con diseño, por ejemplo con un borde más oscuro.</p>
      </div>
      <div className="tokGroup">
        <h2>Pendientes</h2>
        <ul className="typeList">
          <li>Estado indeterminado: el componente no lo tiene.</li>
          <li>Estado de error con mensaje: el componente no lo tiene.</li>
        </ul>
      </div>
    </>
  );
}

export default function CheckboxPage() {
  const [tab, setTab] = useState('spec');
  return (
    <section className="tokSection docPage">
      <h1>Checkbox</h1>
      <Tabs items={TABS} value={tab} onChange={setTab} />
      <div style={{ marginTop: 'var(--spacing-lg)' }} data-panel={tab}>
        {tab === 'spec' && (
          <>
            <div className="tokGroup">
              <h2>Descripción</h2>
              <p className="typeDesc">{DESCRIPTION}</p>
              <div className="demo demoHero demoHeroTall"><Interactive /></div>
            </div>
            {SPEC_SECTIONS.map((t) => (
              <div key={t} className="tokGroup">
                <h2>{t}</h2>
                {t === 'Anatomía' && <AnatomyBox />}
                {t === 'Estados' && <NumberedBox items={STATES} />}
                {t === 'Medidas' && <MeasureBox />}
                {t === 'Buenas prácticas' && <CheckboxBestPractices />}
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
