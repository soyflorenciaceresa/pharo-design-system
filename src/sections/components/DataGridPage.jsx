import { useEffect, useRef, useState } from 'react';
import Tabs from '@kit/components/Tabs/Tabs.jsx';
import DataGrid from '@kit/components/DataGrid/DataGrid.jsx';
import Badge from '@kit/components/Badge/Badge.jsx';
import DocGrid from '../../lib/DocGrid.jsx';
import AnatMark from '../../lib/AnatMark.jsx';
import Pair from '../../lib/BestPracticePair.jsx';
import ResourcesGrid from './button/ResourcesGrid.jsx';
import TokenValue from './button/TokenValue.jsx';

const TABS = [
  { id: 'spec', label: 'Spec' },
  { id: 'develop', label: 'Develop' },
  { id: 'accessibility', label: 'Accessibility' },
];

const DESCRIPTION =
  'Tabla para listar y buscar registros: encabezado de columnas, filas y, según lo que necesite la pantalla, buscador, orden por columna, selección de filas con acciones en lote, acciones por fila y paginación. Es la base de la pantalla principal de cada maestro.';

const ROWS = [
  { id: 1, codigo: 'BQ-001', denominacion: 'Estrella del Sur', eslora: 189.5, estado: { label: 'Activo', type: 'success' } },
  { id: 2, codigo: 'BQ-002', denominacion: 'Puerto Norte I', eslora: 142, estado: { label: 'Activo', type: 'success' } },
  { id: 3, codigo: 'BQ-003', denominacion: 'Andina Cargo', eslora: 210.25, estado: { label: 'Inactivo', type: 'neutral' } },
  { id: 4, codigo: 'BQ-004', denominacion: 'Río de la Plata', eslora: 98, estado: { label: 'Activo', type: 'success' } },
  { id: 5, codigo: 'BQ-005', denominacion: 'Cruz del Atlántico', eslora: 175.8, estado: { label: 'Inactivo', type: 'neutral' } },
];
const COLUMNS = [
  { key: 'codigo', label: 'Código', width: 120 },
  { key: 'denominacion', label: 'Denominación' },
  { key: 'estado', label: 'Estado', render: (r) => <Badge type={r.estado.type}>{r.estado.label}</Badge> },
];
const ACTIONS = [
  { key: 'view', icon: 'bi-eye', label: 'Visualizar', onClick: () => {} },
  { key: 'edit', icon: 'icon-edit', label: 'Editar', onClick: () => {} },
];

const Grid = ({ rows = ROWS.slice(0, 3), columns = COLUMNS, ...props }) => (
  <div className="dgStage">
    <DataGrid columns={columns} rows={rows} actions={ACTIONS} ariaLabel="Buques" {...props} />
  </div>
);

// Versión completa (la misma de la anatomía): buscador, selección con acciones en lote, acciones por fila y paginación.
const FULL = {
  selectable: true,
  rows: ROWS,
  pageSize: 3,
  bulkActions: [{ key: 'inactivar', label: 'Inactivar', icon: 'bi-trash', onClick: () => {} }],
};
const Interactive = () => <Grid {...FULL} />;

// Estados de una fila: se muestra solo una fila (sin encabezado) para cada estado.
const OneRow = (props) => (
  <div className="dgOneRow">
    <Grid rows={ROWS.slice(0, 1)} searchable={false} {...props} />
  </div>
);

// El estado "seleccionada" vive dentro del componente: se marca la fila al montar la figura.
function SelectedRow() {
  const ref = useRef(null);
  useEffect(() => {
    ref.current?.querySelector('input[aria-label^="Seleccionar "]:not([aria-label="Seleccionar todo"])')?.click();
  }, []);
  return <div ref={ref}><OneRow selectable /></div>;
}

// Selección con acciones en lote (para la sección de comportamiento).
function SelectedDemo() {
  const ref = useRef(null);
  useEffect(() => {
    ref.current?.querySelector('input[aria-label^="Seleccionar "]:not([aria-label="Seleccionar todo"])')?.click();
  }, []);
  return (
    <div ref={ref}>
      <Grid selectable bulkActions={[{ key: 'inactivar', label: 'Inactivar', icon: 'bi-trash', onClick: () => {} }]} />
    </div>
  );
}

const STATES = [
  { name: 'Fila', node: <OneRow /> },
  { name: 'Fila en hover', node: <div className="simHoverRow"><OneRow /></div> },
  { name: 'Fila seleccionada', node: <SelectedRow /> },
  { name: 'Fila cargando', node: <OneRow loading loadingRows={1} /> },
];

function NumberedBox({ items }) {
  return (
    <>
      <div className="demo demoHero demoHeroTall accItems dgItems">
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

const PARTS = ['Barra superior (buscador, filtros o acciones en lote; opcional)', 'Encabezado de columnas', 'Checkbox de selección (opcional)', 'Fila', 'Celda', 'Acciones de la fila (opcional)', 'Paginación (opcional)'];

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
    const rows = st.querySelectorAll('[class*="_row_"]');
    const last = rows[rows.length - 1];
    const cells = last.querySelectorAll('[class*="_cell_"]');
    setG({
      grid: rel(st.querySelector('[class*="_grid_"]')),
      search: rel(st.querySelector('[class*="_search_"]')),
      header: rel(st.querySelector('[class*="_headerRow_"]')),
      row: rel(rows[0]),
      check: rel(cells[0]),
      cell: rel(cells[2]),
      actions: rel(last.querySelector('[class*="_actionsCell_"]')),
      footer: rel(st.querySelector('[class*="_footer_"]')),
    });
  }, []);
  return (
    <>
      <div className="demo demoHero anatomyFig">
        <figure className="anatCol">
          <div className="anatStage dgAnat" ref={stage}>
            <Grid {...FULL} />
            {g && (
              <>
                <AnatMark n={1} side="top" left={g.search.x + g.search.w / 2} top={g.grid.y - 36} line={20} />
                <AnatMark n={2} side="right" top={g.header.y + g.header.h / 2} left={g.grid.x + g.grid.w + 6} line={20} />
                <AnatMark n={3} side="bottom" left={g.check.x + g.check.w - 4} top={g.check.y + g.check.h} line={g.footer.h + 20} />
                <AnatMark n={4} side="right" top={g.row.y + g.row.h / 2} left={g.grid.x + g.grid.w + 6} line={20} />
                <AnatMark n={5} side="bottom" left={g.cell.x + g.cell.w / 2} top={g.cell.y + g.cell.h} line={g.footer.h + 20} />
                <AnatMark n={6} side="bottom" left={g.actions.x + 12} top={g.actions.y + g.actions.h} line={g.footer.h + 20} />
                <AnatMark n={7} side="right" top={g.footer.y + g.footer.h / 2} left={g.grid.x + g.grid.w + 6} line={20} />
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

// Tipos de celda: cada uno en su recuadro, con una fila de ejemplo (sin encabezado).
const CELL_TYPES = [
  {
    name: 'Texto',
    text: 'Dato simple en una línea; si no entra, se corta con puntos suspensivos.',
    props: { columns: [{ key: 'denominacion', label: 'Denominación' }], actions: undefined },
  },
  {
    name: 'Numérica',
    text: 'Alineada a la derecha (prop `align: "right"` de la columna), con la misma cantidad de decimales en toda la columna y con su unidad o moneda.',
    props: { columns: [{ key: 'eslora', label: 'Eslora', align: 'right', render: (r) => <span style={{ fontVariantNumeric: 'tabular-nums' }}>{r.eslora.toLocaleString('es-AR', { minimumFractionDigits: 2 })} m</span> }], actions: undefined },
  },
  {
    name: 'Estado',
    text: 'Un Badge con punto y texto (la columna usa `render`). El estado nunca depende solo del color.',
    props: { columns: [{ key: 'estado', label: 'Estado', render: (r) => <Badge type={r.estado.type}>{r.estado.label}</Badge> }], actions: undefined },
  },
  {
    name: 'Acciones',
    text: 'Botones de ícono al final de la fila, cada uno con su nombre accesible; la columna "Acciones" se agrega sola con la prop `actions`.',
    props: { columns: [] },
  },
];

function SortDemo() {
  return <Grid searchable={false} rows={ROWS} columns={[{ key: 'codigo', label: 'Código', width: 120, sortable: true }, { key: 'denominacion', label: 'Denominación', sortable: true }, { key: 'eslora', label: 'Eslora (m)', align: 'right', width: 140, sortable: true }]} defaultSort={{ key: 'eslora', direction: 'asc' }} actions={undefined} />;
}

const BEHAVIOR = [
  {
    title: 'Orden',
    text: 'Una columna con `sortable` se puede ordenar tocando su encabezado: sin orden, ascendente, descendente y de nuevo sin orden. El ícono solo aparece en las columnas ordenables. Los números se ordenan como números y el texto sin distinguir mayúsculas ni tildes; las celdas vacías van siempre al final. Al ordenar se vuelve a la primera página.',
    demo: <SortDemo />,
  },
  {
    title: 'Selección y acciones en lote',
    text: 'Con `selectable` aparece la columna de checkbox. Al marcar al menos una fila, la barra superior se reemplaza por una barra con el color de fondo del Alert info y la cantidad seleccionada a la izquierda (el cuadro con guion deselecciona todo) y, a la derecha, las acciones en lote (`bulkActions`, botones secundarios que reciben los ids seleccionados) y "Cancelar", un botón terciario. El checkbox del encabezado marca las filas visibles de la página y queda indeterminado si solo algunas están marcadas; la selección de filas que no se ven se conserva.',
    demo: <SelectedDemo />,
  },
  {
    title: 'Sin resultados',
    text: 'Si no hay filas, o la búsqueda no encuentra ninguna, la tabla conserva su encabezado y muestra debajo el mensaje `emptyMessage` ("No se encontraron resultados." por default).',
    demo: <Grid rows={[]} />,
  },
  {
    title: 'Paginación',
    text: 'Con `pageSize` la tabla muestra esa cantidad de filas y, abajo, el rango visible y los controles de página. Conviene usarla desde unas 60 filas; con menos, mostrar todo. No hay scroll infinito. Buscar u ordenar vuelve a la primera página.',
    demo: <Grid searchable={false} rows={ROWS} pageSize={3} />,
  },
  {
    title: 'Carga',
    text: 'Con `loading` las filas se reemplazan por barras que respetan la estructura de la tabla, para que el contenido no salte al llegar los datos. La tabla se marca como ocupada para los lectores de pantalla.',
    demo: <Grid searchable={false} loading loadingRows={3} />,
  },
  {
    title: 'Desplazamiento',
    text: 'La tabla mide 640 px como mínimo: con menos ancho se desplaza en horizontal. Con `maxHeight` se limita el alto, las filas se desplazan en vertical y el encabezado queda fijo arriba.',
    demo: <Grid searchable={false} rows={ROWS} maxHeight={150} />,
  },
  {
    title: 'Densidad',
    text: '`density` ajusta el alto de las filas: compacta (4 px de padding vertical), normal (8 px, la de siempre) o relajada (12 px).',
    demo: (
      <div className="dgDensity">
        <Grid searchable={false} density="compact" rows={ROWS.slice(0, 2)} />
        <Grid searchable={false} rows={ROWS.slice(0, 2)} />
        <Grid searchable={false} density="relaxed" rows={ROWS.slice(0, 2)} />
      </div>
    ),
  },
];

const numCols = (align) => [{ key: 'codigo', label: 'Pedido', width: 120 }, { key: 'total', label: 'Total', align, render: (r) => <span style={{ fontVariantNumeric: 'tabular-nums' }}>{r.total}</span> }];
const numRows = [{ id: 1, codigo: 'P-101', total: '$ 1.250,00' }, { id: 2, codigo: 'P-102', total: '$ 98,50' }, { id: 3, codigo: 'P-103', total: '$ 12.400,00' }];

const emptyRows = (v) => [{ id: 1, codigo: 'BQ-001', zarpada: '12/11/2026' }, { id: 2, codigo: 'BQ-002', zarpada: v }];
const emptyCols = [{ key: 'codigo', label: 'Buque', width: 120 }, { key: 'zarpada', label: 'Zarpada' }];

const labelCols = (a, b) => [{ key: 'a', label: a, width: 120 }, { key: 'b', label: b }];
const labelRows = [{ id: 1, a: 'P-101', b: '$ 1.250,00' }, { id: 2, a: 'P-102', b: '$ 98,50' }];

function BestPractices() {
  return (
    <>
      <Pair
        title="Alineación de números"
        good={<Grid searchable={false} actions={undefined} columns={numCols('right')} rows={numRows} />}
        bad={<Grid searchable={false} actions={undefined} columns={numCols('left')} rows={numRows} />}
        goodText="Alineá los números a la derecha, con los mismos decimales: se comparan de un vistazo."
        badText="No los alinees a la izquierda: las cifras no quedan una debajo de otra y cuesta compararlas."
      />
      <Pair
        title="Celdas sin dato"
        good={<Grid searchable={false} actions={undefined} columns={emptyCols} rows={emptyRows('Pendiente')} />}
        bad={<Grid searchable={false} actions={undefined} columns={emptyCols} rows={emptyRows('--')} />}
        goodText="Decí por qué falta el dato (por ejemplo “Pendiente”)."
        badText="No uses “--”: no se sabe si es cero, vacío o desconocido."
      />
      <Pair
        title="Etiquetas de columna"
        good={<Grid searchable={false} actions={undefined} columns={labelCols('Pedido', 'Total del pedido')} rows={labelRows} />}
        bad={<Grid searchable={false} actions={undefined} columns={labelCols('Pedido', 'Info')} rows={labelRows} />}
        goodText="Etiquetas cortas y específicas, de una a tres palabras, con mayúscula solo en la inicial y sin punto final."
        badText="No uses etiquetas genéricas como “Info” o “Datos”: no dicen qué contiene la columna."
      />
    </>
  );
}

const TOKENS = [
  ['--color-surface-default', 'Fondo de la tabla y de las filas', 'color'],
  ['--color-surface-hover', 'Fondo de la fila en hover', 'color'],
  ['--color-surface-selected', 'Fondo de la fila seleccionada y de las barras de carga', 'color'],
  ['--color-border-default', 'Borde exterior y líneas entre filas, la barra superior y la paginación', 'color'],
  ['--radius-md', 'Esquinas de la tabla', 'size'],
  ['--color-text-default', 'Texto de las celdas y de la cantidad seleccionada', 'color'],
  ['--color-text-secondary', 'Encabezado de columnas, íconos de acción, rango de paginación y mensaje sin resultados', 'color'],
  ['--spacing-xs', 'Padding vertical de la celda en densidad compacta', 'size'],
  ['--spacing-sm', 'Padding vertical de la celda en densidad normal', 'size'],
  ['--spacing-md-dense', 'Padding horizontal de la celda y padding vertical en densidad relajada', 'size'],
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
  ['columns', 'Array de { key, label, width?, minWidth?, align?, sortable?, sortValue?, render? }', 'Obligatoria. `align`: left, right o center. `render(row)` dibuja la celda a medida.'],
  ['rows', 'Array de objetos con `id`', 'Obligatoria. El `id` identifica la fila para la selección.'],
  ['selectable', 'boolean', 'Agrega la columna de checkbox. Default false.'],
  ['onSelectionChange', '(ids) => void', 'Avisa los ids seleccionados.'],
  ['actions', 'Array de { key, icon, label, onClick(row) }', 'Botones de ícono por fila; agrega la columna "Acciones".'],
  ['bulkActions', 'Array de { key, label, icon?, onClick(ids) }', 'Acciones sobre las filas seleccionadas; requiere `selectable`.'],
  ['searchable / searchPlaceholder', 'boolean / string', 'Buscador interno (default true). Filtra por el texto de todas las columnas.'],
  ['toolbar', 'nodo', 'Contenido a la izquierda de la barra superior (por ejemplo filtros).'],
  ['defaultSort / onSortChange', '{ key, direction } / (sort | null) => void', 'Orden inicial y aviso de cambios. Semicontrolado.'],
  ['pageSize', 'number', 'Filas por página. Sin esta prop no hay paginación.'],
  ['loading / loadingRows', 'boolean / number', 'Muestra barras de carga en lugar de las filas (5 por default).'],
  ['density', '"compact" | "default" | "relaxed"', 'Alto de las filas.'],
  ['maxHeight', 'number | string', 'Limita el alto y deja el encabezado fijo.'],
  ['ariaLabel', 'string', 'Nombre accesible de la tabla.'],
  ['rowLabel', '(row) => string', 'Texto con el que se nombra el checkbox de cada fila; por default, la primera columna.'],
  ['bordered', 'boolean', 'Borde exterior (default true).'],
  ['emptyMessage', 'string', 'Mensaje cuando no hay filas.'],
];

const RESOURCES = [
  { type: 'Figma', label: 'Abrir en Figma', href: 'https://www.figma.com/design/bFoFYecHLZcuMroxIg8ZJI/Pharo-Design-System?node-id=304-388', status: 'Disponible' },
  { type: 'Implementación', label: 'Ver en GitHub', href: 'https://github.com/soyflorenciaceresa/pharo-design-system/blob/main/lib/components/DataGrid/DataGrid.jsx', status: 'Disponible' },
];

const SPEC_SECTIONS = ['Anatomía', 'Estados', 'Tipos de celda', 'Comportamiento', 'Buenas prácticas', 'Tokens'];

function A11yTab() {
  return (
    <>
      <div className="tokGroup">
        <h2>Guidelines</h2>
        <p className="typeDesc a11yText">La tabla expone su estructura con roles de tabla (tabla, fila, encabezado de columna y celda), así que el lector de pantalla anuncia que es una tabla y permite recorrerla celda por celda. Los controles son nativos y se manejan con teclado: el buscador, el checkbox de cada fila, los encabezados ordenables y los botones de acción. Los botones de acción solo tienen un ícono, así que su nombre accesible es el texto de <code>label</code> (por ejemplo "Visualizar"), que también se ve como tooltip.</p>
        <Interactive />
      </div>
      <div className="tokGroup">
        <h2>Interacción con teclado</h2>
        <DocGrid
          columns={[
            { key: 'a', label: 'Tecla', width: 220 },
            { key: 'b', label: 'Acción' },
          ]}
          rows={[
            { a: 'Tab', b: 'Recorre el buscador, el checkbox de seleccionar todo, los encabezados ordenables y, en cada fila, su checkbox y sus botones de acción' },
            { a: 'Enter / Espacio en un encabezado', b: 'Cambia el orden de la columna: ascendente, descendente, sin orden' },
            { a: 'Espacio en un checkbox', b: 'Marca o desmarca la fila con foco' },
            { a: 'Enter / Espacio en una acción', b: 'Ejecuta la acción de esa fila' },
          ]}
        />
      </div>
      <div className="tokGroup">
        <h2>Etiquetado</h2>
        <ul className="typeList">
          <li>Cada encabezado ordenable indica su dirección con <code>aria-sort</code> (ninguna, ascendente o descendente); los que no se ordenan no lo llevan.</li>
          <li>La tabla se nombra con <code>ariaLabel</code>; conviene pasarlo siempre (por ejemplo "Buques").</li>
          <li>Cada checkbox de fila se nombra con el dato de la primera columna ("Seleccionar BQ-001") o con lo que devuelva <code>rowLabel</code>.</li>
          <li>Mientras carga, la tabla se marca como ocupada (<code>aria-busy</code>) y las barras de carga se ocultan al lector.</li>
        </ul>
      </div>
      <div className="tokGroup">
        <h2>Avisos</h2>
        <ul className="typeList">
          <li>Al buscar, se anuncia en voz baja cuántos resultados quedan o que no hay ninguno.</li>
          <li>Al marcar filas, la barra de acciones en lote anuncia la cantidad seleccionada.</li>
        </ul>
      </div>
      <div className="tokGroup">
        <h2>Pendientes</h2>
        <ul className="typeList">
          <li>Con paginación, indicar el total de filas y la posición de cada una (<code>aria-rowcount</code> y <code>aria-rowindex</code>), porque el lector solo conoce las de la página.</li>
          <li>Anunciar el cambio de orden con un aviso, además de <code>aria-sort</code>.</li>
          <li>Contraste del borde del checkbox de fila sin marcar: usa <code>--color-border-default</code> (ver Checkbox → Accessibility).</li>
        </ul>
      </div>
    </>
  );
}

export default function DataGridPage() {
  const [tab, setTab] = useState('spec');
  return (
    <section className="tokSection docPage">
      <h1>Data grid</h1>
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
                {t === 'Anatomía' && <AnatomyBox />}
                {t === 'Estados' && <NumberedBox items={STATES} />}
                {t === 'Tipos de celda' && (
                  <>
                    <div className="dgCellTypes">
                      {CELL_TYPES.map((c) => (
                        <div key={c.name}>
                          <h3 className="bpTitle bpTitleNext">{c.name}</h3>
                          <p className="typeDesc a11yText">{c.text}</p>
                          <div className="demo demoHero"><OneRow {...c.props} /></div>
                        </div>
                      ))}
                    </div>
                  </>
                )}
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
                {t === 'Buenas prácticas' && <BestPractices />}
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
                  { key: 'a', label: 'Prop', width: 260, render: (r) => <code className="tokName">{r.a}</code> },
                  { key: 'b', label: 'Tipo', width: 340 },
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
