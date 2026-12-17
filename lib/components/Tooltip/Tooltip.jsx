import { cloneElement, useEffect, useId, useRef, useState } from 'react';
import styles from './Tooltip.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

const PLACEMENTS = ['top', 'bottom', 'left', 'right'];

// Ayuda breve (solo texto) al pasar el mouse o enfocar el hijo. No para contenido interactivo (usar Popover)
// ni para información imprescindible. `children` debe ser UN elemento que reciba foco.
export default function Tooltip({ content, placement = 'top', delay = 300, children, className }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const timer = useRef();
  const safePlacement = PLACEMENTS.includes(placement) ? placement : 'top';

  const show = () => { clearTimeout(timer.current); timer.current = setTimeout(() => setOpen(true), delay); };
  const hide = () => { clearTimeout(timer.current); setOpen(false); };
  useEffect(() => () => clearTimeout(timer.current), []);

  if (!content) return children;

  const child = cloneElement(children, {
    'aria-describedby': open ? id : children.props['aria-describedby'],
    onMouseEnter: (e) => { show(); children.props.onMouseEnter?.(e); },
    onMouseLeave: (e) => { hide(); children.props.onMouseLeave?.(e); },
    onFocus: (e) => { setOpen(true); children.props.onFocus?.(e); },
    onBlur: (e) => { hide(); children.props.onBlur?.(e); },
    onKeyDown: (e) => { if (e.key === 'Escape') hide(); children.props.onKeyDown?.(e); },
  });

  return (
    <span className={cx(styles.wrap, className)}>
      {child}
      {open && (
        <span id={id} role="tooltip" className={cx(styles.tip, styles[safePlacement])}>
          {content}
        </span>
      )}
    </span>
  );
}
