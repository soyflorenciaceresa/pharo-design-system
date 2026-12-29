import CardModule from '@kit/components/CardModule/CardModule.jsx';
import CardQuickAccess from '@kit/components/CardQuickAccess/CardQuickAccess.jsx';
import CardMetric from '@kit/components/CardMetric/CardMetric.jsx';

// Los tres tipos de card del Figma (Card Module 857:168, Card Quick Access 858:128, Card Metric 860:42),
// con el contenido de ejemplo de cada uno. Anchos: el de cada card en Figma.
const TYPES = [
  { name: 'Card Module', width: 174, node: <CardModule title="Ports" description="Gestión de operaciones portuarias" /> },
  { name: 'Card Quick Access', width: 169, node: <CardQuickAccess title="Mapa de calor" subtitle="Ports" /> },
  {
    name: 'Card Metric',
    width: 200,
    node: <CardMetric label="Recepciones activas" value={47} trendLabel="+8 vs ayer" trendDirection="up" data={[20, 24, 21, 30, 27, 36, 32]} />,
  },
];

export default function CardOverview() {
  return (
    <section className="tokSection docPage">
      <h1>Overview</h1>
      <p className="homeDesc">La card agrupa información relacionada en un contenedor, para leerla o acceder a ella de un vistazo.</p>
      <div className="homeDivider" role="separator" />
      <div className="tokGroup">
        <h2>Tipos</h2>
        <div className="demo demoHero demoHeroTall cardTypes">
          {TYPES.map((t, i) => (
            <div key={t.name} className="heroItem" style={{ width: t.width }}>
              {t.node}
              <span className="numMark">{i + 1}</span>
            </div>
          ))}
        </div>
        <ul className="typeList">
          {TYPES.map((t, i) => (
            <li key={t.name}><span className="numMark numMarkSm">{i + 1}</span>{t.name}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
