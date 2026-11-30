import { useEffect, useRef, useState } from 'react';
import Tabs from '@kit/components/Tabs/Tabs.jsx';
import CheckboxList from '@kit/components/CheckboxList/CheckboxList.jsx';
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
  'Lista de opciones para elegir varias a la vez. Cada opción es un Checkbox, apilados en vertical. Sirve para catálogos de nombres, como empresas, perfiles o roles. No trae buscador: si el catálogo es largo, la pantalla pone su propio campo de búsqueda arriba y le pasa a la lista las opciones ya filtradas.';

const ITEMS = [
  { id: 'pn', label: 'Puerto Norte S.A.' },
  { id: 'ds', label: 'Del Sur Logística' },
  { id: 'ac', label: 'Andina Comercial S.A.' },
  { id: 'rp', label: 'Río de la Plata Cargas' },
];
const ITEMS_DESC = [
  { id: 'adm', label: 'Administrador', description: 'Acceso total a la configuración' },
  { id: 'op', label: 'Operador', description: 'Carga y consulta de operaciones' },
  { id: 'aud', label: 'Auditor', description: 'Solo lectura' },
];
const MANY = Array.from({ length: 8 }, (_, i) => ({ id: `m${i}`, label: ['Ports', 'Free Zone', 'Tax', 'Truckshift', 'Dashboard', 'Scales', 'Billing', 'Grains'][i] }));

const Stage = ({ children }) => <div className="cblStage">{children}</div>;

function Interactive() {
  const [sel, setSel] = useState(['pn']);
  return <Stage><CheckboxList items={ITEMS} selectedIds={sel} onChange={setSel} /></Stage>;
}

const Static = (props) => <Stage><CheckboxList items={ITEMS} selectedIds={['pn', 'ac']} onChange={() => {}} {...props} /></Stage>;

// Filtrada: el buscador viene escrito de antemano con la propia API (el estado es interno), así que se simula con una lista ya reducida.
const STATES = [
  { name: 'Sin selección', node: <Static selectedIds={[]} /> },
  { name: 'Con selección', node: <Static /> },
  { name: 'Sin resultados', node: <Stage><CheckboxList items={[]} selectedIds={[]} onChange={() => {}} /></Stage> },
  { name: 'Deshabilitada', node: <Static disabled /> },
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

const COLUMNS = [
  { name: 'Una columna (default)', node: <Stage><CheckboxList items={MANY} selectedIds={['m0']} onChange={() => {}} /></Stage> },
  { name: 'Dos columnas', node: <Stage><CheckboxList items={MANY} selectedIds={['m0']} onChange={() => {}} columns={2} /></Stage> },
];

const PARTS = ['Lista de opciones', 'Opción (checkbox, rótulo y descripción opcional)'];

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
    const root = st.firstElementChild.firstElementChild;
    const list = root.lastElementChild;
    setG({ list: rel(list), first: rel(list.firstElementChild) });
  }, []);
  return (
    <>
      <div className="demo demoHero anatomyFig">
        <figure className="anatCol">
          <div className="anatStage cblAnat" ref={stage}>
            <Stage><CheckboxList items={ITEMS_DESC} selectedIds={['op']} onChange={() => {}} /></Stage>
            {g && (
              <>
                <AnatMark n={1} side="right" top={g.list.y + g.list.h - 10} left={g.list.x + g.list.w + 6} line={20} />
                <AnatMark n={2} side="right" top={g.first.y + g.first.h / 2} left={g.first.x + g.first.w + 6} line={20} />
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

const MEASURES = [
  ['Ancho', '100% del contenedor'],
  ['Espacio entre opciones', '8 px (--spacing-sm), uno por línea'],
  ['Espacio entre columnas (dos columnas)', '24 px (--spacing-lg)'],
  ['Opción', 'Un Checkbox sin borde ni hover; rótulo 14 px y descripción de 12 px debajo'],
];

const TOKENS = [
  ['--spacing-sm', 'Espacio entre opciones', 'size'],
  ['--spacing-lg', 'Espacio entre columnas', 'size'],
  ['--color-text-default', 'Rótulo de cada opción', 'color'],
  ['--color-text-secondary', 'Descripción de la opción y mensaje sin resultados', 'color'],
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
  { type: 'Implementación', label: 'Ver en GitHub', href: 'https://github.com/soyflorenciaceresa/pharo-design-system/blob/main/lib/components/CheckboxList/CheckboxList.jsx', status: 'Disponible' },
];

// Las secciones sin información (buenas prácticas) quedan solo con el título.
const SPEC_SECTIONS = ['Anatomía', 'Estados', 'Columnas', 'Medidas', 'Buenas prácticas', 'Tokens'];
// Secciones que todavía no están documentadas: muestran un aviso en lugar de quedar con el título solo.
const PENDING = ['Buenas prácticas'];

function A11yTab() {
  return (
    <>
      <div className="tokGroup">
        <h2>Guidelines</h2>
        <p className="typeDesc a11yText">Cada opción es un checkbox nativo con su rótulo, así que se maneja igual que cualquier Checkbox. Si la pantalla agrega un buscador, ese campo tiene que llevar un nombre accesible que diga qué se busca (por ejemplo "Buscar empresa").</p>
        <Interactive />
      </div>
      <div className="tokGroup">
        <h2>Interacción con teclado</h2>
        <DocGrid
          columns={[
            { key: 'a', label: 'Tecla', width: 200 },
            { key: 'b', label: 'Acción' },
          ]}
          rows={[
            { a: 'Tab', b: 'Pasa de una opción a la siguiente, de arriba hacia abajo' },
            { a: 'Espacio', b: 'Marca o desmarca la opción con foco' },
          ]}
        />
      </div>
      <div className="tokGroup">
        <h2>Orden de lectura</h2>
        <ul className="typeList">
          <li>El lector de pantalla anuncia cada opción con su rótulo, su descripción y si está marcada o no.</li>
          <li>Con la lista en dos columnas el orden de lectura sigue siendo fila por fila (izquierda, derecha), no por columna.</li>
        </ul>
      </div>
      <div className="tokGroup">
        <h2>Pendientes</h2>
        <ul className="typeList">
          <li>La lista no está dentro de un <code>role="group"</code> con nombre: el lector no anuncia a qué grupo pertenecen las opciones. Conviene envolverla en un grupo con <code>aria-label</code> o <code>fieldset</code> y <code>legend</code>.</li>
          <li>Si la pantalla filtra la lista, no se anuncia cuántas opciones quedan ni cuando no hay resultados (el mensaje no está en una región <code>aria-live</code>).</li>
          <li>Contraste del borde del checkbox sin marcar: ver Checkbox → Accessibility (no alcanza 3:1).</li>
        </ul>
      </div>
    </>
  );
}

export default function CheckboxListPage() {
  const [tab, setTab] = useState('spec');
  return (
    <section className="tokSection docPage">
      <h1>Checkbox list</h1>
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
                {t === 'Columnas' && <NumberedBox items={COLUMNS} />}
                {t === 'Medidas' && (
                  <DocGrid
                    columns={[{ key: 'a', label: 'Propiedad', width: 320 }, { key: 'b', label: 'Valor' }]}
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
