import { useState } from 'react';
import Tabs from '@kit/components/Tabs/Tabs.jsx';
import DepositoFormulario from '@examples/modules/Operaciones/Deposito/DepositoFormulario.jsx';
import BuqueFormulario from '@examples/modules/Operaciones/Buque/BuqueFormulario.jsx';
import Buque from '@examples/modules/Operaciones/Buque/Buque.jsx';
import PersonaFormulario from '@examples/modules/AccessControl/Personas/PersonaFormulario.jsx';
import UsuarioFormulario from '@examples/modules/Main/Usuarios/UsuarioFormulario.jsx';
import ClienteGrainsFormulario from '@examples/modules/Grains/Clientes/ClienteFormulario.jsx';
import LayoutMaestroFormulario from '@kit/templates/LayoutMaestroFormulario/LayoutMaestroFormulario.jsx';
import FormRow from '@kit/components/FormRow/FormRow.jsx';
import TextField from '@kit/components/Input/TextField/TextField.jsx';
import { OPERACIONES_SIDEBAR_PROPS } from '@examples/config/sidebars/operaciones.js';
import { MAESTRO_TEMPLATES, MAESTRO_COMPUESTO_SPEC } from '@kit/templates/maestros.js';
import ScreenFrame from '../../lib/ScreenFrame.jsx';
import ResourcesGrid from '../components/button/ResourcesGrid.jsx';

// M-03 no tiene todavía una pantalla real en el kit (Buque, el ejemplo de la spec, hoy usa M-02):
// se arma el template con campos de ejemplo para mostrar la estructura.
function M03Example() {
  const fields = (labels) => <FormRow>{labels.map((l) => <TextField key={l} label={l} />)}</FormRow>;
  return (
    <LayoutMaestroFormulario
      template="M-03"
      sidebar={OPERACIONES_SIDEBAR_PROPS}
      activeHref="/buques"
      breadcrumb={[{ label: 'Buque' }, { label: 'Crear Buque' }]}
      title="Crear Buque"
      onSave={() => {}}
      onCancel={() => {}}
      tabs={[
        { id: 'general', label: 'General', blocks: [{ type: 'form', title: 'Datos generales', children: fields(['Código', 'Denominación', 'IMO']) }] },
        { id: 'dimensiones', label: 'Dimensiones', blocks: [{ type: 'form', title: 'Dimensiones', children: fields(['Eslora (m)', 'Manga (m)', 'Puntal (m)']) }] },
        { id: 'tonelaje', label: 'Tonelaje', blocks: [{ type: 'form', title: 'Tonelaje y capacidad', children: fields(['VRN', 'TRN', 'TBT']) }] },
      ]}
    />
  );
}

// Cada hijo directo del template (cabecera y bloques apilados) es una pieza numerada.
const childrenOf = (frame) => {
  const content = frame.firstElementChild.children[1].children[1];
  return { list: [...content.firstElementChild.children] };
};
const nth = (i) => (p) => p.list[i];

const EXAMPLES = {
  Listado: { Screen: Buque, path: 'examples/modules/Operaciones/Buque/Buque.jsx', real: 'Buque (Operaciones)', frameH: 700, parts: ['Page header (maestro)', 'Data grid con buscador'], pick: [0, 1] },
  'M-01': { Screen: DepositoFormulario, path: 'examples/modules/Operaciones/Deposito/DepositoFormulario.jsx', real: 'Depósitos (Operaciones)', frameH: 700, parts: ['Page header (form)', 'Form section'], pick: [0, 1] },
  'M-02': { Screen: BuqueFormulario, path: 'examples/modules/Operaciones/Buque/BuqueFormulario.jsx', real: 'Buque (Operaciones)', frameH: 1100, parts: ['Page header (form)', 'Form section', 'Form section', 'Form section', 'Accordion (opcional)'], pick: [0, 1, 2, 3, 4] },
  'M-03': { Screen: M03Example, path: 'lib/templates/LayoutMaestroFormulario/LayoutMaestroFormulario.jsx', real: null, frameH: 700, parts: ['Page header (form)', 'Tabs', 'Form section de la tab activa'], pick: [0, 1, 2] },
  'M-04a': { Screen: PersonaFormulario, path: 'examples/modules/AccessControl/Personas/PersonaFormulario.jsx', real: 'Personas (Access Control)', frameH: 1200, parts: ['Page header (form)', 'Form section', 'Form section', 'Form section', 'Child grid section', 'Accordion (opcional)', 'Accordion (opcional)'], pick: [0, 1, 2, 3, 4, 5, 6] },
  'M-04b': { Screen: UsuarioFormulario, path: 'examples/modules/Main/Usuarios/UsuarioFormulario.jsx', real: 'Usuarios (Main)', frameH: 1000, parts: ['Page header (form)', 'Form section (cabecera)', 'Form section (cabecera)', 'Tabs', 'Form section de la tab activa'], pick: [0, 1, 2, 3, 4] },
  'M-04c': { Screen: ClienteGrainsFormulario, path: 'examples/modules/Grains/Clientes/ClienteFormulario.jsx', real: 'Clientes (Grains)', frameH: 1300, parts: ['Page header (form)', 'Form section (cabecera)', 'Form section (cabecera)', 'Form section (cabecera)', 'Form section (cabecera)', 'Tabs', 'Child grid section de la tab activa', 'Accordion (opcional)'], pick: [0, 1, 2, 3, 4, 5, 6, 7] },
};

const ORDER = ['Listado', 'M-01', 'M-02', 'M-03', 'M-04a', 'M-04b', 'M-04c'];

const List = ({ items, numbered }) => (
  <ul className="typeList">
    {items.map((t, i) => (
      <li key={t}>{numbered && <span className="numMark numMarkSm">{i + 1}</span>}{t}</li>
    ))}
  </ul>
);

function Template({ id }) {
  const t = MAESTRO_TEMPLATES[id];
  const ex = EXAMPLES[id];
  const compuesto = id.startsWith('M-04');
  const usar = t.cuandoUsar ?? (id === 'M-04a' ? MAESTRO_COMPUESTO_SPEC.cuandoUsar : null);
  const screen = {
    Screen: ex.Screen,
    corner: true,
    zones: [],
    pieces: childrenOf,
  };
  return (
    <div className="tokGroup">
      <h2>{id === 'Listado' ? 'Listado' : `${id} · ${t.nombre}`}</h2>
      <p className="typeDesc a11yText">{t.resumen}</p>
      <ScreenFrame screen={screen} frameH={ex.frameH} />
      <p className="typeDesc a11yText">
        {ex.real ? <>Pantalla real de ejemplo: <strong>{ex.real}</strong>.</> : <>Todavía no hay una pantalla real con este template: el ejemplo usa campos de muestra (Buque, el caso de la spec, hoy usa M-02).</>}
        {' '}Template: <code>{t.template}</code>{id !== 'Listado' && <> con <code>template="{id}"</code></>}.
      </p>
      {t.usa && (
        <>
          <h3 className="bpTitle">Qué acepta</h3>
          <List items={[`blocks: ${t.usa.blocks}`, `tabs: ${t.usa.tabs === false ? 'no lleva' : t.usa.tabs}`]} />
        </>
      )}
      {usar && (
        <>
          <h3 className="bpTitle">Cuándo usarlo</h3>
          <List numbered items={usar} />
        </>
      )}
      {t.cuandoNoUsar && (
        <>
          <h3 className="bpTitle">Cuándo no usarlo</h3>
          <List items={t.cuandoNoUsar} />
        </>
      )}
      {t.reglas && (
        <>
          <h3 className="bpTitle">Reglas</h3>
          <List items={t.reglas} />
        </>
      )}
      {compuesto && id === 'M-04c' && (
        <>
          <h3 className="bpTitle">M-04 · Reglas comunes (a, b y c)</h3>
          <p className="typeDesc a11yText">M-04a, M-04b y M-04c son un solo patrón de composición con tres variantes, y comparten estas guías.</p>
          <h3 className="bpTitle">Cuándo usarlo</h3>
          <List numbered items={MAESTRO_COMPUESTO_SPEC.cuandoUsar} />
          <h3 className="bpTitle">Cuándo no usarlo</h3>
          <List items={MAESTRO_COMPUESTO_SPEC.cuandoNoUsar} />
          <h3 className="bpTitle">Reglas de composición</h3>
          <List items={MAESTRO_COMPUESTO_SPEC.reglas} />
        </>
      )}
    </div>
  );
}

const GH = 'https://github.com/soyflorenciaceresa/pharo-design-system/blob/main/';

const TABS = [
  { id: 'spec', label: 'Spec' },
  { id: 'develop', label: 'Develop' },
];

export default function MaestrosPage() {
  const [tab, setTab] = useState('spec');
  return (
    <section className="tokSection docPage">
      <h1>Maestros</h1>
      <Tabs items={TABS} value={tab} onChange={setTab} />
      <div style={{ marginTop: 'var(--spacing-lg)' }} data-panel={tab}>
        {tab === 'spec' && (
          <>
      <p className="typeDesc a11yText">Los maestros son las pantallas de alta, edición y consulta de los registros de un módulo. Hay un template de listado y cuatro de formulario (M-01 a M-04), que se eligen según el contexto de los datos y no según la cantidad de campos: mismo contexto → M-01 o M-02; contextos distintos que se completan por separado → M-03; colecciones hijas o una identificación siempre visible → M-04. Los formularios comparten un único template, <code>LayoutMaestroFormulario</code>, y la pantalla elige el patrón con la prop <code>template</code>.</p>
      {ORDER.map((id) => <Template key={id} id={id} />)}
          </>
        )}
        {tab === 'develop' && (
        <div className="tokGroup">
        <h2>Resources</h2>
        <ResourcesGrid rows={[
          { type: 'Catálogo', label: 'maestros.js (cuándo usar cada template)', href: `${GH}lib/templates/maestros.js`, status: 'Disponible' },
          { type: 'Implementación', label: 'LayoutMaestroFormulario', href: `${GH}lib/templates/LayoutMaestroFormulario/LayoutMaestroFormulario.jsx`, status: 'Disponible' },
          { type: 'Implementación', label: 'LayoutMaestroDataGrid', href: `${GH}lib/templates/LayoutMaestroDataGrid/LayoutMaestroDataGrid.jsx`, status: 'Disponible' },
        ]} />
      </div>
        )}
      </div>
    </section>
  );
}
