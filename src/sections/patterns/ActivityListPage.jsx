import { useEffect, useRef, useState } from 'react';
import ActivityItem from '@kit/components/ActivityItem/ActivityItem.jsx';
import ActivityList from '@kit/components/ActivityList/ActivityList.jsx';
import Tabs from '@kit/components/Tabs/Tabs.jsx';
import DocGrid from '../../lib/DocGrid.jsx';
import AnatMark from '../../lib/AnatMark.jsx';
import ResourcesGrid from '../components/button/ResourcesGrid.jsx';
import TokenValue from '../components/button/TokenValue.jsx';
import Pending from '../../lib/Pending.jsx';

const TABS = [
  { id: 'spec', label: 'Spec' },
  { id: 'develop', label: 'Develop' },
  { id: 'accessibility', label: 'Accessibility' },
];

const DESCRIPTION =
  'Patrón que apila varios Activity item para mostrar las acciones recientes de un equipo, de la más nueva a la más vieja. Lleva borde y esquinas redondeadas solo en las puntas de la lista, no en cada fila.';

const ITEMS = [
  { name: 'Carlos Mendoza', time: 'hace 3 min', description: 'Aprobó el turno de camión' },
  { name: 'Ana Torres', time: 'hace 12 min', description: 'Cargó la recepción de soja' },
  { name: 'Luis Pérez', time: 'hace 1 h', description: 'Actualizó el buque Don Pedro' },
  { name: 'Marta Gómez', time: 'ayer', description: 'Cerró la operación 1045' },
];

const Demo = () => <div className="actList"><ActivityList items={ITEMS} /></div>;

// Componentes que usa el patrón: cada uno con su página en la documentación.
const USED = [
  {
    name: 'Activity item',
    to: 'components/activity-item',
    use: 'Una fila por acción reciente. La lista solo apila los ítems y les agrega el borde superior y las esquinas redondeadas en las puntas.',
    node: <div className="actList"><ActivityItem name="Ana Torres" time="hace 12 min" description="Cargó la recepción de soja" /></div>,
  },
];

function UsedComponents() {
  return (
    <>
      <div className="demo demoHero demoHeroTall accItems">
        {USED.map((c, i) => (
          <div key={c.name} className="heroItem accItem">
            {c.node}
            <span className="numMark">{i + 1}</span>
          </div>
        ))}
      </div>
      <ul className="typeList">
        {USED.map((c, i) => (
          <li key={c.name}>
            <span className="numMark numMarkSm">{i + 1}</span>
            <span><a className="statusLink" href={`#/${c.to}`}>{c.name}</a> — {c.use}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

const PARTS = ['Lista', 'Activity item', 'Esquinas redondeadas (solo primera y última fila)'];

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
    const items = st.querySelectorAll('[class*="_item_"]');
    setG({ list: rel(st.querySelector('[class*="_list_"]')), second: rel(items[1]), first: rel(items[0]) });
  }, []);
  return (
    <>
      <div className="demo demoHero anatomyFig">
        <figure className="anatCol">
          <div className="anatStage actStage" ref={stage}>
            <Demo />
            {g && (
              <>
                <AnatMark n={1} side="bottom" left={g.list.x + g.list.w / 2} top={g.list.y + g.list.h} />
                <AnatMark n={2} side="right" top={g.second.y + g.second.h / 2} />
                <AnatMark n={3} side="top" left={g.first.x + g.first.w - 8} />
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

const TOKENS = [
  ['--color-border-default', 'Borde de la lista (superior en la primera fila, lateral e inferior en todas)', 'color'],
  ['--radius-md', 'Esquinas superiores de la primera fila e inferiores de la última', 'size'],
  ['--surface-card', 'Fondo de cada ítem', 'color'],
  ['--color-surface-hover', 'Fondo del ítem en hover', 'color'],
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
  { type: 'Figma', label: 'Abrir en Figma', href: 'https://www.figma.com/design/bFoFYecHLZcuMroxIg8ZJI/Pharo-Design-System?node-id=433-2810', status: 'Disponible' },
  { type: 'Implementación', label: 'Ver en GitHub', href: 'https://github.com/soyflorenciaceresa/pharo-design-system/blob/main/lib/components/ActivityList/ActivityList.jsx', status: 'Disponible' },
];

// Las secciones sin información (buenas prácticas) quedan solo con el título.
const SPEC_SECTIONS = ['Anatomía', 'Buenas prácticas', 'Tokens', 'Componentes relacionados'];
// Secciones que todavía no están documentadas: muestran un aviso en lugar de quedar con el título solo.
const PENDING = ['Buenas prácticas'];

function A11yTab() {
  return (
    <>
      <div className="tokGroup">
        <h2>Guidelines</h2>
        <p className="typeDesc a11yText">La Activity list es informativa y no interactiva: apila Activity item sin agregarles comportamiento. Es una lista de eventos de más nuevo a más viejo, así que el orden importa y tiene que mantenerse en la lectura.</p>
        <div className="demo demoHero demoHeroTall"><Demo /></div>
      </div>
      <div className="tokGroup">
        <h2>Interacción con teclado</h2>
        <p className="typeDesc a11yText">Ni la lista ni sus ítems reciben foco: no están en el orden de Tab. Si en el futuro un ítem se vuelve clicable (por ejemplo, para abrir el detalle), cada ítem tendría que ser un botón o un link, con foco visible.</p>
        <DocGrid
          columns={[
            { key: 'a', label: 'Elemento', width: 240 },
            { key: 'b', label: 'Orden de Tab' },
          ]}
          rows={[{ a: 'Activity list y Activity item', b: 'No aplica (no están en la secuencia de Tab)' }]}
        />
      </div>
      <div className="tokGroup">
        <h2>Orden de lectura</h2>
        <ul className="typeList">
          <li>El lector de pantalla recorre los ítems en el orden del DOM, de arriba hacia abajo, y de cada uno lee iniciales, nombre, hora y descripción.</li>
          <li>Los ítems más nuevos van primero, así que el orden visual y el de lectura coinciden.</li>
          <li>Hoy la lista no se marca como lista: el lector no anuncia “lista de N elementos” ni permite saltar entre ítems con los atajos de lista.</li>
        </ul>
      </div>
      <div className="tokGroup">
        <h2>Contraste</h2>
        <p className="typeDesc a11yText">El texto de cada ítem es el del Activity item, con sus mismos valores: el nombre cumple 4.5:1 con holgura, la hora y la descripción cumplen sobre blanco pero no sobre el fondo del hover (4.27:1), y varios colores de avatar no alcanzan 4.5:1 con las iniciales blancas. La tabla completa está en <a href="#/components/activity-item">Activity item → Accessibility</a>.</p>
        <p className="typeDesc a11yText">Los bordes de la lista son separadores decorativos: la información no depende de verlos, así que no necesitan el mínimo de 3:1 que sí se pide a los bordes de un control.</p>
      </div>
      <div className="tokGroup">
        <h2>Otros</h2>
        <ul className="typeList">
          <li>La transición del fondo en hover se desactiva con <code>prefers-reduced-motion</code>.</li>
        </ul>
      </div>
      <div className="tokGroup">
        <h2>Pendientes</h2>
        <ul className="typeList">
          <li>Marcar la lista con <code>&lt;ul&gt;</code> y cada ítem con <code>&lt;li&gt;</code>, para que el lector anuncie la cantidad de elementos.</li>
          <li>Darle a la lista un nombre accesible (por ejemplo <code>aria-label="Actividad reciente"</code>) o ponerla bajo un título que la nombre.</li>
          <li>Si la lista se actualiza sola mientras se mira, decidir si los eventos nuevos se anuncian (<code>aria-live="polite"</code>) o no, para no interrumpir con cada cambio.</li>
        </ul>
      </div>
    </>
  );
}

export default function ActivityListPage() {
  const [tab, setTab] = useState('spec');
  return (
    <section className="tokSection docPage">
      <h1>Activity list</h1>
      <Tabs items={TABS} value={tab} onChange={setTab} />
      <div style={{ marginTop: 'var(--spacing-lg)' }} data-panel={tab}>
        {tab === 'spec' && (
          <>
            <div className="tokGroup">
              <h2>Descripción</h2>
              <p className="typeDesc">{DESCRIPTION}</p>
              <div className="demo demoHero demoHeroTall"><Demo /></div>
            </div>
            {SPEC_SECTIONS.map((t) => (
              <div key={t} className="tokGroup">
                <h2>{t}</h2>
                {PENDING.includes(t) && <Pending />}
                {t === 'Componentes relacionados' && <UsedComponents />}
                {t === 'Anatomía' && <AnatomyBox />}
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
