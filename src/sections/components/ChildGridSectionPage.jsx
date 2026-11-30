import { useEffect, useRef, useState } from 'react';
import Tabs from '@kit/components/Tabs/Tabs.jsx';
import ChildGridSection from '@kit/components/ChildGridSection/ChildGridSection.jsx';
import Badge from '@kit/components/Badge/Badge.jsx';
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
  'Bloque de un formulario de maestro que muestra una colección de registros hijos, por ejemplo los contactos o las direcciones de un cliente. Es una card con título y un botón para agregar, y debajo la grilla de filas. Las filas no se editan en la tabla: la pantalla abre un diálogo para agregar o editar.';

const noop = () => {};
const COLUMNS = [
  { key: 'nombre', label: 'Contacto' },
  { key: 'telefono', label: 'Teléfono', width: 160 },
  { key: 'estado', label: 'Estado', render: (r) => <Badge type={r.estado.type}>{r.estado.label}</Badge> },
];
const ROWS = [
  { id: 1, nombre: 'Marta Gómez', telefono: '11 5555-0101', estado: { label: 'Activo', type: 'success' } },
  { id: 2, nombre: 'Luis Pérez', telefono: '11 5555-0102', estado: { label: 'Activo', type: 'success' } },
  { id: 3, nombre: 'Ana Torres', telefono: '11 5555-0103', estado: { label: 'Inactivo', type: 'neutral' } },
];
const ACTIONS = [
  { key: 'view', icon: 'bi-eye', label: 'Visualizar', onClick: noop },
  { key: 'edit', icon: 'icon-edit', label: 'Editar', onClick: noop },
];

const Section = (props) => (
  <div className="cgsStage">
    <ChildGridSection title="Contactos" columns={COLUMNS} rows={ROWS} actions={ACTIONS} onAdd={noop} {...props} />
  </div>
);

const STATES = [
  { name: 'Con filas', node: <Section /> },
  { name: 'Sin filas', node: <Section rows={[]} /> },
  { name: 'Solo lectura (sin botón Agregar ni acciones)', node: <Section onAdd={undefined} actions={undefined} /> },
];

function NumberedBox({ items }) {
  return (
    <>
      <div className="demo demoHero demoHeroTall accItems cgsItems">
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

const PARTS = ['Título', 'Acciones adicionales (opcional)', 'Botón "Agregar" (opcional)', 'Divisor', 'Grilla (Data grid sin buscador)'];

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
    const buttons = st.querySelectorAll('[class*="_header_"] button');
    setG({
      box: rel(st.querySelector('[class*="_container_"]')),
      title: rel(st.querySelector('[class*="_title_"]')),
      extra: rel(buttons[0]),
      add: rel(buttons[buttons.length - 1]),
      divider: rel(st.querySelector('[class*="_divider_"]')),
      content: rel(st.querySelector('[class*="_content_"]')),
    });
  }, []);
  return (
    <>
      <div className="demo demoHero anatomyFig">
        <figure className="anatCol">
          <div className="anatStage cgsAnat" ref={stage}>
            <Section extraActions={[{ label: 'Actualizar', onClick: noop }]} />
            {g && (
              <>
                <AnatMark n={1} side="top" left={g.title.x + 40} top={g.box.y - 36} line={g.title.y - g.box.y + 36 - 26} />
                <AnatMark n={2} side="top" left={g.extra.x + g.extra.w / 2} top={g.box.y - 36} line={g.extra.y - g.box.y + 36 - 26} />
                <AnatMark n={3} side="top" left={g.add.x + g.add.w / 2} top={g.box.y - 36} line={g.add.y - g.box.y + 36 - 26} />
                <AnatMark n={4} side="right" top={g.divider.y} left={g.box.x + g.box.w + 6} line={20} />
                <AnatMark n={5} side="right" top={g.content.y + g.content.h / 2} left={g.box.x + g.box.w + 6} line={20} />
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

const BEHAVIOR = [
  {
    title: 'Agregar y editar filas',
    text: 'El botón "Agregar" (`onAdd`) y las acciones de cada fila (`actions`, por defecto Visualizar y Editar) no cambian la tabla: avisan a la pantalla, que abre un diálogo con el formulario de la fila. Las filas se guardan en la pantalla y llegan por `rows`. Sin `onAdd`, el botón no se muestra.',
    demo: <Section />,
  },
  {
    title: 'Acciones adicionales',
    text: '`extraActions` suma botones secundarios a la izquierda de "Agregar", por ejemplo "Actualizar" para volver a consultar un dato. Cada uno es `{ label, onClick, iconStart? }`.',
    demo: <Section extraActions={[{ label: 'Actualizar', iconStart: 'icon-refresh', onClick: noop }]} />,
  },
  {
    title: 'Sin filas',
    text: 'Una colección sin registros muestra la tabla vacía con el mensaje `emptyMessage` ("No se encontraron resultados." por defecto). Conviene reemplazarlo por uno que invite a agregar, por ejemplo "Todavía no hay contactos."',
    demo: <Section rows={[]} emptyMessage="Todavía no hay contactos." />,
  },
  {
    title: 'Solo lectura',
    text: 'En el modo de visualización de un formulario no se pasan `onAdd` ni acciones de edición: la sección queda como una tabla de consulta, sin botón Agregar.',
    demo: <Section onAdd={undefined} actions={[ACTIONS[0]]} />,
  },
];

const TOKENS = [
  ['--surface-card', 'Fondo de la card', 'color'],
  ['--color-border-default', 'Borde de la card y línea divisoria', 'color'],
  ['--radius-card', 'Esquinas de la card', 'size'],
  ['--color-text-default', 'Título', 'color'],
  ['--spacing-lg', 'Padding de la card y espacio bajo el encabezado', 'size'],
  ['--spacing-sm', 'Espacio entre el título y los botones', 'size'],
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
  ['title', 'string', 'Título de la sección; también es el nombre accesible de la tabla.'],
  ['columns', 'Array de { key, label, width?, align?, render? }', 'Columnas de la grilla; las mismas que las de Data grid.'],
  ['rows', 'Array de objetos con `id`', 'Filas hijas. La pantalla las guarda y las pasa.'],
  ['actions', 'Array de { key, icon, label, onClick(row) }', 'Botones de ícono por fila; agrega la columna "Acciones".'],
  ['onAdd / addLabel', '() => void / string', 'Botón secundario para agregar ("Agregar" por defecto). Sin `onAdd` no se muestra.'],
  ['extraActions', 'Array de { label, onClick, iconStart? }', 'Botones secundarios a la izquierda de "Agregar".'],
  ['searchable', 'boolean', 'Buscador de la grilla (apagado por defecto).'],
  ['emptyMessage', 'string', 'Mensaje cuando no hay filas.'],
];

const RESOURCES = [
  { type: 'Figma', label: 'Abrir en Figma', href: 'https://www.figma.com/design/bFoFYecHLZcuMroxIg8ZJI/Pharo-Design-System?node-id=733-198', status: 'Disponible' },
  { type: 'Implementación', label: 'Ver en GitHub', href: 'https://github.com/soyflorenciaceresa/pharo-design-system/blob/main/lib/components/ChildGridSection/ChildGridSection.jsx', status: 'Disponible' },
];

// Las secciones sin información (buenas prácticas) quedan solo con el título.
const SPEC_SECTIONS = ['Anatomía', 'Estados', 'Comportamiento', 'Buenas prácticas', 'Tokens', 'Componentes relacionados'];
// Secciones que todavía no están documentadas: muestran un aviso en lugar de quedar con el título solo.
const PENDING = ['Buenas prácticas'];

const RELATED = [
  ['Data grid', 'components/data-grid', 'la tabla de filas hijas, sin buscador y sin borde propio.'],
  ['Button', 'components/button/overview', 'el botón "Agregar" y las acciones adicionales (secundarios).'],
  ['Form', 'components/form', 'comparte su apariencia (card con título y divisor).'],
  ['Dialog', 'components/dialog', 'donde la pantalla agrega o edita una fila.'],
];

function A11yTab() {
  return (
    <>
      <div className="tokGroup">
        <h2>Guidelines</h2>
        <p className="typeDesc a11yText">La sección hereda la accesibilidad del Data grid: la tabla expone sus filas y celdas, y los botones de acción tienen nombre accesible. La tabla se nombra con el título de la sección ("Contactos"), así que el lector de pantalla anuncia a qué colección pertenece.</p>
        <Section />
      </div>
      <div className="tokGroup">
        <h2>Interacción con teclado</h2>
        <DocGrid
          columns={[
            { key: 'a', label: 'Tecla', width: 220 },
            { key: 'b', label: 'Acción' },
          ]}
          rows={[
            { a: 'Tab', b: 'Recorre los botones del encabezado (acciones adicionales y Agregar) y luego los botones de acción de cada fila' },
            { a: 'Enter / Espacio', b: 'Ejecuta el botón o la acción con foco' },
          ]}
        />
      </div>
      <div className="tokGroup">
        <h2>Pendientes</h2>
        <ul className="typeList">
          <li>El título es un texto simple, no un encabezado: el lector no permite saltar entre secciones. Conviene marcarlo como encabezado del nivel que corresponda.</li>
          <li>El botón "Agregar" dice solo "Agregar": con varias secciones en la misma pantalla, el lector no sabe a cuál se refiere. Conviene que su nombre accesible incluya el título ("Agregar contacto").</li>
          <li>Al cerrar el diálogo de agregar o editar, devolver el foco al botón que lo abrió.</li>
        </ul>
      </div>
    </>
  );
}

export default function ChildGridSectionPage() {
  const [tab, setTab] = useState('spec');
  return (
    <section className="tokSection docPage">
      <h1>Child grid section</h1>
      <Tabs items={TABS} value={tab} onChange={setTab} />
      <div style={{ marginTop: 'var(--spacing-lg)' }} data-panel={tab}>
        {tab === 'spec' && (
          <>
            <div className="tokGroup">
              <h2>Descripción</h2>
              <p className="typeDesc a11yText">{DESCRIPTION}</p>
              <div className="demo demoHero demoHeroTall"><Section extraActions={[{ label: 'Actualizar', onClick: noop }]} /></div>
            </div>
            {SPEC_SECTIONS.map((t) => (
              <div key={t} className="tokGroup">
                <h2>{t}</h2>
                {PENDING.includes(t) && <Pending />}
                {t === 'Anatomía' && <AnatomyBox />}
                {t === 'Estados' && <NumberedBox items={STATES} />}
                {t === 'Comportamiento' && (
                  <>
                    {BEHAVIOR.map((b) => (
                      <div key={b.title}>
                        <h3 className="bpTitle bpTitleNext">{b.title}</h3>
                        <p className="typeDesc a11yText">{b.text}</p>
                        <div className="demo demoHero demoHeroTall">{b.demo}</div>
                      </div>
                    ))}
                  </>
                )}
                {t === 'Tokens' && <TokensGrid />}
                {t === 'Componentes relacionados' && (
                  <ul className="typeList">
                    {RELATED.map(([name, to, use]) => (
                      <li key={name}><a className="statusLink" href={`#/${to}`}>{name}</a> — {use}</li>
                    ))}
                  </ul>
                )}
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
                  { key: 'a', label: 'Prop', width: 240, render: (r) => <code className="tokName">{r.a}</code> },
                  { key: 'b', label: 'Tipo', width: 320 },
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
