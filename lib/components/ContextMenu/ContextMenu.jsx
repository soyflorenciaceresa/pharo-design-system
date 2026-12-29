import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Icon } from '../../icons/icons.jsx';
import styles from '../DropdownMenu/DropdownMenu.module.css';
import own from './ContextMenu.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

// Menú contextual (clic derecho / tecla Menú / Mayús+F10) sobre un área o fila. Sin frame de Figma. Mismos `items`
// y estilos que `DropdownMenu`. `onOpen(event)` permite a la pantalla saber sobre qué elemento se abrió. IMPORTANTE: es un
// atajo, nunca el único camino — toda acción debe estar también en un botón o `DropdownMenu` visible (accesibilidad).
// `children` = el área sensible; se renderiza en un `div` (cambiar con `as`).
export default function ContextMenu({ items = [], children, as: Tag = 'div', onOpen, 'aria-label': ariaLabel, className, ...rest }) {
  const [pos, setPos] = useState(null);
  const [active, setActive] = useState(-1);
  const listRef = useRef(null);
  const returnRef = useRef(null);
  const enabled = items.map((it, i) => (it.disabled ? -1 : i)).filter((i) => i >= 0);
  const close = () => { setPos(null); setActive(-1); };

  useEffect(() => {
    if (!pos) return undefined;
    const onDown = (e) => { if (!listRef.current?.contains(e.target)) close(); };
    const onScroll = () => close();
    document.addEventListener('mousedown', onDown);
    window.addEventListener('scroll', onScroll, true);
    window.addEventListener('resize', onScroll);
    return () => { document.removeEventListener('mousedown', onDown); window.removeEventListener('scroll', onScroll, true); window.removeEventListener('resize', onScroll); };
  }, [pos]);
  useEffect(() => { if (pos) listRef.current?.focus(); }, [pos]);

  function openAt(e, x, y) { e.preventDefault(); returnRef.current = document.activeElement; onOpen?.(e); setPos({ x, y }); setActive(-1); }
  // El foco vuelve a donde estaba antes de abrir (también antes de `onSelect`, para que un diálogo pueda tomarlo).
  const focusBack = () => returnRef.current?.focus?.();
  const select = (item) => { if (item.disabled) return; close(); focusBack(); item.onSelect?.(item); };
  const move = (dir) => { if (!enabled.length) return; const p = enabled.indexOf(active); if (p < 0) { setActive(dir > 0 ? enabled[0] : enabled[enabled.length - 1]); return; } setActive(enabled[(p + dir + enabled.length) % enabled.length]); };

  // se mantiene dentro del viewport (aprox. 220×alto estimado)
  const style = pos ? { left: Math.min(pos.x, window.innerWidth - 220), top: Math.min(pos.y, window.innerHeight - (items.length * 36 + 16)) } : undefined;

  return (
    <Tag
      className={className}
      onContextMenu={(e) => openAt(e, e.clientX, e.clientY)}
      onKeyDown={(e) => {
        if (e.key === 'ContextMenu' || (e.shiftKey && e.key === 'F10')) { const r = e.currentTarget.getBoundingClientRect(); openAt(e, r.left + 16, r.top + 16); }
      }}
      {...rest}
    >
      {children}
      {pos && createPortal(
        <ul
          ref={listRef} role="menu" tabIndex={-1} aria-label={ariaLabel}
          aria-activedescendant={active >= 0 ? `ctx-item-${items[active].id}` : undefined}
          className={cx(styles.list, own.floating)} style={style}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') { e.preventDefault(); move(1); }
            else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
            else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (items[active]) select(items[active]); }
            else if (e.key === 'Home') { e.preventDefault(); setActive(enabled[0] ?? -1); }
            else if (e.key === 'End') { e.preventDefault(); setActive(enabled[enabled.length - 1] ?? -1); }
            else if (e.key === 'Escape' || e.key === 'Tab') { close(); focusBack(); }
          }}
        >
          {items.map((item, i) => (
            <li key={item.id} role="none" className={item.separatorBefore ? styles.sep : undefined}>
              <div id={`ctx-item-${item.id}`} role="menuitem" aria-disabled={item.disabled || undefined}
                className={cx(styles.item, i === active && styles.active, item.destructive && styles.destructive, item.disabled && styles.disabled)}
                onMouseEnter={() => !item.disabled && setActive(i)} onClick={() => select(item)}>
                {item.icon && <span className={styles.icon} aria-hidden="true"><Icon name={item.icon} size={16} /></span>}
                <span>{item.label}</span>
              </div>
            </li>
          ))}
        </ul>,
        document.body,
      )}
    </Tag>
  );
}
