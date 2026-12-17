import { Icon } from '../../icons/icons.jsx';
import styles from './Chip.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

// Etiqueta compacta. Tres usos según las props:
//  · Tag (informativo, sin interacción): sin onClick ni onRemove.
//  · Selection chip / filtro: `onClick` + `selected` (aria-pressed).
//  · Removible (valor elegido de un filtro): `onRemove` (botón × propio, con aria-label `removeLabel`).
// A diferencia de Badge, que comunica un ESTADO del sistema, Chip representa un dato/filtro elegido por el usuario.
export default function Chip({ children, selected = false, onClick, onRemove, removeLabel, disabled = false, icon, className }) {
  if (children == null || children === '') return null;
  const interactive = typeof onClick === 'function';
  const Main = interactive ? 'button' : 'span';
  const mainProps = interactive ? { type: 'button', onClick, disabled, 'aria-pressed': selected } : {};
  return (
    <span className={cx(styles.chip, selected && styles.selected, disabled && styles.disabled, interactive && styles.interactive, className)}>
      <Main className={styles.main} {...mainProps}>
        {icon && <span className={styles.icon} aria-hidden="true"><Icon name={icon} size={14} /></span>}
        <span className={styles.label}>{children}</span>
      </Main>
      {onRemove && (
        <button
          type="button"
          className={styles.remove}
          onClick={onRemove}
          disabled={disabled}
          aria-label={removeLabel || `Quitar ${typeof children === 'string' ? children : ''}`.trim()}
        >
          <svg viewBox="0 0 12 12" width="12" height="12" fill="none" aria-hidden="true">
            <path d="M3 3l6 6M9 3l-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      )}
    </span>
  );
}
