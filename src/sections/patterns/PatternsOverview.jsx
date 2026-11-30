import SectionOverview from '../../lib/SectionOverview.jsx';

export default function PatternsOverview(props) {
  return (
    <SectionOverview
      {...props}
      sectionId="patterns"
      accent="green"
      description="Los patterns son soluciones de diseño que combinan componentes para resolver situaciones de uso recurrentes. Definen cómo se organizan y se relacionan los elementos de la interfaz para ofrecer experiencias consistentes y facilitar la resolución de problemas comunes."
    />
  );
}
