import { useEffect, useRef, useState } from 'react';
import Tabs from '@kit/components/Tabs/Tabs.jsx';
import TopBar from '@kit/components/TopBar/TopBar.jsx';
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
  'Barra superior fija de cada pantalla del sistema. A la izquierda tiene el buscador, que lleva la consulta al asistente de IA, y a la derecha el selector de idioma. Siempre está visible al desplazar la pantalla.';

const noop = () => {};
const Bar = (props) => (
  <div className="tbStage">
    <TopBar onSearch={noop} {...props} />
  </div>
);

const PARTS = ['Barra (contenedor)', 'Buscador', 'Selector de idioma'];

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
    setG({
      bar: rel(st.querySelector('header')),
      search: rel(st.querySelector('form[role="search"]')),
      lang: rel(st.querySelector('button')),
    });
  }, []);
  return (
    <>
      <div className="demo demoHero anatomyFig">
        <figure className="anatCol">
          <div className="anatStage tbAnat" ref={stage}>
            <Bar />
            {g && (
              <>
                <AnatMark n={1} side="bottom" left={g.bar.x + g.bar.w / 2} top={g.bar.y + g.bar.h} line={20} />
                <AnatMark n={2} side="top" left={g.search.x + g.search.w / 2} top={g.bar.y - 44} line={g.search.y - g.bar.y + 44 - 24} />
                <AnatMark n={3} side="top" left={g.lang.x + g.lang.w / 2} top={g.bar.y - 44} line={g.lang.y - g.bar.y + 44 - 24} />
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
    title: 'Buscar',
    text: 'Al confirmar con Enter, el buscador llama a `onSearch` con el texto ya recortado. En el kit, todas las pantallas guardan la consulta y navegan al asistente de IA, que la envía sola al llegar. Con el campo vacío no pasa nada. `searchPlaceholder` cambia el texto de ayuda.',
    demo: <Bar searchPlaceholder="Buscar módulos, usuarios, procesos..." />,
  },
  {
    title: 'Idioma',
    text: 'El selector de idioma (español, inglés o portugués) muestra el código elegido, por ejemplo "ES". Hoy el idioma se guarda dentro de la barra y no avisa a la pantalla ni traduce nada.',
    demo: <Bar />,
  },
  {
    title: 'Siempre visible',
    text: 'La barra queda fija arriba al desplazar la pantalla, en todos los módulos. La coloca el template base de las pantallas, que es el único lugar donde se monta.',
    demo: <Bar />,
  },
];

const MEASURES = [
  ['Alto', '64 px (`--size-header-height`)'],
  ['Padding horizontal', '16 px'],
  ['Ancho', '100% del área de contenido'],
  ['Buscador', 'Hasta 420 px de ancho'],
];

const TOKENS = [
  ['--size-header-height', 'Alto de la barra', 'size'],
  ['--color-surface-default', 'Fondo', 'color'],
  ['--color-border-default', 'Línea inferior', 'color'],
  ['--spacing-md', 'Padding horizontal', 'size'],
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
  ['onSearch', '(query: string) => void', 'Se llama al confirmar la búsqueda con Enter. Sin esta prop, el buscador solo escribe en la consola.'],
  ['searchPlaceholder', 'string', 'Texto de ayuda del buscador ("¿Qué necesitás hacer?" por defecto).'],
];

const RELATED = [
  ['Buscador', 'components/input/buscador', 'el campo de búsqueda de la izquierda.'],
  ['Dropdown', 'components/input/dropdown', 'el selector de idioma, en su variante compacta con ícono.'],
];

const RESOURCES = [
  { type: 'Figma', label: 'Abrir en Figma', href: 'https://www.figma.com/design/bFoFYecHLZcuMroxIg8ZJI/Pharo-Design-System?node-id=44-90', status: 'Disponible' },
  { type: 'Implementación', label: 'Ver en GitHub', href: 'https://github.com/soyflorenciaceresa/pharo-design-system/blob/main/lib/components/TopBar/TopBar.jsx', status: 'Disponible' },
];

// Las secciones sin información (buenas prácticas) quedan solo con el título.
const SPEC_SECTIONS = ['Anatomía', 'Comportamiento', 'Medidas', 'Buenas prácticas', 'Tokens', 'Componentes relacionados'];
// Secciones que todavía no están documentadas: muestran un aviso en lugar de quedar con el título solo.
const PENDING = ['Buenas prácticas'];

function A11yTab() {
  return (
    <>
      <div className="tokGroup">
        <h2>Guidelines</h2>
        <p className="typeDesc a11yText">La barra es un elemento <code>&lt;header&gt;</code> y el buscador un formulario con <code>role="search"</code>, así que el lector de pantalla lo anuncia como región de búsqueda. El campo y el selector de idioma tienen nombre accesible: el del campo es su texto de ayuda y el del selector es "Idioma".</p>
        <Bar />
      </div>
      <div className="tokGroup">
        <h2>Interacción con teclado</h2>
        <DocGrid
          columns={[
            { key: 'a', label: 'Tecla', width: 220 },
            { key: 'b', label: 'Acción' },
          ]}
          rows={[
            { a: 'Tab', b: 'Recorre el buscador y luego el selector de idioma' },
            { a: 'Enter en el buscador', b: 'Confirma la búsqueda' },
            { a: 'Enter / Espacio / ↑ / ↓ en el idioma', b: 'Abre la lista de idiomas y mueve la selección' },
            { a: 'Escape', b: 'Cierra la lista de idiomas' },
          ]}
        />
      </div>
      <div className="tokGroup">
        <h2>Pendientes</h2>
        <ul className="typeList">
          <li>Hoy el buscador no tiene botón de enviar: solo se confirma con Enter. Conviene decidir si hace falta uno visible.</li>
          <li>El idioma elegido no se informa a la pantalla ni se conserva al cambiar de página (la barra se vuelve a montar con "ES").</li>
          <li>La barra no tiene un enlace para saltar directo al contenido principal.</li>
        </ul>
      </div>
    </>
  );
}

export default function TopBarPage() {
  const [tab, setTab] = useState('spec');
  return (
    <section className="tokSection docPage">
      <h1>Top bar</h1>
      <Tabs items={TABS} value={tab} onChange={setTab} />
      <div style={{ marginTop: 'var(--spacing-lg)' }} data-panel={tab}>
        {tab === 'spec' && (
          <>
            <div className="tokGroup">
              <h2>Descripción</h2>
              <p className="typeDesc a11yText">{DESCRIPTION}</p>
              <div className="demo demoHero demoHeroTall"><Bar /></div>
            </div>
            {SPEC_SECTIONS.map((t) => (
              <div key={t} className="tokGroup">
                <h2>{t}</h2>
                {PENDING.includes(t) && <Pending />}
                {t === 'Anatomía' && <AnatomyBox />}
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
              <h2>Props</h2>
              <DocGrid
                columns={[
                  { key: 'a', label: 'Prop', width: 220, render: (r) => <code className="tokName">{r.a}</code> },
                  { key: 'b', label: 'Tipo', width: 260 },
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
