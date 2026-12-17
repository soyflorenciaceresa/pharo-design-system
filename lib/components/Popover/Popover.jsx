import { useEffect, useId, useRef } from 'react';
import styles from './Popover.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

const PLACEMENTS = ['bottom-start', 'bottom-end', 'top-start', 'top-end'];

// Panel flotante anclado a un disparador, con contenido libre (formularios chicos, detalle, filtros).
// Controlado: `open` / `onOpenChange(bool)`. Cierra con Escape y clic afuera. `trigger(props)` recibe
// { onClick, 'aria-expanded', 'aria-haspopup', 'aria-controls' } para repartir en el botón disparador.
export default function Popover({ open, onOpenChange, trigger, children, placement = 'bottom-start', label, className }) {
  const rootRef = useRef(null);
  const panelId = useId();
  const safePlacement = PLACEMENTS.includes(placement) ? placement : 'bottom-start';

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => { if (rootRef.current && !rootRef.current.contains(e.target)) onOpenChange?.(false); };
    const onKey = (e) => { if (e.key === 'Escape') onOpenChange?.(false); };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDown); document.removeEventListener('keydown', onKey); };
  }, [open, onOpenChange]);

  return (
    <span ref={rootRef} className={cx(styles.root, className)}>
      {trigger({
        onClick: () => onOpenChange?.(!open),
        'aria-expanded': !!open,
        'aria-haspopup': 'dialog',
        'aria-controls': open ? panelId : undefined,
      })}
      {open && (
        <div id={panelId} role="dialog" aria-label={label} className={cx(styles.panel, styles[safePlacement])}>
          {children}
        </div>
      )}
    </span>
  );
}
