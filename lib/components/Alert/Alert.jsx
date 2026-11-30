import { useState } from 'react';
import { Icon } from '../../icons/icons.jsx';
import styles from './Alert.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

const TYPES = ['info', 'success', 'error', 'warning'];
const PLACEMENTS = ['page', 'section', 'inline'];
const ICONS = { info: 'icon-alert-info', success: 'icon-alert-success', error: 'icon-alert-error', warning: 'icon-alert-warning' };

// Sin frame de Figma para `placement`: Figma (component set Alert, 782:1946) solo define `Type`
// (Info/Success/Error/Warning) y es el diseño de `placement="page"`. `section` e `inline` son
// variantes pedidas a mano — pendientes de validar con diseño.
// Cerrable: el botón X (a la derecha, a la altura del título) oculta el Alert y avisa por `onClose`
// (`closable={false}` lo quita). Fuera de eso no es interactivo. Error/Warning se anuncian de inmediato (role="alert"),
// Info/Success sin interrumpir (role="status") — propuesta, ver spec de Alert.
export default function Alert({ type = 'info', placement = 'page', title, children, closable = true, closeLabel = 'Cerrar', onClose, className, ...rest }) {
  const [open, setOpen] = useState(true);
  let resolvedType = type;
  if (!TYPES.includes(type)) {
    if (import.meta.env.DEV) console.warn(`Alert: type inválido "${type}", se usa "info".`);
    resolvedType = 'info';
  }
  let resolvedPlacement = placement;
  if (!PLACEMENTS.includes(placement)) {
    if (import.meta.env.DEV) console.warn(`Alert: placement inválido "${placement}", se usa "page".`);
    resolvedPlacement = 'page';
  }

  if (!open) return null;

  const handleClose = () => {
    setOpen(false);
    onClose?.();
  };

  return (
    <div
      className={cx(styles.alert, className)}
      data-type={resolvedType}
      data-placement={resolvedPlacement}
      role={resolvedType === 'error' || resolvedType === 'warning' ? 'alert' : 'status'}
      {...rest}
    >
      <Icon name={ICONS[resolvedType]} size={20} className={styles.icon} aria-hidden="true" />
      <div className={styles.text}>
        {title && <span className={styles.title}>{title}</span>}
        {children && <span className={styles.message}>{children}</span>}
      </div>
      {closable && (
        <button type="button" className={styles.close} aria-label={closeLabel} onClick={handleClose}>
          <Icon name="icon-close" size={16} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
