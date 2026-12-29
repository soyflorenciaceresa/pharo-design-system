import { cloneElement, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import styles from './Tooltip.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

const PLACEMENTS = ['top', 'bottom', 'left', 'right'];
const GAP = 6;
const EDGE = 4;

// Ayuda breve (solo texto) al pasar el mouse o enfocar el hijo. No para contenido interactivo (usar Popover)
// ni para información imprescindible. `children` debe ser UN elemento que reciba foco.
// Se dibuja en `document.body` con posición fija, para que no lo recorten contenedores con scroll (ej. DataGrid).
export default function Tooltip({ content, placement = 'top', delay = 300, children, className }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState(null);
  const timer = useRef();
  const wrapRef = useRef(null);
  const tipRef = useRef(null);
  const safePlacement = PLACEMENTS.includes(placement) ? placement : 'top';

  const show = () => { clearTimeout(timer.current); timer.current = setTimeout(() => setOpen(true), delay); };
  const hide = () => { clearTimeout(timer.current); setOpen(false); };
  useEffect(() => () => clearTimeout(timer.current), []);

  useLayoutEffect(() => {
    if (!open || !wrapRef.current || !tipRef.current) { setPos(null); return; }
    const a = wrapRef.current.getBoundingClientRect();
    const t = tipRef.current.getBoundingClientRect();
    let top = a.top + (a.height - t.height) / 2;
    let left = a.left + (a.width - t.width) / 2;
    if (safePlacement === 'top') top = a.top - t.height - GAP;
    if (safePlacement === 'bottom') top = a.bottom + GAP;
    if (safePlacement === 'left') left = a.left - t.width - GAP;
    if (safePlacement === 'right') left = a.right + GAP;
    if (safePlacement === 'top' && top < EDGE) top = a.bottom + GAP;
    left = Math.max(EDGE, Math.min(left, document.documentElement.clientWidth - t.width - EDGE));
    setPos({ top, left });
  }, [open, safePlacement, content]);

  useEffect(() => {
    if (!open) return undefined;
    window.addEventListener('scroll', hide, true);
    window.addEventListener('resize', hide);
    return () => { window.removeEventListener('scroll', hide, true); window.removeEventListener('resize', hide); };
  }, [open]);

  if (!content) return children;

  // Si el texto repite el nombre accesible del hijo, no se vincula como descripción (se leería dos veces).
  const describes = children.props['aria-label'] !== content;
  const child = cloneElement(children, {
    'aria-describedby': open && describes ? id : children.props['aria-describedby'],
    onMouseEnter: (e) => { show(); children.props.onMouseEnter?.(e); },
    onMouseLeave: (e) => { hide(); children.props.onMouseLeave?.(e); },
    onFocus: (e) => { if (e.target.matches(':focus-visible')) setOpen(true); children.props.onFocus?.(e); },
    onBlur: (e) => { hide(); children.props.onBlur?.(e); },
    onClick: (e) => { hide(); children.props.onClick?.(e); },
    onKeyDown: (e) => { if (e.key === 'Escape') hide(); children.props.onKeyDown?.(e); },
  });

  return (
    <span ref={wrapRef} className={cx(styles.wrap, className)}>
      {child}
      {open && createPortal(
        <span ref={tipRef} id={id} role="tooltip" className={styles.tip} style={pos ?? { top: 0, left: 0, visibility: 'hidden' }}>
          {content}
        </span>,
        document.body,
      )}
    </span>
  );
}
