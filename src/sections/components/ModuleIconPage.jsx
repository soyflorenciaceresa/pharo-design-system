import { useEffect, useRef, useState } from 'react';
import Tabs from '@kit/components/Tabs/Tabs.jsx';
import ModuleIcon from '@kit/components/ModuleIcon/ModuleIcon.jsx';
import { ALL_MODULES } from '@examples/config/modules.js';
import DocGrid from '../../lib/DocGrid.jsx';
import AnatMark from '../../lib/AnatMark.jsx';
import MeasureStage from '../../lib/MeasureStage.jsx';
import ResourcesGrid from './button/ResourcesGrid.jsx';
import TokenValue from './button/TokenValue.jsx';
import Pending from '../../lib/Pending.jsx';

const TABS = [
  { id: 'spec', label: 'Spec' },
  { id: 'develop', label: 'Develop' },
  { id: 'accessibility', label: 'Accessibility' },
];

const DESCRIPTION =
  'Ícono que identifica a un módulo del sistema: un cuadrado redondeado con el ícono del módulo en su color, sobre un fondo suave del mismo tono. Se usa para reconocer cada módulo en el Sidebar y en las cards.';

const ACCENTS = ['blue', 'violet', 'green', 'amber', 'red', 'cyan', 'pink', 'indigo', 'neutral'];

// Tokens de color de cada acento: [ícono, fondo]. Blue y neutral usan tokens propios.
const ACCENT_TOKENS = {
  blue: ['--color-primary-default', '--color-primary-disabled'],
  neutral: ['--color-text-secondary', '--color-surface-selected'],
  ...Object.fromEntries(ACCENTS.slice(1, 8).map((a) => [a, [`--color-accent-${a}`, `--color-accent-${a}-subtle`]])),
};

function NumberedBox({ items }) {
  return (
    <>
      <div className="demo demoHero demoHeroTall miItems">
        {items.map((it, i) => (
          <div key={it.name} className="heroItem">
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

const SIZES = [
  { name: 'Chico (28 px): isotipo del Sidebar', node: <ModuleIcon icon="icon-gear" accent="violet" size="sm" /> },
  { name: 'Mediano (36 px): cards (por defecto)', node: <ModuleIcon icon="icon-gear" accent="violet" size="md" /> },
];

const PARTS = ['Contenedor (fondo suave del color)', 'Ícono (color del módulo)'];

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
    setG({ box: rel(st.querySelector('[class*="_moduleIcon_"]')), icon: rel(st.querySelector('svg')) });
  }, []);
  return (
    <>
      <div className="demo demoHero anatomyFig">
        <figure className="anatCol">
          <div className="anatStage miAnat" ref={stage}>
            <div className="miZoom"><ModuleIcon icon="icon-gear" accent="violet" /></div>
            {g && (
              <>
                <AnatMark n={1} side="top" left={g.box.x + g.box.w / 2} top={g.box.y - 44} line={20} />
                <AnatMark n={2} side="bottom" left={g.icon.x + g.icon.w / 2} top={g.box.y + g.box.h + 6} line={20} />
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

function MeasureBox() {
  return (
    <MeasureStage
      zoom={4}
      build={(w, { rel, box, tag }) => {
        const c = rel(w.querySelector('[class*="_moduleIcon_"]'));
        const i = rel(w.querySelector('svg'));
        return [
          box(c, 'cotaBtn', { borderRadius: 32 }),
          box(i),
          tag('36 × 36', c.x + c.w / 2, c.y - 28, 'center'),
          tag('ícono 16', c.x + c.w + 14, c.y + c.h / 2 - 10),
          tag('radio 8', c.x, c.y + c.h + 10),
        ];
      }}
    >
      <ModuleIcon icon="icon-gear" accent="violet" />
    </MeasureStage>
  );
}

const TOKENS = [
  ['--color-accent-<color>', 'Ícono, para violeta, verde, ámbar, rojo, cian, rosa e índigo', 'color'],
  ['--color-accent-<color>-subtle', 'Fondo, para los mismos siete colores', 'color'],
  ['--color-primary-default', 'Ícono del acento azul', 'color'],
  ['--color-primary-disabled', 'Fondo del acento azul', 'color'],
  ['--color-text-secondary', 'Ícono del acento neutro', 'color'],
  ['--color-surface-selected', 'Fondo del acento neutro', 'color'],
  ['--radius-md', 'Esquinas', 'size'],
];

const MODULE_ROWS = ALL_MODULES.map((m) => ({ id: m.id, title: m.title, icon: m.icon, accent: m.accent }));

function ModulesGrid() {
  return (
    <DocGrid
      columns={[
        { key: 'title', label: 'Módulo', width: 220 },
        {
          key: 'tokens',
          label: 'Tokens de color',
          render: (r) => (
            <div className="miTokens">
              {ACCENT_TOKENS[r.accent].map((t, k) => (
                <div key={t} className="miToken">
                  <code className="tokName">{t}</code>
                  <span className="miSwatch"><TokenValue token={t} kind="color" /></span>
                  <span className="miRole">{k === 0 ? 'ícono' : 'fondo'}</span>
                </div>
              ))}
            </div>
          ),
        },
        // Sin contenido por ahora: acá van los nombres de los íconos, que todavía no están definidos.
        { key: 'icon', label: 'Ícono', width: 160, render: () => null },
      ]}
      rows={MODULE_ROWS}
    />
  );
}

const PROPS = [
  ['icon', 'string', 'Ícono del módulo: una clave de `icons.jsx` (`bi-*` o `icon-*`); `app-window` por defecto.'],
  ['accent', '"blue" | "violet" | "green" | "amber" | "red" | "cyan" | "pink" | "indigo" | "neutral"', 'Color del módulo; `blue` por defecto. Un valor inválido cae a `blue`.'],
  ['size', '"sm" | "md"', 'Tamaño: `sm` (28 px) para el Sidebar y `md` (36 px) para las cards; `md` por defecto.'],
  ['className', 'string', 'Clase extra para el contenedor.'],
];

const USED_IN = [
  ['Sidebar', 'components/sidebar', 'isotipo del módulo en el encabezado (tamaño chico).'],
  ['Card Module', 'components/card/module', 'ícono de cada módulo, también en la variante con selección.'],
  ['Card Quick Access', 'components/card/quick-access', 'ícono del módulo al que pertenece el acceso.'],
];

const RESOURCES = [
  { type: 'Implementación', label: 'Ver en GitHub', href: 'https://github.com/soyflorenciaceresa/pharo-design-system/blob/main/lib/components/ModuleIcon/ModuleIcon.jsx', status: 'Disponible' },
];

// Las secciones sin información (buenas prácticas) quedan solo con el título.
const SPEC_SECTIONS = ['Anatomía', 'Tamaños', 'Medidas', 'Módulos', 'Buenas prácticas', 'Tokens', 'Componentes que lo usan'];
// Secciones que todavía no están documentadas: muestran un aviso en lugar de quedar con el título solo.
const PENDING = ['Buenas prácticas'];

function A11yTab() {
  return (
    <>
      <div className="tokGroup">
        <h2>Guidelines</h2>
        <p className="typeDesc a11yText">El Module icon es decorativo: no es interactivo, no recibe foco y el ícono interno se oculta al lector de pantalla. El nombre del módulo no está en el ícono, sino en el texto que lo acompaña (el título de la card o el logotipo del Sidebar). Por eso el ícono nunca debe ser lo único que identifique al módulo.</p>
        <div className="demo demoHero demoHeroTall"><ModuleIcon icon="icon-gear" accent="violet" /></div>
      </div>
      <div className="tokGroup">
        <h2>Color</h2>
        <p className="typeDesc a11yText">El color identifica al módulo pero no transmite información por sí solo: dos módulos pueden compartir color y se distinguen por su nombre y su ícono. El ícono sobre su fondo suave es un elemento gráfico decorativo, así que no se le exige el contraste mínimo de 3:1.</p>
      </div>
      <div className="tokGroup">
        <h2>Pendientes</h2>
        <ul className="typeList">
          <li>Hoy 20 de los 23 módulos usan el mismo ícono provisional (<code>app-window</code>) y se distinguen solo por el color, que es justo lo que no alcanza para identificarlos. Hay que definir un ícono propio para cada uno.</li>
        </ul>
      </div>
    </>
  );
}

export default function ModuleIconPage() {
  const [tab, setTab] = useState('spec');
  return (
    <section className="tokSection docPage">
      <h1>Module icon</h1>
      <Tabs items={TABS} value={tab} onChange={setTab} />
      <div style={{ marginTop: 'var(--spacing-lg)' }} data-panel={tab}>
        {tab === 'spec' && (
          <>
            <div className="tokGroup">
              <h2>Descripción</h2>
              <p className="typeDesc a11yText">{DESCRIPTION}</p>
              <div className="demo demoHero demoHeroTall"><ModuleIcon icon="icon-gear" accent="violet" /></div>
            </div>
            {SPEC_SECTIONS.map((t) => (
              <div key={t} className="tokGroup">
                <h2>{t}</h2>
                {PENDING.includes(t) && <Pending />}
                {t === 'Anatomía' && <AnatomyBox />}
                {t === 'Tamaños' && <NumberedBox items={SIZES} />}
                {t === 'Módulos' && (
                  <>
                    <p className="typeDesc a11yText">Color e ícono que tiene hoy cada módulo del sistema. La tabla sale de la configuración real de módulos del kit.</p>
                    <ModulesGrid />
                  </>
                )}
                {t === 'Medidas' && <MeasureBox />}
                {t === 'Tokens' && (
                  <DocGrid
                    columns={[
                      { key: 'token', label: 'Token', width: 300, render: (r) => <code className="tokName">{r.token}</code> },
                      { key: 'use', label: 'Uso' },
                    ]}
                    rows={TOKENS.map(([token, use]) => ({ token, use }))}
                  />
                )}
                {t === 'Componentes que lo usan' && (
                  <ul className="typeList">
                    {USED_IN.map(([name, to, use]) => (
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
                  { key: 'a', label: 'Prop', width: 160, render: (r) => <code className="tokName">{r.a}</code> },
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
