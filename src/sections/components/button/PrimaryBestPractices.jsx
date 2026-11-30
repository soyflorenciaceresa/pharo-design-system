import Button from '@kit/components/Button/Button.jsx';
import Pair from '../../../lib/BestPracticePair.jsx';

const col = (children) => <div className="bpBtnCol">{children}</div>;

// Las prácticas de etiqueta, desborde e ícono valen para todos los tipos de botón. Jerarquía y Color son propias del primario
// (un solo primario por pantalla, y su color azul no se cambia).
// Fila de ejemplo: un título de sección con una acción terciaria a la derecha.
const Row = ({ title, action, heading }) => (
  <div className="bpRow">
    <strong className={heading ? 'bpRowHeading' : undefined}>{title}</strong>
    <Button variant="tertiary">{action}</Button>
  </div>
);

// Tertiary: prácticas propias del botón de texto (referencia: Link button de eBay).
function TertiaryBestPractices() {
  return (
    <>
      <Pair
        title="Contenido"
        good={<Row title="Lista de seguimiento" action="Ver todo" heading />}
        bad={<Row title="Lista de seguimiento" action="Ver todos los elementos de mi lista de seguimiento" heading />}
        goodText="Usá palabras que describan a dónde lleva la acción y qué contenido se espera. Mantené la etiqueta breve."
        badText="Evitá textos largos: crean cadenas extensas y agregan detalle innecesario."
      />
      <Pair
        title="Botón o link de texto"
        good={<Row title="Envío y devoluciones" action="Calcular" heading />}
        bad={<Row title="Envío y devoluciones" action="Ver detalles de la política" heading />}
        goodText="Usá el botón terciario para acciones que no llevan a otra página, como calcular, expandir o limpiar."
        badText="Si al elegirlo cambia la URL o abre otra página, es un link de texto: la etiqueta de este ejemplo lee como navegación."
      />
    </>
  );
}

export default function ButtonBestPractices({ variant = 'primary' }) {
  if (variant === 'tertiary') return <TertiaryBestPractices />;
  const v = variant;
  const primary = variant === 'primary';
  return (
    <>
      {primary && <Pair
        title="Jerarquía"
        good={col(<><Button>Guardar</Button><Button variant="secondary">Guardar borrador</Button><Button variant="tertiary">Descartar</Button></>)}
        bad={col(<><Button>Guardar</Button><Button>Guardar borrador</Button><Button variant="tertiary">Descartar</Button></>)}
        goodText="Usá un solo botón primario por pantalla. Para las demás acciones usá botones secundarios o terciarios."
        badText="Evitá más de un botón primario en la pantalla: reduce la claridad de qué hacer a continuación."
      />}
      <Pair
        title="Contenido de la etiqueta"
        good={col(<><Button variant={v}>Actualizar datos</Button><Button variant={v}>Contactar soporte</Button></>)}
        bad={col(<><Button variant={v}>Actualizar dirección.</Button><Button variant={v}>Soporte</Button></>)}
        goodText="Las etiquetas deben usar verbos e indicar qué va a pasar al presionar el botón."
        badText="No uses adjetivos, sustantivos ni puntuación en las etiquetas."
      />
      <h3 className="bpTitle bpTitleNext">Desborde de texto</h3>
      <p className="typeDesc a11yText">Los títulos que superan el ancho del contenedor del botón se cortan al final del texto con “…”. Evitá el truncado usando títulos cortos y directos.</p>
      <div className="demo demoHero bpStage bpStageSm">
        <div className="bpBtnCol" style={{ width: 190 }}>
          <Button variant={v}>Ver más artículos del vendedor</Button>
        </div>
      </div>
      <Pair
        title="Ícono"
        good={<Button variant={v} iconStart="bi-upload">Subir</Button>}
        bad={<Button variant={v} iconStart="bi-upload" iconEnd="icon-close">Subir</Button>}
        goodText="Usá un único ícono."
        badText="No uses más de un ícono en un botón."
      />
      {primary && <Pair
        title="Color"
        good={<Button>Guardar</Button>}
        bad={<Button style={{ background: 'var(--color-text-default)', color: '#fff' }}>Guardar</Button>}
        goodText="Los botones primarios solo pueden ser azules."
        badText="No cambies el color de los botones primarios."
      />}
    </>
  );
}
