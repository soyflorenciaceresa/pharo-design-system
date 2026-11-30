// Biblioteca de íconos, organizada por categoría (referencia: eBay Playbook → Icon library).
// Por ahora cada categoría muestra una fila de contenedores vacíos: los íconos se van a ir sumando.
const CATEGORIES = [
  { title: 'Module', description: 'Íconos identificatorios de cada módulo.' },
  { title: 'Actions' },
  { title: 'Navigation' },
  { title: 'Notifications' },
  { title: 'Feedback & Status' },
  { title: 'Files & Documents' },
  { title: 'Data & Objects' },
  { title: 'System & Settings' },
];

// Los íconos de cada módulo (los que usa en su sidebar) van al final, después de las categorías generales.
// Para sumar otro módulo, agregarlo a esta lista.
const MODULES = [
  { title: 'Ports', description: 'Íconos que utiliza el módulo Ports en el sidebar.' },
];

const TILES_PER_ROW = 6;

export default function IconPage() {
  return (
    <section className="tokSection docPage">
      <h1>Icon</h1>
      <p className="homeDesc">Define los criterios de uso de los iconos del sistema para representar acciones, estados y conceptos de forma clara, consistente y reconocible en las interfaces de Pharo.</p>
      <div className="homeDivider" role="separator" />
      {[...CATEGORIES, ...MODULES].map((c) => (
        <div key={c.title} className="tokGroup">
          <h2>{c.title}</h2>
          {c.description && <p className="typeDesc">{c.description}</p>}
          <div className="iconSlots">
            {Array.from({ length: TILES_PER_ROW }, (_, i) => (
              <div key={i} className="iconItem">
                <div className="iconSlot" />
                {/* Lorem ipsum: acá va el nombre del ícono cuando esté definido. */}
                <span className="iconItemName">Lorem ipsum</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
