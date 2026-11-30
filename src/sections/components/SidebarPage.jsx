import { useEffect, useRef, useState } from 'react';
import Tabs from '@kit/components/Tabs/Tabs.jsx';
import Sidebar from '@kit/components/Sidebar/Sidebar.jsx';
import { OPERACIONES_SIDEBAR_PROPS } from '@examples/config/sidebars/operaciones.js';
import { NO_ACCESS_COMPANY_IDS } from '@kit/config/companyAccess.js';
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
  'Menú lateral de navegación de cada módulo del sistema. Arriba muestra el isotipo y el logotipo del módulo y el selector de empresa; en el medio, los grupos de maestros y procesos; y abajo, el menú del usuario. El diseño es siempre el mismo y lo que cambia por módulo es su contenido.';

const noop = () => {};
// Configuración real del módulo Ports, la misma que usa la app; el Sidebar se muestra sin ningún ajuste de estilo.
const BASE = { ...OPERACIONES_SIDEBAR_PROPS, defaultActiveHref: '/buques', onNavigate: noop };

// Solo un borde alrededor: el Sidebar real mide el alto de la ventana y no se modifica.
const Frame = ({ children }) => <div className="sbStage">{children}</div>;

const Demo = (props) => <Frame><Sidebar {...BASE} {...props} /></Frame>;

// Abre un menú del Sidebar (empresa = 0, usuario = 1) al montar la figura.
function Opened({ which, ...props }) {
  const ref = useRef(null);
  useEffect(() => {
    ref.current?.querySelectorAll('button[aria-haspopup]')[which]?.click();
  }, []);
  return <div ref={ref}><Demo defaultPinned {...props} /></div>;
}

const STATES = [
  { name: 'Colapsado (por defecto)', node: <Demo /> },
  { name: 'Expandido y fijado', node: <Demo defaultPinned /> },
  { name: 'Menú de empresa abierto', node: <Opened which={0} /> },
  { name: 'Menú de usuario abierto', node: <Opened which={1} /> },
  { name: 'Empresa sin acciones asignadas', node: <Demo defaultPinned noAccessCompanyIds={NO_ACCESS_COMPANY_IDS} defaultActiveCompanyId="del-sur" /> },
];

function Grid({ items }) {
  return (
    <>
      <div className="demo demoHero demoHeroTall sbGrid">
        {items.map((it, i) => (
          <div key={it.name} className="sbCell">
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

const PARTS = ['Encabezado (isotipo, logotipo y botón de fijar)', 'Selector de empresa', 'Grupo de navegación', 'Ítem de navegación', 'Menú de usuario'];

function AnatomyBox() {
  const stage = useRef(null);
  const [g, setG] = useState(null);
  useEffect(() => {
    const t = setTimeout(() => {
      const st = stage.current;
      const o = st.getBoundingClientRect();
      const rel = (el) => {
        const r = el.getBoundingClientRect();
        return { x: r.left - o.left, y: r.top - o.top, w: r.width, h: r.height };
      };
      setG({
        side: rel(st.querySelector('[class*="_sidebar_"]')),
        header: rel(st.querySelector('[class*="_header_"]')),
        company: rel(st.querySelector('[class*="_companyBtn_"]')),
        group: rel(st.querySelector('[class*="_groupHeader_"]')),
        item: rel(st.querySelector('a[class*="_item_"]')),
        user: rel(st.querySelector('[class*="_userBtn_"]')),
      });
    }, 300);
    return () => clearTimeout(t);
  }, []);
  const x = g ? g.side.x + g.side.w + 6 : 0;
  return (
    <>
      <div className="demo demoHero anatomyFig">
        <figure className="anatCol">
          <div className="anatStage sbAnat" ref={stage}>
            <Demo defaultPinned />
            {g && (
              <>
                <AnatMark n={1} side="right" top={g.header.y + g.header.h / 2} left={x} line={20} />
                <AnatMark n={2} side="right" top={g.company.y + g.company.h / 2} left={x} line={20} />
                <AnatMark n={3} side="right" top={g.group.y + g.group.h / 2} left={x} line={20} />
                <AnatMark n={4} side="right" top={g.item.y + g.item.h / 2} left={x} line={20} />
                <AnatMark n={5} side="right" top={g.user.y + g.user.h / 2} left={x} line={20} />
              </>
            )}
          </div>
        </figure>
      </div>
      <Parts parts={PARTS} />
    </>
  );
}

function Parts({ parts }) {
  return (
    <ul className="typeList">
      {parts.map((name, i) => (
        <li key={name}><span className="numMark numMarkSm">{i + 1}</span>{name}</li>
      ))}
    </ul>
  );
}

const BEHAVIOR = [
  {
    title: 'Expandir y fijar',
    text: 'El menú arranca colapsado (solo íconos) y se expande al pasar el mouse; al sacarlo vuelve a colapsarse. El botón de fijar lo deja expandido. La pantalla recuerda la elección al cambiar de página.',
    demo: <Demo />,
    note: 'Pasá el mouse por encima.',
  },
  {
    title: 'Grupos y subgrupos',
    text: 'Los grupos se abren de a uno, como un acordeón. Un ítem de un grupo puede ser a su vez un subgrupo desplegable (tercer nivel, que ningún módulo usa todavía), y un grupo con `href` y sin ítems es un ítem de primer nivel que navega directo. Arranca abierto el grupo que contiene el ítem activo, y ese ítem queda resaltado.',
    demo: <Demo defaultPinned />,
  },
  {
    title: 'Empresa sin acciones asignadas',
    text: 'Si la empresa elegida figura en `noAccessCompanyIds`, la navegación se reemplaza por un mensaje con un candado, y colapsado solo queda el candado.',
    demo: <Demo defaultPinned noAccessCompanyIds={NO_ACCESS_COMPANY_IDS} defaultActiveCompanyId="del-sur" />,
  },
];

const MEASURES = [
  ['Ancho colapsado', '3.5 rem (`--size-sidebar-collapsed`)'],
  ['Ancho expandido', '18 rem (`--size-sidebar-expanded`)'],
  ['Alto', 'Todo el alto de la ventana; el contenido se desplaza adentro si no entra'],
  ['Encabezado', '28 px de isotipo; botón de fijar de 28 px'],
  ['Ítems y grupos', 'Íconos de 16 px; los nombres largos se cortan con puntos suspensivos y se ven completos con el tooltip'],
];

const TOKENS = [
  ['--size-sidebar-collapsed', 'Ancho colapsado', 'size'],
  ['--size-sidebar-expanded', 'Ancho expandido', 'size'],
  ['--color-surface-inverse', 'Fondo del menú', 'color'],
  ['--color-surface-inverse-hover', 'Fondo de un ítem en hover o activo', 'color'],
  ['--color-text-inverse', 'Texto principal', 'color'],
  ['--color-ink-300', 'Íconos y texto secundario', 'color'],
  ['--color-ink-500', 'Rol del usuario y mensajes', 'color'],
  ['--color-ink-800', 'Fila activa del selector de empresa', 'color'],
  ['--color-accent-sidebar', 'Anillo de foco', 'color'],
  ['--color-danger-default', '"Cerrar sesión"', 'color'],
  ['--color-primary-default', 'Avatar de la empresa y del usuario', 'color'],
  ['--spacing-xs', 'Espacios internos chicos', 'size'],
  ['--spacing-sm', 'Espacios entre elementos', 'size'],
  ['--spacing-md', 'Padding del encabezado expandido', 'size'],
  ['--radius-md', 'Esquinas de ítems y menús', 'size'],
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
  ['brandLabel / brandIcon / brandAccent', 'string', 'Logotipo, isotipo y color del isotipo del módulo (`blue`, `violet`, `green`, `amber`, `red`, `cyan`, `pink`, `indigo` o `neutral`).'],
  ['groups', 'Array de { label, icon, items?, href? }', 'Grupos de navegación. Cada ítem es `{ label, icon, href }` o un subgrupo con `items`. Un grupo con `href` y sin `items` es un ítem de primer nivel.'],
  ['companies / defaultActiveCompanyId', 'Array de { id, name } / string', 'Empresas del selector. Sin empresas no se muestra el selector.'],
  ['user', '{ name, email, role }', 'Datos del menú de usuario. Sin `name` no se muestra.'],
  ['defaultActiveHref', 'string', 'Ítem activo al montar. Si cambia, el activo lo sigue.'],
  ['defaultPinned', 'boolean', 'Arranca expandido y fijado.'],
  ['homeHref', 'string', 'Destino del clic en el isotipo ("/" por defecto).'],
  ['onNavigate', '({ href, label }) => void', 'Se llama al elegir un ítem o al clicar el isotipo.'],
  ['onCompanyChange', '(company) => void', 'Se llama al elegir otra empresa.'],
  ['onLogout', '() => void', 'Se llama al elegir "Cerrar sesión".'],
  ['onToggle', '({ expanded, pinned }) => void', 'Se llama al fijar o soltar el menú.'],
  ['showItemArrow', 'boolean', 'Flecha a la derecha de cada ítem (true por defecto).'],
  ['showGroupDividers', 'boolean', 'Línea entre grupos (true por defecto); sin ella los grupos quedan a 4 px.'],
  ['noAccessCompanyIds / noAccessTitle / noAccessMessage', 'Array de string / string / string', 'Empresas sin acciones y el texto del mensaje que reemplaza a la navegación.'],
];

const RESOURCES = [
  { type: 'Figma', label: 'Abrir en Figma', href: 'https://www.figma.com/design/bFoFYecHLZcuMroxIg8ZJI/Pharo-Design-System?node-id=442-598', status: 'Disponible' },
  { type: 'Implementación', label: 'Ver en GitHub', href: 'https://github.com/soyflorenciaceresa/pharo-design-system/blob/main/lib/components/Sidebar/Sidebar.jsx', status: 'Disponible' },
];

const RELATED = [
  ['Top bar', 'components/top-bar', 'la barra superior que acompaña al menú en cada pantalla.'],
  ['Home (Templates)', 'templates/home', 'las pantallas de inicio donde se ve el menú de Main y el de cada módulo.'],
];

// Las secciones sin información (buenas prácticas) quedan solo con el título.
const SPEC_SECTIONS = ['Anatomía', 'Estados', 'Comportamiento', 'Medidas', 'Buenas prácticas', 'Tokens', 'Componentes relacionados'];
// Secciones que todavía no están documentadas: muestran un aviso en lugar de quedar con el título solo.
const PENDING = ['Buenas prácticas'];

function A11yTab() {
  return (
    <>
      <div className="tokGroup">
        <h2>Guidelines</h2>
        <p className="typeDesc a11yText">La navegación es un elemento <code>&lt;nav&gt;</code> con los grupos como botones desplegables (<code>aria-expanded</code>) y los ítems como enlaces; el ítem de la pantalla actual lleva <code>aria-current</code>. Colapsado, los nombres de los botones se leen por su atributo <code>title</code>, porque el texto está oculto.</p>
        <Demo defaultPinned />
      </div>
      <div className="tokGroup">
        <h2>Interacción con teclado</h2>
        <DocGrid
          columns={[
            { key: 'a', label: 'Tecla', width: 220 },
            { key: 'b', label: 'Acción' },
          ]}
          rows={[
            { a: 'Tab', b: 'Recorre isotipo, botón de fijar, selector de empresa, grupos e ítems y menú de usuario' },
            { a: 'Enter / Espacio en un grupo', b: 'Abre o cierra el grupo' },
            { a: 'Enter en un ítem', b: 'Navega a la pantalla' },
            { a: 'Enter / Espacio en el botón de fijar', b: 'Fija o suelta el menú expandido (`aria-pressed`)' },
          ]}
        />
      </div>
      <div className="tokGroup">
        <h2>Pendientes</h2>
        <ul className="typeList">
          <li>El menú se expande solo con el mouse: con teclado el foco no lo expande, y las personas que navegan con teclado solo ven los íconos a menos que lo fijen.</li>
          <li>Los menús de empresa y de usuario se cierran al hacer clic afuera, pero no con Escape ni se recorren con las flechas, aunque se marcan como menú.</li>
          <li>Al abrir un menú, el foco no pasa a su primer elemento.</li>
          <li>Falta un nombre accesible para la región de navegación (<code>aria-label</code> en el <code>&lt;nav&gt;</code>).</li>
        </ul>
      </div>
    </>
  );
}

export default function SidebarPage() {
  const [tab, setTab] = useState('spec');
  return (
    <section className="tokSection docPage">
      <h1>Sidebar</h1>
      <Tabs items={TABS} value={tab} onChange={setTab} />
      <div style={{ marginTop: 'var(--spacing-lg)' }} data-panel={tab}>
        {tab === 'spec' && (
          <>
            <div className="tokGroup">
              <h2>Descripción</h2>
              <p className="typeDesc a11yText">{DESCRIPTION}</p>
              <div className="demo demoHero demoHeroTall"><Demo /></div>
              <p className="fuCaption">Pasá el mouse por encima para expandirlo.</p>
            </div>
            {SPEC_SECTIONS.map((t) => (
              <div key={t} className="tokGroup">
                <h2>{t}</h2>
                {PENDING.includes(t) && <Pending />}
                {t === 'Anatomía' && <AnatomyBox />}
                {t === 'Estados' && <Grid items={STATES} />}
                {t === 'Comportamiento' && (
                  <>
                    {BEHAVIOR.map((b) => (
                      <div key={b.title}>
                        <h3 className="bpTitle bpTitleNext">{b.title}</h3>
                        <p className="typeDesc a11yText">{b.text}</p>
                        <div className="demo demoHero demoHeroTall">{b.demo}</div>
                        {b.note && <p className="fuCaption">{b.note}</p>}
                      </div>
                    ))}
                  </>
                )}
                {t === 'Medidas' && (
                  <DocGrid
                    columns={[{ key: 'a', label: 'Propiedad', width: 220 }, { key: 'b', label: 'Valor' }]}
                    rows={MEASURES.map(([a, b]) => ({ a, b }))}
                  />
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
              <h2>Contenido por módulo</h2>
              <p className="typeDesc a11yText">El diseño del Sidebar es siempre el mismo; lo que cambia es el contenido, y cambia por módulo, no por pantalla. Cada módulo tiene su configuración en <code>config/sidebars/&lt;módulo&gt;.js</code> (isotipo, logotipo, color, grupos, empresas y usuario) y todas sus pantallas la comparten. Nunca se escribe el contenido a mano dentro de una pantalla: se importa la configuración del módulo.</p>
            </div>
            <div className="tokGroup">
              <h2>Props</h2>
              <DocGrid
                columns={[
                  { key: 'a', label: 'Prop', width: 300, render: (r) => <code className="tokName">{r.a}</code> },
                  { key: 'b', label: 'Tipo', width: 280 },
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
