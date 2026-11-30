import { Icon } from '../../icons/icons.jsx';
import Button from '../Button/Button.jsx';
import styles from './EmptyState.module.css';

// Estado vacío (Figma: página *Empty State*, componente `Empty State`, 788:7):
// se muestra EN LUGAR del contenido de una sección que todavía no tiene datos
// (ej. "Actividad reciente" en una empresa nueva). Card centrada con badge de
// ícono (fondo `color/info/subtle`, trazo índigo), título y texto de apoyo. Para avisos de contexto que conviven
// con el contenido existente, usar `Alert`.
//
// Agregado sin frame de Figma (pendiente de validar con diseño):
// - `action`: botón principal opcional, `{ label, ...propsDeButton }` (mismas props que Button).
//   Una sola acción: la regla es que el estado vacío proponga un único siguiente paso.
// - `variant="inline"`: versión de solo texto, alineada a la izquierda y sin card ni ícono, para módulos chicos.
// - `icon={null}`: oculta el ícono en la variante card.
export default function EmptyState({
  icon = 'icon-history',
  title = 'Todavía no hay actividad',
  description = 'Cuando empieces a trabajar en Pharo, vas a encontrar acá un resumen de tus últimas acciones.',
  action,
  variant = 'card',
  className,
}) {
  const inline = variant === 'inline';
  const { label, ...actionProps } = action || {};
  return (
    <div className={[styles.card, inline && styles.inline, className].filter(Boolean).join(' ')}>
      {!inline && icon && (
        <span className={styles.iconBadge}>
          <Icon name={icon} size={20} aria-hidden="true" />
        </span>
      )}
      <div className={styles.text}>
        <p className={styles.title}>{title}</p>
        <p className={styles.description}>{description}</p>
      </div>
      {action && label && <Button {...actionProps}>{label}</Button>}
    </div>
  );
}
