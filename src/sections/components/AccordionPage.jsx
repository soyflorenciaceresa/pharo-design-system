import { useEffect, useRef, useState } from 'react';
import Accordion from '@kit/components/Accordion/Accordion.jsx';
import Pending from '../../lib/Pending.jsx';
import Checkbox from '@kit/components/Checkbox/Checkbox.jsx';
import Verdict from '../../lib/Verdict.jsx';
import Tabs from '@kit/components/Tabs/Tabs.jsx';
import DocGrid from '../../lib/DocGrid.jsx';
import ResourcesGrid from './button/ResourcesGrid.jsx';
import TokenValue from './button/TokenValue.jsx';

const TABS = [
  { id: 'spec', label: 'Spec' },
  { id: 'develop', label: 'Develop' },
  { id: 'accessibility', label: 'Accessibility' },
];

const DESCRIPTION =
  'Bloque colapsable que muestra u oculta contenido secundario dentro de la misma página. Se abre y se cierra al hacer clic en su encabezado.';

const Demo = ({ children, ...props }) => (
  <Accordion title="Accordion" {...props}>
    <span>Contenido</span>
    {children}
  </Accordion>
);

// Variantes: las dos de Figma (Expanded = False / True).
const VARIANTS = [
  { name: 'Collapsed', node: <Demo defaultExpanded={false} /> },
  { name: 'Expanded', node: <Demo defaultExpanded /> },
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

// Estados: en reposo y con foco de teclado (el foco se simula con una clase de la documentación).
const STATES = [
  { name: 'Default', node: <Demo defaultExpanded={false} /> },
  { name: 'Focus', node: <div className="sim-focus-acc"><Demo defaultExpanded={false} /></div> },
];

// Marcador numerado con línea guía: arriba, abajo o a la derecha de la pieza.
function AnatMark({ n, side, left, top }) {
  return (
    <span className={`anatMk anatMk-${side}`} style={{ left, top }}>
      <span className="anatNum">{n}</span>
      <span className="anatLine" />
    </span>
  );
}

const PARTS = ['Contenedor', 'Título', 'Chevron', 'Divisor', 'Contenido'];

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
    setG({ title: rel('[class*="_title_"]'), chevron: rel('[class*="_chevron_"]'), divider: rel('[class*="_divider_"]'), content: rel('[class*="_content_"]') });
  }, []);

  return (
    <>
      <div className="demo demoHero anatomyFig">
        <figure className="anatCol">
          <div className="anatStage accStage" ref={stage}>
            <Demo defaultExpanded />
            {g && (
              <>
                <AnatMark n={1} side="top" left={8} />
                <AnatMark n={2} side="top" left={g.title.x + 24} />
                <AnatMark n={3} side="top" left={g.chevron.x + g.chevron.w / 2} />
                <AnatMark n={4} side="right" top={g.divider.y} />
                <AnatMark n={5} side="right" top={g.content.y + g.content.h / 2} />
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

// Figura de cotas con el Accordion real: padding del encabezado y del contenido, gap y chevron.
function MeasureBox() {
  const wrap = useRef(null);
  const [g, setG] = useState(null);

  useEffect(() => {
    const w = wrap.current;
    const o = w.getBoundingClientRect();
    const rel = (sel) => {
      const r = w.querySelector(sel).getBoundingClientRect();
      return { x: r.left - o.left, y: r.top - o.top, w: r.width, h: r.height };
    };
    setG({
      header: rel('[class*="_header_"]'),
      title: rel('[class*="_title_"]'),
      chevron: rel('[class*="_chevron_"]'),
      content: rel('[class*="_content_"]'),
      text: rel('[class*="_content_"] > span'),
    });
  }, []);

  const box = (r, cls, extra) => <span className={cls} style={{ left: r.x, top: r.y, width: r.w, height: r.h, ...extra }} />;
  const tag = (text, x, y, align = 'left') => (
    <span className="cota" style={{ left: x, top: y, transform: align === 'center' ? 'translateX(-50%)' : align === 'right' ? 'translateX(-100%)' : undefined }}>{text}</span>
  );

  return (
    <div className="demo demoHero measureBox">
      <div className="sizingPanel accPanel">
        <div className="sizingWrap accWrap" ref={wrap}>
          <Demo defaultExpanded />
          {g && (
            <>
              {box(g.header, 'cotaBtn', { borderRadius: 0 })}
              {box(g.content, 'cotaBtn', { borderRadius: 0 })}
              {box(g.title, 'cotaBox')}
              {box(g.chevron, 'cotaBox')}
              {box(g.text, 'cotaBox')}
              {tag('p 24', g.header.x, g.header.y - 28)}
              {tag('gap 8', g.title.x + g.title.w + (g.chevron.x - g.title.x - g.title.w) / 2, g.header.y - 28, 'center')}
              {tag('chevron 16', g.header.x + g.header.w + 16, g.chevron.y + g.chevron.h / 2 - 10)}
              {tag('p 24', g.content.x, g.content.y + g.content.h + 8)}
              {tag('radio 16', g.content.x + g.content.w, g.content.y + g.content.h + 8, 'right')}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// Buenas prácticas: título del encabezado corto vs. largo (mismo contenedor azul y componente real).
function BestPractices() {
  const stack = (titles) => (
    <div className="bpStack">
      {titles.map((t) => <Accordion key={t} title={t} defaultExpanded={false}><span>Contenido</span></Accordion>)}
    </div>
  );
  return (
    <>
      <h3 className="bpTitle">Título del encabezado</h3>
      <div className="bpPair">
        <div>
          <div className="demo demoHero bpStage">{stack(['Envíos y devoluciones', 'Descripción', 'Especificaciones'])}</div>
          <Verdict ok>Mantené el título corto y conciso. Agregá calificativos solo si hacen falta para aclarar el contenido esperado.</Verdict>
        </div>
        <div>
          <div className="demo demoHero bpStage">{stack(['Descripción del producto que incluye las dimensiones del contenedor de envío', 'Políticas de envío nacionales e internacionales con el desglose de costos del servicio', 'Especificaciones técnicas del fabricante y hojas de datos de seguridad de materiales'])}</div>
          <Verdict>No uses títulos largos o extensos. Un título muy largo perjudica la jerarquía general.</Verdict>
        </div>
      </div>
      <h3 className="bpTitle bpTitleNext">Subsecciones</h3>
      <div className="bpPair">
        <div>
          <div className="demo demoHero bpStage">
            <div className="bpStack">
              <Accordion title="Categoría" defaultExpanded={false}><span>Contenido</span></Accordion>
              <Accordion title="Tamaño" defaultExpanded>
                {['Extra chico', 'Chico', 'Mediano', 'Grande'].map((l, i) => <Checkbox key={l} label={l} checked={i > 1} onChange={() => {}} />)}
              </Accordion>
            </div>
          </div>
          <Verdict ok>Usá subsecciones claras dentro de cada fila del Accordion.</Verdict>
        </div>
        <div>
          <div className="demo demoHero bpStage">
            <div className="bpStack">
              <Accordion title="Categoría" defaultExpanded={false}><span>Contenido</span></Accordion>
              <Accordion title="Especificaciones" defaultExpanded>
                <Accordion title="Tamaño" defaultExpanded>
                  <Accordion title="Chico" defaultExpanded={false}><span>Contenido</span></Accordion>
                  <Accordion title="Mediano" defaultExpanded={false}><span>Contenido</span></Accordion>
                </Accordion>
              </Accordion>
            </div>
          </div>
          <Verdict>No anides Accordions ni uses capas complejas.</Verdict>
        </div>
      </div>
    </>
  );
}

// Tokens del Accordion: [token, uso, tipo de valor].
const TOKENS = [
  ['--surface-card', 'Fondo del contenedor', 'color'],
  ['--color-border-default', 'Borde del contenedor y divisor', 'color'],
  ['--color-text-default', 'Título y chevron', 'color'],
  ['--color-border-focus', 'Anillo de foco del encabezado', 'color'],
  ['--radius-card', 'Radio del contenedor', 'size'],
  ['--spacing-lg', 'Padding del encabezado y del contenido', 'size'],
  ['--spacing-sm', 'Gap entre el título y el chevron', 'size'],
  ['--spacing-md', 'Gap entre elementos del contenido', 'size'],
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
  { type: 'Figma', label: 'Abrir en Figma', href: 'https://www.figma.com/design/bFoFYecHLZcuMroxIg8ZJI/Pharo-Design-System?node-id=851-29', status: 'Disponible' },
  { type: 'Implementación', label: 'Ver en GitHub', href: 'https://github.com/soyflorenciaceresa/pharo-design-system/blob/main/lib/components/Accordion/Accordion.jsx', status: 'Disponible' },
];

// Las secciones sin información (tamaños, buenas prácticas) quedan solo con el título.
const SPEC_SECTIONS = ['Anatomía', 'Behavior', 'Estados', 'Screen sizes', 'Medidas', 'Buenas prácticas', 'Tokens'];

// Accesibilidad: guía de teclado y lectura (basada en la referencia de eBay, adaptada al Accordion del kit).
function A11yTab() {
  return (
    <>
      <div className="tokGroup">
        <h2>Guidelines</h2>
        <p className="typeDesc a11yText">Consideraciones clave de accesibilidad del Accordion: interacción con teclado, orden de lectura y estructura. El encabezado de cada fila es un <code>&lt;button&gt;</code> con <code>aria-expanded</code> que indica si la fila está abierta o cerrada.</p>
      </div>
      <div className="tokGroup">
        <h2>Interacción con teclado</h2>
        <p className="typeDesc a11yText">El título de cada fila está en el orden natural de tabulación, sin <code>tabindex</code> propio. Enter y Espacio abren y cierran la fila. El foco se ve con un anillo de <code>--color-border-focus</code>.</p>
        <h3 className="bpTitle">Secuencia con las filas cerradas</h3>
        <p className="typeDesc a11yText">Tab recorre título 1, título 2, título 3, y así. El contenido cerrado no recibe foco.</p>
        <div className="demo demoHero bpStage">
          <div className="bpStack">
            <Accordion title="Título 1" defaultExpanded={false}><Checkbox label="Opción" checked={false} onChange={() => {}} /></Accordion>
            <div className="sim-focus-acc"><Accordion title="Título 2" defaultExpanded={false}><Checkbox label="Opción" checked={false} onChange={() => {}} /></Accordion></div>
            <Accordion title="Título 3" defaultExpanded={false}><Checkbox label="Opción" checked={false} onChange={() => {}} /></Accordion>
          </div>
        </div>
        <h3 className="bpTitle bpTitleNext">Secuencia con una fila abierta</h3>
        <p className="typeDesc a11yText">Tab va al título 1, luego a los elementos interactivos que aparecen dentro de esa fila y después al título 2. El contenido revelado forma parte de la secuencia.</p>
        <div className="demo demoHero bpStage">
          <div className="bpStack">
            <Accordion title="Título 1" defaultExpanded>
              <Checkbox label="Opción A" checked={false} onChange={() => {}} />
              <Checkbox label="Opción B" checked onChange={() => {}} />
            </Accordion>
            <Accordion title="Título 2" defaultExpanded={false}><span>Contenido</span></Accordion>
          </div>
        </div>
      </div>
      <div className="tokGroup">
        <h2>Orden de lectura</h2>
        <ul className="typeList">
          <li>Con un lector de pantalla, el cursor virtual tiene que poder pasar de un encabezado al siguiente.</li>
          <li>Al activar el título con el cursor virtual, la fila se abre como con un clic.</li>
          <li>El lector anuncia el estado de cada fila (expandido o contraído) gracias a <code>aria-expanded</code>.</li>
          <li>El contenido de una fila cerrada no se lee ni recibe foco. Pueden estar abiertas varias filas a la vez.</li>
        </ul>
      </div>
    </>
  );
}

export default function AccordionPage() {
  const [tab, setTab] = useState('spec');
  return (
    <section className="tokSection docPage">
      <h1>Accordion</h1>
      <Tabs items={TABS} value={tab} onChange={setTab} />
      <div style={{ marginTop: 'var(--spacing-lg)' }} data-panel={tab}>
        {tab === 'spec' && (
          <>
            <div className="tokGroup">
              <h2>Descripción</h2>
              <p className="typeDesc">{DESCRIPTION}</p>
              <div className="demo demoHero demoHeroTall">
                <div className="accSingle"><Demo defaultExpanded /></div>
              </div>
            </div>
            {SPEC_SECTIONS.map((t) => (
              <div key={t} className="tokGroup">
                <h2>{t}</h2>
                {t === 'Anatomía' && <AnatomyBox />}
                {t === 'Behavior' && <NumberedBox items={VARIANTS} />}
                {t === 'Estados' && <NumberedBox items={STATES} />}
                {t === 'Screen sizes' && <Pending />}
                {t === 'Medidas' && <MeasureBox />}
                {t === 'Buenas prácticas' && <BestPractices />}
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
