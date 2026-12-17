import { useEffect, useRef } from 'react';
import { Icon } from '../../icons/icons.jsx';
import useFocusTrap from '../../utils/useFocusTrap.js';
import styles from './Drawer.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

// Panel lateral modal para ver o editar un registro SIN salir de la pantalla (detalle de una fila, filtros
// avanzados, formulario corto). Sin frame de Figma. Para decisiones puntuales usar Dialog/ConfirmDialog.
// `side` 'right' (default) | 'left'; `width` en px (default 480; en pantallas angostas ocupa todo el ancho).
// Cierra con Esc, clic en el fondo o el botón ×. Mantiene el foco adentro y lo devuelve al cerrar.
export default function Drawer({ open, title, onClose, children, footer, side = 'right', width = 480, className }) {
  const panelRef = useRef(null);
  useFocusTrap(panelRef, open);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') onClose?.(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className={styles.overlay} onMouseDown={(e) => { if (e.target === e.currentTarget) onClose?.(); }}>
      <aside
        ref={panelRef}
        role="dialog" aria-modal="true" aria-label={title} tabIndex={-1}
        className={cx(styles.panel, side === 'left' ? styles.left : styles.right, className)}
        style={{ '--drawer-width': `${width}px` }}
      >
        <div className={styles.header}>
          <h2 className={styles.title}>{title}</h2>
          <button type="button" className={styles.close} onClick={() => onClose?.()} aria-label="Cerrar"><Icon name="icon-close" size={16} /></button>
        </div>
        <div className={styles.body}>{children}</div>
        {footer && <div className={styles.footer}>{footer}</div>}
      </aside>
    </div>
  );
}
