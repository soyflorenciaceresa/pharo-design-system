import { useEffect, useRef, useState } from 'react';
import EmptyState from '@kit/components/EmptyState/EmptyState.jsx';
import Button from '@kit/components/Button/Button.jsx';
import Tabs from '@kit/components/Tabs/Tabs.jsx';
import AnatMark from '../../lib/AnatMark.jsx';
import ResourcesGrid from '../components/button/ResourcesGrid.jsx';
import Pending from '../../lib/Pending.jsx';

const TABS = [
  { id: 'spec', label: 'Spec' },
  { id: 'develop', label: 'Develop' },
  { id: 'accessibility', label: 'Accessibility' },
];

const DESCRIPTION =
  'Patrón para las pantallas o secciones que no tienen contenido para mostrar. Explica por qué el espacio está vacío y, cuando corresponde, propone un único siguiente paso.';

const noop = () => {};

// Tres tipos de uso: el ejemplo real de cada uno.
const TYPES = [
  {
    name: 'Primer uso',
    desc: 'Todavía no se creó contenido. Educa y anima a dar el primer paso.',
    props: { title: 'Todavía no cargaste buques', description: 'Cuando cargues el primero, lo vas a ver listado acá.', icon: 'icon-buques', action: { label: 'Nuevo buque', onClick: noop } },
  },
  {
    name: 'Vaciado por la persona',
    desc: 'La persona eliminó todo a propósito. Se reconoce sin sugerir que hubo un error.',
    props: { title: 'Ya no tenés pendientes', description: 'Completaste todas las tareas de la lista.', icon: 'icon-history' },
  },
  {
    name: 'Sin resultados',
    desc: 'Una búsqueda o un filtro no devolvió nada. Explica por qué y ofrece un siguiente paso.',
    props: { title: 'No encontramos resultados', description: 'Probá con otros términos o quitá algún filtro.', icon: 'bi-search', action: { label: 'Limpiar filtros', onClick: noop } },
  },
];

function TypesBox() {
  return (
    <>
      <div className="demo demoHero demoHeroTall esRow">
        {TYPES.map((t, i) => (
          <div key={t.name} className="heroItem esItem">
            <EmptyState {...t.props} />
            <span className="numMark">{i + 1}</span>
          </div>
        ))}
      </div>
      <ul className="typeList">
        {TYPES.map((t, i) => (
          <li key={t.name}><span className="numMark numMarkSm">{i + 1}</span><span><strong>{t.name}.</strong> {t.desc}</span></li>
        ))}
      </ul>
    </>
  );
}

// Dos presentaciones: card (la tarjeta completa) e inline (solo texto, para módulos chicos).
const LAYOUTS = [
  { name: 'Card', desc: 'Tarjeta centrada con ícono, título, descripción y acción. Para una pantalla o una sección completa.', node: <EmptyState title="Todavía no hay actividad" description="Cuando empieces a trabajar, vas a ver acá tus últimas acciones." action={{ label: 'Empezar', onClick: noop }} /> },
  { name: 'Inline', desc: 'Solo texto, alineado a la izquierda y sin ícono ni card. Para módulos chicos o áreas junto a otro contenido destacado.', node: <EmptyState variant="inline" title="Todavía no hay actividad" description="Cuando empieces a trabajar, vas a ver acá tus últimas acciones." action={{ label: 'Empezar', onClick: noop }} /> },
];

function LayoutsBox() {
  return (
    <>
      <div className="demo demoHero demoHeroTall esRow">
        {LAYOUTS.map((l, i) => (
          <div key={l.name} className="heroItem esItem">
            {l.node}
            <span className="numMark">{i + 1}</span>
          </div>
        ))}
      </div>
      <ul className="typeList">
        {LAYOUTS.map((l, i) => (
          <li key={l.name}><span className="numMark numMarkSm">{i + 1}</span><span><strong>{l.name}.</strong> {l.desc}</span></li>
        ))}
      </ul>
    </>
  );
}

const PARTS = ['Ícono (opcional)', 'Título', 'Descripción', 'Acción (opcional)'];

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
    // Límites del texto (no de su caja, que ocupa todo el ancho de la card): así la línea guía llega hasta las letras.
    const text = (sel) => {
      const range = document.createRange();
      range.selectNodeContents(st.querySelector(sel));
      const r = range.getBoundingClientRect();
      return { x: r.left - o.left, y: r.top - o.top, w: r.width, h: r.height };
    };
    setG({ titleText: text('[class*="_title_"]'), descText: text('[class*="_description_"]'), card: rel('[class*="_card_"]'), icon: rel('[class*="_iconBadge_"]'), title: rel('[class*="_title_"]'), desc: rel('[class*="_description_"]'), btn: rel('button') });
  }, []);
  return (
    <>
      <div className="demo demoHero anatomyFig">
        <figure className="anatCol">
          <div className="anatStage esStage" ref={stage}>
            <EmptyState title="Todavía no hay actividad" description="Cuando empieces a trabajar, vas a ver acá tus últimas acciones." action={{ label: 'Empezar', onClick: noop }} />
            {g && (
              <>
                <AnatMark n={1} side="top" left={g.icon.x + g.icon.w / 2} top={g.card.y - 36} line={g.icon.y - g.card.y + 8} />
                <AnatMark n={2} side="right" top={g.titleText.y + g.titleText.h / 2} left={g.titleText.x + g.titleText.w + 6} line={g.card.x + g.card.w + 16 - (g.titleText.x + g.titleText.w + 6)} />
                <AnatMark n={3} side="right" top={g.descText.y + g.descText.h / 2} left={g.descText.x + g.descText.w + 6} line={g.card.x + g.card.w + 16 - (g.descText.x + g.descText.w + 6)} />
                <AnatMark n={4} side="bottom" left={g.btn.x + g.btn.w / 2} top={g.btn.y + g.btn.h} line={g.card.y + g.card.h + 8 - (g.btn.y + g.btn.h)} />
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

function RelatedBox() {
  return (
    <>
      <div className="demo demoHero demoHeroTall accItems">
        <div className="heroItem accItem"><Button onClick={noop}>Empezar</Button><span className="numMark">1</span></div>
      </div>
      <ul className="typeList">
        <li><span className="numMark numMarkSm">1</span><span><a className="statusLink" href="#/components/button/primary">Button (Primary)</a> — la acción opcional del estado vacío. Una sola, con un texto de 2 a 4 palabras del tipo verbo + sustantivo.</span></li>
      </ul>
    </>
  );
}

const RESOURCES = [
  { type: 'Figma', label: 'Abrir en Figma', href: 'https://www.figma.com/design/bFoFYecHLZcuMroxIg8ZJI/Pharo-Design-System?node-id=788-7', status: 'Disponible' },
  { type: 'Implementación', label: 'Ver en GitHub', href: 'https://github.com/soyflorenciaceresa/pharo-design-system/blob/main/lib/components/EmptyState/EmptyState.jsx', status: 'Disponible' },
];

// Las secciones sin información (buenas prácticas) quedan solo con el título.
const SPEC_SECTIONS = ['Cuándo usarlo', 'Tipos', 'Presentación', 'Anatomía', 'Contenido', 'Buenas prácticas', 'Componentes relacionados'];
// Secciones que todavía no están documentadas: muestran un aviso en lugar de quedar con el título solo.
const PENDING = ['Buenas prácticas'];

export default function EmptyStatePage() {
  const [tab, setTab] = useState('spec');
  return (
    <section className="tokSection docPage">
      <h1>Empty state</h1>
      <Tabs items={TABS} value={tab} onChange={setTab} />
      <div style={{ marginTop: 'var(--spacing-lg)' }} data-panel={tab}>
        {tab === 'spec' && (
          <>
            <div className="tokGroup">
              <h2>Descripción</h2>
              <p className="typeDesc a11yText">{DESCRIPTION}</p>
              <div className="demo demoHero demoHeroTall">
                <div className="esBox"><EmptyState title="Todavía no hay actividad" description="Cuando empieces a trabajar, vas a ver acá tus últimas acciones." action={{ label: 'Empezar', onClick: noop }} /></div>
              </div>
            </div>
            {SPEC_SECTIONS.map((t) => (
              <div key={t} className="tokGroup">
                <h2>{t}</h2>
                {PENDING.includes(t) && <Pending />}
                {t === 'Cuándo usarlo' && (
                  <>
                    <ul className="typeList">
                      {[
                        'La primera vez que se entra a una pantalla o flujo.',
                        'La persona eliminó todo el contenido.',
                        'Una búsqueda, un filtro o una consulta no devolvió resultados.',
                        'Los datos no están disponibles o ya no existen.',
                      ].map((text, i) => (
                        <li key={text}><span className="numMark numMarkSm">{i + 1}</span>{text}</li>
                      ))}
                    </ul>
                    <p className="typeDesc a11yText">No lo uses cuando hubo un error: un error no es un estado vacío y necesita su propio mensaje (por ejemplo, un Alert de tipo error). Tampoco sumes un estado vacío a un componente que ya trae el suyo.</p>
                  </>
                )}
                {t === 'Tipos' && <TypesBox />}
                {t === 'Presentación' && <LayoutsBox />}
                {t === 'Anatomía' && <AnatomyBox />}
                {t === 'Contenido' && (
                  <ul className="typeList">
                    <li><strong>Título:</strong> explica por qué el espacio está vacío. Corto (de 40 a 60 caracteres como referencia), sin punto final.</li>
                    <li><strong>Descripción:</strong> una oración que agrega contexto o el siguiente paso, sin repetir el título (de 120 a 180 caracteres como referencia).</li>
                    <li><strong>Acción:</strong> una sola, de 2 a 4 palabras con la forma verbo + sustantivo (“Nuevo buque”, “Limpiar filtros”).</li>
                    <li><strong>Tono:</strong> de apoyo y claro. Evitá pedir disculpas en exceso, culpar a la persona o escribir textos vagos como “Uy, no hay nada”.</li>
                  </ul>
                )}
                {t === 'Componentes relacionados' && <RelatedBox />}
              </div>
            ))}
          </>
        )}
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
