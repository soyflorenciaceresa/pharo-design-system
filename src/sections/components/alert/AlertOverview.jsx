import AlertPreview, { ALERT_TYPES, alertLabel } from './AlertPreview.jsx';

// Tipos de Alert según dónde se usa.
const TIPOS = [
  {
    name: 'Page',
    placement: 'page',
    desc: 'Mensaje destacado para condiciones de alta prioridad que afectan lo que la persona puede hacer en el producto o en una página puntual, como restricciones, problemas que bloquean o acciones urgentes.',
  },
  {
    name: 'Section',
    placement: 'section',
    desc: 'Mensaje acotado a una sola área de la página, para condiciones que afectan solo a esa sección, como errores de validación de un formulario o un problema en un bloque de datos.',
  },
  {
    name: 'Inline',
    placement: 'inline',
    desc: 'Mensaje asociado a un único elemento, como un campo o una fila, para dar una guía puntual, un recordatorio o una validación junto a lo que describe.',
  },
];

export default function AlertOverview() {
  return (
    <section className="tokSection docPage">
      <h1>Overview</h1>
      <p className="homeDesc">Mensaje contextual que informa un resultado o un estado sin interrumpir lo que la persona está haciendo.</p>
      <div className="homeDivider" role="separator" />
      <div className="tokGroup">
        <h2>Tipos</h2>
        <div className="demo demoHero demoHeroTall">
          <div className="alStack">
            {TIPOS.map((t, i) => (
              <div key={t.name} className="alRow">
                <AlertPreview type="info" placement={t.placement} />
                <span className="numMark">{i + 1}</span>
              </div>
            ))}
          </div>
        </div>
        <ul className="typeList">
          {TIPOS.map((t, i) => (
            <li key={t.name}><span className="numMark numMarkSm">{i + 1}</span>{t.name}</li>
          ))}
        </ul>
      </div>
      <div className="tokGroup">
        <h2>Niveles</h2>
        <div className="alLevels">
          {TIPOS.map((t) => (
            <div key={t.name} className="alLevel">
              <h3 className="alLevelTitle">{t.name}</h3>
              <p className="typeDesc a11yText">{t.desc}</p>
              <div className="demo demoHero demoHeroTall" aria-label={`Ejemplo visual de ${t.name} (pendiente)`} />
            </div>
          ))}
        </div>
      </div>
      <div className="tokGroup">
        <h2>Semántica</h2>
        <div className="demo demoHero demoHeroTall">
          <div className="alStack">
            {ALERT_TYPES.map((t, i) => (
              <div key={t} className="alRow">
                <AlertPreview type={t} />
                <span className="numMark">{i + 1}</span>
              </div>
            ))}
          </div>
        </div>
        <ul className="typeList">
          {ALERT_TYPES.map((t, i) => (
            <li key={t}><span className="numMark numMarkSm">{i + 1}</span>{alertLabel(t)}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
