import CardModule from '@kit/components/CardModule/CardModule.jsx';

// Las siete partes de la documentación. `to` es la pantalla a la que lleva cada card.
const PARTS = [
  { title: 'Foundations', accent: 'violet', description: 'Fundamentos visuales que definen la identidad del sistema', to: 'foundations/overview' },
  { title: 'Tokens', accent: 'amber', description: 'Decisiones de diseño representadas como valores reutilizables', to: 'tokens/overview' },
  { title: 'Components', accent: 'blue', description: 'Elementos de interfaz reutilizables, con sus estados y comportamiento.', to: 'components/overview' },
  { title: 'Patterns', accent: 'green', description: 'Combinaciones de componentes que resuelven necesidades recurrentes.', to: 'patterns' },
  { title: 'Templates', accent: 'indigo', description: 'Estructuras de pantalla reutilizables con layouts predefinidos.', to: 'templates' },
  { title: 'Developer Guide', accent: 'cyan', description: 'Guías técnicas para integrar y extender el sistema.', to: 'developer-guide' },
  { title: 'Changelog', accent: 'pink', description: 'Registro de cambios del sistema, de la más reciente a la más antigua.', to: 'changelog' },
];

export default function Overview({ go }) {
  return (
    <section className="tokSection docPage">
      <h1>Pharo Design System</h1>
      <p className="homeDesc">
        Pharo Design System reúne los fundamentos, tokens y componentes que guían el diseño y desarrollo de los productos de Pharo.
        Establece un lenguaje compartido entre diseño y desarrollo, promoviendo la coherencia, la reutilización y la eficiencia en la construcción de interfaces.
      </p>
      <div className="homeDivider" role="separator" />
      <div className="homeCards">
        {PARTS.map((p) => (
          <CardModule key={p.title} accent={p.accent} title={p.title} description={p.description} onClick={() => go?.(p.to)} />
        ))}
      </div>
    </section>
  );
}
