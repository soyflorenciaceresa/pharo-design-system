import { useEffect } from 'react';
import { Icon } from '../../icons/icons.jsx';
import styles from './Dialog.module.css';

// Dialog (antes `Modal`): diálogo modal. Sin frame de Figma — no existía un popup genérico en el kit (`TourPopup` es
// específico de anuncios multi-slide, con alto fijo y dots). Este es un
// diálogo simple, de una sola pantalla, para acciones puntuales dentro de un
// formulario (ej. "Agregar concesionario" en PerfilFormulario) — mismo
// mecanismo de overlay/cierre que `TourPopup` (click afuera, Escape, botón
// X), pero sin slides: `children` es el contenido, sin restricciones (mismo
// criterio que `Form`), y `footer` son los botones de acción.
// `size` ('sm' 440 px default · 'md' 640 · 'lg' 880): ancho máximo; agregado para diálogos con grilla (Lookup).
export default function Dialog({ open, title, onClose, children, footer, size = 'sm' }) {
  useEffect(() => {
    if (!open) return;
    function onKeyDown(e) {
      if (e.key === 'Escape') onClose?.();
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  function handleOverlayClick(e) {
    if (e.target === e.currentTarget) onClose?.();
  }

  return (
    <div className={styles.overlay} onClick={handleOverlayClick}>
      <div className={styles.card} data-size={size} role="dialog" aria-modal="true" aria-label={title}>
        <div className={styles.header}>
          <h2 className={styles.title}>{title}</h2>
          <button type="button" className={styles.closeBtn} onClick={() => onClose?.()} aria-label="Cerrar">
            <Icon name="icon-close" size={16} />
          </button>
        </div>
        <div className={styles.divider} />
        <div className={styles.content}>{children}</div>
        {footer && (
          <>
            <div className={styles.divider} />
            <div className={styles.footer}>{footer}</div>
          </>
        )}
      </div>
    </div>
  );
}
