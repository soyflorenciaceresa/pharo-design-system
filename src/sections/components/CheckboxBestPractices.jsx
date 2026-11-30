import Checkbox from '@kit/components/Checkbox/Checkbox.jsx';
import { Icon } from '@kit/icons/icons.jsx';
import Pair from '../../lib/BestPracticePair.jsx';

const noop = () => {};
// Lista vertical de checkboxes (en el kit siempre van en vertical).
const List = ({ title, items }) => (
  <div className="bpCard">
    {title && <strong className="bpCardTitle">{title}</strong>}
    <div className="bpList">
      {items.map(([label, checked, extra]) => (
        <div key={label} className="bpListRow">
          <Checkbox label={label} checked={checked} onChange={noop} />
          {extra}
        </div>
      ))}
    </div>
  </div>
);

export default function CheckboxBestPractices() {
  return (
    <>
      <Pair
        title="Selección"
        good={<List title="Filtrar por color" items={[['Negro', false], ['Blanco', true], ['Amarillo', true]]} />}
        bad={<List title="Elegir el tema de la app" items={[['Claro', false], ['Oscuro', true], ['Del sistema', false]]} />}
        goodText="Usá checkboxes cuando se pueden elegir varias opciones a la vez."
        badText="No uses checkboxes cuando solo se puede elegir una opción: ahí corresponde un selector de opción única."
      />
      <Pair
        title="Uso"
        good={<List items={[['Acepto los términos y condiciones', true]]} />}
        bad={<List items={[['Darme de baja del boletín mensual', true]]} />}
        goodText="Marcar el checkbox debe ser una acción positiva: activar o aceptar algo."
        badText="No mezcles la redacción ni uses el checkbox para darse de baja: tildarlo no debería quitar algo."
      />
      <Pair
        title="Etiquetas"
        good={<List items={[['¿Mantener la sesión iniciada?', true]]} />}
        bad={
          <div className="bpTipWrap">
            <List items={[['Acepto los términos y condiciones', true]]} />
            <span className="bpTip">Tildar esta casilla indica que aceptás</span>
          </div>
        }
        goodText="Aprovechá el comportamiento nativo: al hacer clic en la etiqueta se marca el checkbox."
        badText="No agregues interacción extra a la etiqueta, como un tooltip: choca con el comportamiento nativo del navegador."
      />
      <Pair
        title="Responsabilidad única"
        good={<List title="Filtrar por color" items={[['Negro', false], ['Blanco', true], ['Amarillo', true]]} />}
        bad={
          <List
            title="Elegir categorías de la tienda"
            items={[
              ['Repuestos y accesorios · 500', true, <Icon key="a" name="bi-chevron-right" size={16} />],
              ['Moda · 10', false, <Icon key="b" name="bi-chevron-right" size={16} />],
              ['Hogar y jardín · 2', false, <Icon key="c" name="bi-chevron-right" size={16} />],
            ]}
          />
        }
        goodText="Usá el checkbox solo para elegir varias opciones, sin otros comportamientos ni controles anidados."
        badText="No le sumes comportamientos al checkbox, como expandir o contraer: cada control debe hacer una sola cosa."
      />
      <Pair
        title="Checkbox único"
        good={<List items={[['¿Mantener la sesión iniciada?', true]]} />}
        bad={<List items={[['Detectar el país automáticamente', true]]} />}
        goodText="Un checkbox único es para una elección que normalmente se envía antes de que algo cambie, como en un formulario."
        badText="No lo uses para activar algo o aplicar un cambio al instante: para eso corresponde un interruptor (switch)."
      />
    </>
  );
}
