import CardModule from '@kit/components/CardModule/CardModule.jsx';

// Página Overview de una sección (Foundations, Patterns, Templates): título, descripción, línea divisoria y
// una card por cada página hija. Las cards salen solas de `SECTIONS` en App.jsx (cada hija con su `label` y su
// `description`), así que una página nueva aparece acá sin tocar esta página. `accent` es el color de la sección.
export default function SectionOverview({ sectionId, accent, description, go, sections = [] }) {
  const pages = (sections.find((s) => s.id === sectionId)?.children ?? []).filter((c) => c.id !== `${sectionId}/overview`);
  return (
    <section className="tokSection docPage">
      <h1>Overview</h1>
      <p className="homeDesc">{description}</p>
      <div className="homeDivider" role="separator" />
      <div className="homeCards">
        {pages.map((p) => (
          <CardModule key={p.id} accent={accent} title={p.label} description={p.description} onClick={() => go?.(p.id)} />
        ))}
      </div>
    </section>
  );
}
