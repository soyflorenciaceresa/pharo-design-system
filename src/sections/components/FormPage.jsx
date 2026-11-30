import { useEffect, useRef, useState } from 'react';
import Tabs from '@kit/components/Tabs/Tabs.jsx';
import Form from '@kit/components/Form/Form.jsx';
import FormRow from '@kit/components/FormRow/FormRow.jsx';
import TextField from '@kit/components/Input/TextField/TextField.jsx';
import Checkbox from '@kit/components/Checkbox/Checkbox.jsx';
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
  'Form es el wrapper de un bloque de formulario: agrupa campos bajo un título. Por sí solo no resuelve nada: el contenido lo ponen los elementos hijos (campos, filas de campos, checkboxes), y sin hijos no se muestra. No valida ni envía datos: de eso se encarga la pantalla.';

const Fields = () => (
  <>
    <FormRow>
      <TextField label="Código" placeholder="BQ-001" />
      <TextField label="Denominación" placeholder="Estrella del Sur" />
      <TextField label="IMO" placeholder="9123456" />
    </FormRow>
    <Checkbox label="Inactivo" checked={false} onChange={() => {}} />
  </>
);

const Demo = ({ empty }) => (
  <div className="formStage">
    <Form title="Datos del buque">{!empty && <Fields />}</Form>
  </div>
);


const PARTS = ['Título', 'Divisor', 'Contenido (hijos)'];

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
    setG({ title: rel('[class*="_title_"]'), divider: rel('[class*="_divider_"]'), content: rel('[class*="_content_"]') });
  }, []);
  return (
    <>
      <div className="demo demoHero anatomyFig">
        <figure className="anatCol">
          <div className="anatStage formAnat" ref={stage}>
            <Demo />
            {g && (
              <>
                <AnatMark n={1} side="top" left={g.title.x + 24} top={g.title.y - 36} line={20} />
                <AnatMark n={2} side="right" top={g.divider.y} left={g.divider.x + g.divider.w + 6} line={20} />
                <AnatMark n={3} side="right" top={g.content.y + g.content.h / 2} left={g.content.x + g.content.w + 6} line={20} />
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

const LAYOUT_RULES = [
  'Los campos se reparten en filas de hasta 3 columnas iguales, con 16 px entre sí.',
  'Si una fila tiene menos campos que columnas, cada uno mantiene el ancho de una columna (por ejemplo, un tercio) para que queden alineados con las demás filas.',
  'Un campo largo, como una dirección, va solo en su fila.',
  'Los checkboxes no van en la fila: se apilan en vertical debajo de los campos.',
  'El diseño se adapta al ancho del propio Form: 3 columnas desde 720 px, 2 entre 480 y 720 px y 1 por debajo.',
];

// Guía de disposición de campos (no es un componente aparte): se resuelve con la fila de campos del kit.
function FieldLayout() {
  return (
    <>
      <p className="typeDesc a11yText">Dentro del contenido de un Form, los campos se ordenan en filas siguiendo estas reglas.</p>
      <div className="demo demoHero demoHeroTall">
        <div className="formStage formStageWide">
          <Form title="Datos del buque">
            <FormRow>
              <TextField label="Código" placeholder="BQ-001" />
              <TextField label="Denominación" placeholder="Estrella del Sur" />
              <TextField label="IMO" placeholder="9123456" />
            </FormRow>
            <FormRow>
              <TextField label="Bandera" placeholder="Argentina" />
              <TextField label="Naviera" placeholder="Del Sur" />
            </FormRow>
            <TextField label="Observaciones" placeholder="Texto libre" />
          </Form>
        </div>
      </div>
      <ul className="typeList">
        {LAYOUT_RULES.map((text, i) => (
          <li key={text}><span className="numMark numMarkSm">{i + 1}</span>{text}</li>
        ))}
      </ul>
    </>
  );
}

const TOKENS = [
  ['--surface-card', 'Fondo del Form', 'color'],
  ['--color-border-default', 'Borde del Form y línea divisoria', 'color'],
  ['--radius-card', 'Esquinas del Form', 'size'],
  ['--spacing-lg', 'Espacio entre título, divisor y contenido; margen lateral del título y del contenido', 'size'],
  ['--spacing-md', 'Espacio entre los hijos del contenido', 'size'],
  ['--color-text-default', 'Título', 'color'],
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

const MEASURES = [
  ['Ancho', '100% del contenedor (en los maestros, hasta 960 px)'],
  ['Alto', 'Hug: lo define el contenido'],
  ['Padding', '24 px arriba y abajo, 0 a los costados (cada sección agrega su propio margen lateral de 24 px, así el divisor llega de borde a borde)'],
  ['Título', '16 px / 600 / interlínea 1.2, en una sola línea con puntos suspensivos'],
];

const RESOURCES = [
  { type: 'Figma', label: 'Abrir en Figma', href: 'https://www.figma.com/design/bFoFYecHLZcuMroxIg8ZJI/Pharo-Design-System?node-id=469-48', status: 'Disponible' },
  { type: 'Implementación', label: 'Ver en GitHub', href: 'https://github.com/soyflorenciaceresa/pharo-design-system/blob/main/lib/components/Form/Form.jsx', status: 'Disponible' },
];

// Las secciones sin información (buenas prácticas) quedan solo con el título.
const SPEC_SECTIONS = ['Anatomía', 'Disposición de campos', 'Medidas', 'Buenas prácticas', 'Tokens'];
// Secciones que todavía no están documentadas: muestran un aviso en lugar de quedar con el título solo.
const PENDING = ['Buenas prácticas'];

function A11yTab() {
  return (
    <>
      <div className="tokGroup">
        <h2>Guidelines</h2>
        <p className="typeDesc a11yText">Form no es interactivo: el título y el divisor son informativos y la interacción la ponen los hijos (campos, checkboxes). Cada campo hijo tiene que traer su propio rótulo asociado; el Form no lo hace por ellos.</p>
        <Demo />
      </div>
      <div className="tokGroup">
        <h2>Estructura y lectura</h2>
        <ul className="typeList">
          <li>Hoy el Form se dibuja con <code>&lt;div&gt;</code> y el título es un <code>&lt;span&gt;</code>: no es un encabezado ni una región con nombre, así que el lector de pantalla no anuncia el bloque ni permite saltar entre bloques.</li>
          <li>Tampoco renderiza un elemento <code>&lt;form&gt;</code>: Enter dentro de un campo no envía nada por sí solo; la pantalla resuelve el guardado con el botón de la cabecera.</li>
        </ul>
      </div>
      <div className="tokGroup">
        <h2>Pendientes</h2>
        <ul className="typeList">
          <li>Marcar el bloque como región con nombre (<code>&lt;section aria-labelledby&gt;</code>) apuntando al título, o hacer del título un encabezado del nivel que corresponda.</li>
          <li>Decidir si el Form debe poder renderizarse como <code>&lt;form&gt;</code> (con <code>onSubmit</code>) cuando el bloque envía datos por sí mismo.</li>
          <li>Contraste del título: <code>--color-text-default</code> sobre <code>--surface-card</code> (verificar con la tabla de contraste del sistema).</li>
        </ul>
      </div>
    </>
  );
}

export default function FormPage() {
  const [tab, setTab] = useState('spec');
  return (
    <section className="tokSection docPage">
      <h1>Form</h1>
      <Tabs items={TABS} value={tab} onChange={setTab} />
      <div style={{ marginTop: 'var(--spacing-lg)' }} data-panel={tab}>
        {tab === 'spec' && (
          <>
            <div className="tokGroup">
              <h2>Descripción</h2>
              <p className="typeDesc a11yText">{DESCRIPTION}</p>
              <div className="demo demoHero demoHeroTall"><Demo /></div>
            </div>
            {SPEC_SECTIONS.map((t) => (
              <div key={t} className="tokGroup">
                <h2>{t}</h2>
                {PENDING.includes(t) && <Pending />}
                {t === 'Anatomía' && <AnatomyBox />}
                {t === 'Disposición de campos' && <FieldLayout />}
                {t === 'Medidas' && (
                  <DocGrid
                    columns={[{ key: 'a', label: 'Propiedad', width: 200 }, { key: 'b', label: 'Valor' }]}
                    rows={MEASURES.map(([a, b]) => ({ a, b }))}
                  />
                )}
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
