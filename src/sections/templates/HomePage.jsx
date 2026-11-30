import { useState } from 'react';
import Tabs from '@kit/components/Tabs/Tabs.jsx';
import MainHome from '@examples/modules/Main/Home/Home.jsx';
import OperacionesHome from '@examples/modules/Operaciones/Home/Home.jsx';
import ScreenFrame from '../../lib/ScreenFrame.jsx';
import ResourcesGrid from '../components/button/ResourcesGrid.jsx';

const SCREENS = [
  {
    id: 'main',
    title: 'Home de Main',
    Screen: MainHome,
    description: 'Pantalla raíz de la app (ruta /). Main no es un módulo de negocio: es el selector de módulos. Reúne los accesos rápidos del usuario, los módulos habilitados para la empresa activa y la actividad reciente.',
    when: [
      'Es la primera pantalla después de entrar: desde acá se abre cada módulo, en una pestaña nueva.',
      'Solo existe una: no se usa para ningún módulo de negocio (esos usan la Home de módulo).',
    ],
    zones: [
      ['Sidebar de Main', (p) => p.sidebar, 'Navegación de Main (Administración, Configuración, Datos maestros, Integraciones, Sistema), selector de empresa y menú de usuario.'],
      ['Top bar', (p) => p.topbar, 'Buscador (lleva al asistente de IA) y selector de idioma.'],
      ['Acceso rápido', (p) => p.sections[0], 'Fila con scroll horizontal de Card Quick Access; sin favoritos muestra un Alert de bienvenida.'],
      ['Módulos', (p) => p.sections[1], 'Grilla de Card Module de ancho fijo (hasta 3 filas) con Pagination; en una empresa nueva, Module Access Card con checkbox.'],
      ['Actividad reciente', (p) => p.sections[2], 'Activity list a la derecha (302px); en una empresa nueva, un Empty state.'],
    ],
    related: [
      ['Sidebar', 'components/sidebar', 'navegación de Main, selector de empresa y menú de usuario.'],
      ['Top bar', 'components/top-bar', 'buscador y selector de idioma.'],
      ['Page header', null, 'título y subtítulo de cada sección (tipo Home).'],
      ['Card Quick Access', 'components/card/quick-access', 'accesos rápidos, dentro de un Horizontal scroller.'],
      ['Horizontal scroller', null, 'fila de accesos rápidos con scroll horizontal.'],
      ['Alert', 'components/alert/overview', 'bienvenida cuando no hay favoritos o la empresa es nueva.'],
      ['Card Module', 'components/card/module', 'un módulo habilitado por card.'],
      ['Module access card', null, 'elegir módulos en una empresa nueva.'],
      ['Pagination', null, 'páginas de la grilla de módulos.'],
      ['Activity list', 'patterns/activity-list', 'actividad reciente.'],
      ['Empty state', 'patterns/empty-state', 'actividad reciente de una empresa sin datos.'],
    ],
    resource: 'examples/modules/Main/Home/Home.jsx',
  },
  {
    id: 'module',
    title: 'Home de módulo',
    Screen: OperacionesHome,
    description: 'Pantalla de inicio de cada módulo de negocio (por ejemplo Ports, ruta /operaciones). Siempre se arma con el template LayoutHomeModule, que recibe el sidebar del módulo y los datos por props. Todos los módulos comparten esta estructura.',
    when: [
      'Para la pantalla de inicio de cualquier módulo de negocio: nunca se compone LayoutBase directo con secciones propias.',
      'Cambia el contenido (sidebar, métricas, accesos, actividad), no el diseño.',
    ],
    zones: [
      ['Sidebar del módulo', (p) => p.sidebar, 'Isotipo, logotipo, grupos de Maestros y Procesos propios del módulo.'],
      ['Top bar', (p) => p.topbar, 'Igual que en Main.'],
      ['Métricas', (p) => p.metrics, 'Fila de Card Metric de ancho fluido: cada una con valor, tendencia y mini gráfico.'],
      ['Acceso rápido', (p) => p.sections[0], 'Grilla de Card Quick Access con los maestros y procesos marcados como favoritos.'],
      ['Actividad reciente', (p) => p.sections[1], 'Activity list a la derecha (302px) con las últimas acciones del equipo.'],
    ],
    related: [
      ['Sidebar', 'components/sidebar', 'navegación propia del módulo (Maestros y Procesos).'],
      ['Top bar', 'components/top-bar', 'buscador y selector de idioma.'],
      ['Page header', null, 'título y subtítulo de cada sección (tipo Home).'],
      ['Card Metric', 'components/card/metric', 'una por indicador de la fila de métricas.'],
      ['Card Quick Access', 'components/card/quick-access', 'maestros y procesos favoritos.'],
      ['Alert', 'components/alert/overview', 'bienvenida cuando la empresa es nueva.'],
      ['Activity list', 'patterns/activity-list', 'actividad reciente.'],
      ['Empty state', 'patterns/empty-state', 'actividad reciente de una empresa sin datos.'],
    ],
    resource: 'lib/templates/LayoutHomeModule/LayoutHomeModule.jsx',
  },
];

const TABS = [
  { id: 'spec', label: 'Spec' },
  { id: 'develop', label: 'Develop' },
];

export default function HomePage() {
  const [tab, setTab] = useState('spec');
  return (
    <section className="tokSection docPage">
      <h1>Home</h1>
      <Tabs items={TABS} value={tab} onChange={setTab} />
      <div style={{ marginTop: 'var(--spacing-lg)' }} data-panel={tab}>
        {tab === 'spec' && (
          <>
      <p className="typeDesc a11yText">Hay dos tipos de pantalla de inicio: la Home de Main, que es el selector de módulos, y la Home de cada módulo. Las dos comparten el esqueleto (sidebar, top bar y área de contenido) y se arman con los componentes reales del kit.</p>
      {SCREENS.map((s) => (
        <div key={s.id} className="tokGroup">
          <h2>{s.title}</h2>
          <p className="typeDesc a11yText">{s.description}</p>
          <ScreenFrame screen={{ ...s, zones: [] }} />
          <h3 className="bpTitle">Cuándo usarlo</h3>
          <ul className="typeList">
            {s.when.map((t, i) => (
              <li key={t}><span className="numMark numMarkSm">{i + 1}</span>{t}</li>
            ))}
          </ul>
          <h3 className="bpTitle">Componentes relacionados</h3>
          <ul className="typeList">
            {s.related.map(([name, to, use]) => (
              <li key={name}>{to ? <a className="statusLink" href={`#/${to}`}>{name}</a> : name} — {use}</li>
            ))}
          </ul>
        </div>
      ))}
          </>
        )}
        {tab === 'develop' && (
        <div className="tokGroup">
        <h2>Resources</h2>
        <ResourcesGrid rows={SCREENS.map((s) => ({ type: 'Implementación', label: s.title, href: `https://github.com/soyflorenciaceresa/pharo-design-system/blob/main/${s.resource}`, status: 'Disponible' }))} />
      </div>
        )}
      </div>
    </section>
  );
}
