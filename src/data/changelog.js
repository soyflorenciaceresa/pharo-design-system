// Historial de versiones publicadas del sistema, de la más nueva a la más vieja. Es un registro de lo ya
// publicado, no una lista de pendientes. El historial real empieza en 2027: hasta entonces `RELEASES` está vacío y la
// página muestra `EXAMPLE_RELEASES`, un ejemplo de referencia. Para sumar una versión: agregar un objeto arriba de `RELEASES`.
//  - version: versionado semántico — major (compatibilidad), minor (componentes o funciones nuevas), patch (correcciones).
//  - date: 'AAAA-MM-DD'. La página agrupa las versiones por año.
//  - changes: por categoría, una lista de `{ text, to? }` (`to` = id de la página afectada, para enlazarla).
export const CATEGORIES = {
  added: { label: 'Added', subtitle: 'Nuevos elementos', badge: 'success' },
  updated: { label: 'Updated', subtitle: 'Actualizaciones', badge: 'info' },
  fixed: { label: 'Fixed', subtitle: 'Correcciones', badge: 'neutral' },
  deprecated: { label: 'Deprecated', subtitle: 'Elementos obsoletos', badge: 'error' },
};

export const RELEASES = [];

// Solo de referencia (no son cambios reales): muestra cómo se ve la página cuando hay versiones publicadas.
export const EXAMPLE_RELEASES = [
  {
    version: '1.2.0',
    date: '2027-03-26',
    changes: {
      added: [
        { text: 'Se incorporó el componente Tooltip.' },
        { text: 'Se agregó documentación de uso para Dialog.' },
      ],
      fixed: [
        { text: 'Se corrigió el color del foco en Checkbox.' },
      ],
    },
  },
  {
    version: '1.1.0',
    date: '2027-02-12',
    changes: {
      updated: [
        { text: 'Se actualizaron los tokens de color.' },
        { text: 'Se mejoraron las especificaciones de Button.' },
      ],
      deprecated: [
        { text: 'Se desaconseja el uso de color/gray/900 para texto; usar color/ink/900.' },
      ],
    },
  },
  {
    version: '1.0.0',
    date: '2027-01-11',
    changes: {
      added: [
        { text: 'Publicación inicial del Design System.' },
        { text: 'Incorporación de Foundations y componentes principales.' },
      ],
    },
  },
];
