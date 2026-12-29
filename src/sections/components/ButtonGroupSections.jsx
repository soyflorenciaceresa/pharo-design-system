import { useEffect, useRef, useState } from 'react';
import Button from '@kit/components/Button/Button.jsx';
import ButtonGroup from '@kit/components/ButtonGroup/ButtonGroup.jsx';
import DocGrid from '../../lib/DocGrid.jsx';
import TokenValue from './button/TokenValue.jsx';

// Secciones de la página Button group, con el mismo formato que las páginas de Button.
const Note = ({ children }) => <p className="typeDesc a11yText" style={{ marginBottom: 'var(--spacing-md)' }}>{children}</p>;
const column = { flexDirection: 'column', alignItems: 'center' };

function Numbered({ items }) {
  return (
    <>
      <div className="demo demoHero demoHeroTall" style={column}>
        {items.map((it, i) => (
          <div key={it.name} className="heroItem">
            {it.node}
            <span className="numMark">{i + 1}</span>
          </div>
        ))}
      </div>
      <ul className="typeList">
        {items.map((it, i) => (
          <li key={it.name}><span className="numMark numMarkSm">{i + 1}</span><span>{it.name}</span></li>
        ))}
      </ul>
    </>
  );
}

const Dates = ({ size, middle = {}, last = {}, label = 'Ejemplo' }) => (
  <ButtonGroup attached aria-label={label}>
    <Button variant="secondary" size={size} tabIndex={-1}>Anterior</Button>
    <Button variant="secondary" size={size} tabIndex={-1} {...middle}>Hoy</Button>
    <Button variant="secondary" size={size} tabIndex={-1} {...last}>Siguiente</Button>
  </ButtonGroup>
);

const Actions = ({ size }) => (
  <ButtonGroup aria-label="Ejemplo">
    <Button size={size} tabIndex={-1}>Guardar</Button>
    <Button variant="secondary" size={size} tabIndex={-1}>Cancelar</Button>
  </ButtonGroup>
);

export function AnatomyBox() {
  const marks = [[1, 'top', '1%'], [2, 'bottom', '22%'], [3, 'top', '48%']];
  return (
    <>
      <div className="demo demoHero anatomyFig">
        <figure className="anatCol">
          <div className="anatStage">
            <div style={{ outline: '1px dashed var(--color-text-secondary)', outlineOffset: 6 }}><Actions /></div>
            {marks.map(([n, side, left]) => (
              <span key={n} className={`anatMk anatMk-${side}`} style={{ left }}>
                <span className="anatNum">{n}</span>
                <span className="anatLine" />
              </span>
            ))}
          </div>
        </figure>
      </div>
      <ul className="typeList">
        {['Contenedor (role="group")', 'Botón', 'Separación; en los grupos unidos, borde compartido'].map((name, i) => (
          <li key={name}><span className="numMark numMarkSm">{i + 1}</span><span>{name}</span></li>
        ))}
      </ul>
    </>
  );
}

export function StatesBox() {
  return (
    <>
      <Note>El grupo no tiene estados propios: cada botón cambia por separado.</Note>
      <Numbered items={[
        { name: 'Default', node: <Dates /> },
        { name: 'Hover', node: <Dates middle={{ className: 'sim-hover' }} /> },
        { name: 'Pressed', node: <Dates middle={{ className: 'sim-pressed' }} /> },
        { name: 'Focus', node: <Dates middle={{ className: 'sim-focus' }} /> },
        { name: 'Disabled', node: <Dates last={{ disabled: true }} /> },
        { name: 'Loading', node: <Dates middle={{ loading: true }} /> },
      ]} />
    </>
  );
}

export function SizeBox() {
  return (
    <>
      <Note>Todos los botones de un grupo usan el mismo tamaño.</Note>
      <Numbered items={[
        { name: 'Small', node: <><Actions size="sm" /><Dates size="sm" /></> },
        { name: 'Medium', node: <><Actions size="md" /><Dates size="md" /></> },
        { name: 'Large', node: <><Actions size="lg" /><Dates size="lg" /></> },
      ]} />
    </>
  );
}

export function DestructiveBox() {
  return (
    <>
      <Note>El grupo no tiene modificador destructive: se pone en el botón que borra.</Note>
      <Numbered items={[
        {
          name: 'Confirmación: el botón rojo es el primary.',
          node: (
            <ButtonGroup aria-label="Ejemplo">
              <Button destructive tabIndex={-1}>Eliminar</Button>
              <Button variant="secondary" tabIndex={-1}>Cancelar</Button>
            </ButtonGroup>
          ),
        },
        {
          name: 'Junto a otras acciones: eliminar va como tertiary.',
          node: (
            <ButtonGroup aria-label="Ejemplo">
              <Button tabIndex={-1}>Guardar</Button>
              <Button variant="secondary" tabIndex={-1}>Cancelar</Button>
              <Button variant="tertiary" destructive tabIndex={-1}>Eliminar</Button>
            </ButtonGroup>
          ),
        },
      ]} />
    </>
  );
}

// Cotas medidas sobre el componente real.
function GroupMeasure({ attached }) {
  const wrap = useRef(null);
  const [g, setG] = useState(null);
  useEffect(() => {
    const o = wrap.current.getBoundingClientRect();
    setG([...wrap.current.querySelectorAll('button')].map((el) => {
      const r = el.getBoundingClientRect();
      return { x: r.left - o.left, y: r.top - o.top, w: r.width, h: r.height };
    }));
  }, []);
  const tag = (text, x, y, transform = 'translateX(-50%)') => <span className="cota" style={{ left: x, top: y, transform }}>{text}</span>;
  return (
    <div className="sizingPanel">
      <div className="sizingWrap" ref={wrap}>
        {attached ? <Dates /> : <Actions />}
        {g && (
          <>
            {g.map((r, i) => <span key={i} className="cotaBtn" style={{ left: r.x, top: r.y, width: r.w, height: r.h, borderRadius: attached ? 0 : 'var(--radius-button)' }} />)}
            {tag(`h ${Math.round(g[0].h * 10) / 10}`, g[0].x - 16, g[0].y + g[0].h / 2 - 10, 'translateX(-100%)')}
            {attached ? (
              <>
                {tag('r 8', g[0].x, g[0].y - 34)}
                {tag('solapado 1', g[1].x, g[0].y + g[0].h + 14)}
              </>
            ) : tag('gap 8', (g[0].x + g[0].w + g[1].x) / 2, g[0].y + g[0].h + 14)}
          </>
        )}
      </div>
    </div>
  );
}

export function MeasuresBox() {
  return (
    <div className="demo demoHero measureBox">
      <GroupMeasure />
      <GroupMeasure attached />
    </div>
  );
}

const TOKENS = [
  ['--spacing-sm', 'Separación entre botones', 'size'],
  ['--radius-button', 'Esquinas exteriores del grupo unido (Medium y Large)', 'size'],
  ['--radius-3', 'Esquinas exteriores del grupo unido (Small)', 'size'],
  ['--border-action-secondary-default', 'Borde compartido', 'color'],
  ['--border-action-secondary-width', 'Grosor del borde compartido', 'size'],
  ['--color-border-focus', 'Anillo de foco', 'color'],
];

export function TokensGrid() {
  return (
    <>
      <Note>Colores, tipografía y padding son los de cada Button (ver Primary, Secondary y Tertiary).</Note>
      <DocGrid
        columns={[
          { key: 'token', label: 'Token', width: 300, render: (r) => <code className="tokName">{r.token}</code> },
          { key: 'value', label: 'Valor', width: 200, render: (r) => <TokenValue token={r.token} kind={r.kind} /> },
          { key: 'use', label: 'Uso' },
        ]}
        rows={TOKENS.map(([token, use, kind]) => ({ token, use, kind }))}
      />
    </>
  );
}

const Section = ({ title, children }) => (
  <div className="tokGroup">
    <h2>{title}</h2>
    {children}
  </div>
);

export function A11yTab() {
  return (
    <>
      <Section title="Guidelines">
        <p className="typeDesc a11yText">El contenedor es un <code>&lt;div role="group"&gt;</code> y cada botón es un <code>&lt;button&gt;</code> nativo. El grupo no agrega comportamiento: solo le dice al lector de pantalla que esas acciones van juntas.</p>
      </Section>
      <Section title="Interacción con teclado">
        <p className="typeDesc a11yText">Tab avanza botón por botón y Shift+Tab retrocede, en el orden visual. Espacio y Enter activan el botón con foco. No se navega con flechas.</p>
        <div className="demo demoHero demoHeroTall"><Dates middle={{ className: 'sim-focus' }} /></div>
      </Section>
      <Section title="Indicador de foco">
        <p className="typeDesc a11yText">Es el anillo de cada Button. En los grupos unidos, el botón con foco queda por encima de sus vecinos para que el anillo no se corte.</p>
      </Section>
      <Section title="Etiquetado">
        <ul className="typeList">
          <li>Poné un <code>aria-label</code> en el grupo que diga qué reúne, como "Navegar fechas".</li>
          <li>Cada botón se nombra por su texto. Los de solo ícono necesitan su propio <code>aria-label</code>.</li>
        </ul>
      </Section>
      <Section title="Estado deshabilitado">
        <p className="typeDesc a11yText">Un botón deshabilitado sale del orden de Tab; los demás del grupo siguen disponibles.</p>
      </Section>
      <Section title="Área táctil">
        <p className="typeDesc a11yText">En pantallas táctiles el área activa de cada botón es de al menos 44×44 px. Entre botones contiguos puede solaparse unos píxeles.</p>
      </Section>
      <Section title="Contraste">
        <p className="typeDesc a11yText">El del texto de cada Button: 5.17:1 en primary y secondary en reposo. El detalle por estado está en la pestaña Accessibility de cada tipo.</p>
      </Section>
      <Section title="Otros">
        <ul className="typeList">
          <li>En modo de alto contraste (<code>forced-colors</code>) cada botón dibuja su borde.</li>
          <li>Las transiciones se desactivan con <code>prefers-reduced-motion</code>.</li>
        </ul>
      </Section>
    </>
  );
}
