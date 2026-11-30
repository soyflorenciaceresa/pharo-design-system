import SectionOverview from '../../lib/SectionOverview.jsx';

export default function TemplatesOverview(props) {
  return (
    <SectionOverview
      {...props}
      sectionId="templates"
      accent="indigo"
      description="Los templates son estructuras de pantalla reutilizables que definen la distribución del contenido y la navegación. Establecen una base consistente para organizar la información y construir nuevas interfaces de forma eficiente."
    />
  );
}
