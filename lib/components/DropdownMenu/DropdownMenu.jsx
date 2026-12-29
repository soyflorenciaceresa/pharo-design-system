import { useEffect, useRef, useState } from 'react';
import { Icon } from '../../icons/icons.jsx';
import styles from './DropdownMenu.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

const PLACEMENTS = ['bottom-start', 'bottom-end', 'top-start', 'top-end'];

// DropdownMenu, menú de acciones: lista de comandos que se ejecutan al elegirlos. No es un selector de valor
// (para eso, Dropdown). `items`: [{ id, label, icon?, onSelect, destructive?, disabled?, separatorBefore? }].
// `trigger(props)` recibe { onClick, onKeyDown, 'aria-expanded', 'aria-haspopup' }. Teclado: ↑ ↓ Home End, Enter, Esc.
export default function DropdownMenu({ trigger, items = [], placement = 'bottom-start', 'aria-label': ariaLabel, className }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const rootRef = useRef(null);
  const listRef = useRef(null);
  const safePlacement = PLACEMENTS.includes(placement) ? placement : 'bottom-start';
  const enabled = items.map((it, i) => (it.disabled ? -1 : i)).filter((i) => i >= 0);

  const close = () => { setOpen(false); setActive(-1); };

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => { if (rootRef.current && !rootRef.current.contains(e.target)) close(); };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [open]);

  useEffect(() => { if (open) listRef.current?.focus(); }, [open]);

  const move = (dir) => {
    if (!enabled.length) return;
    const pos = enabled.indexOf(active);
    if (pos < 0) { setActive(dir > 0 ? enabled[0] : enabled[enabled.length - 1]); return; }
    setActive(enabled[(pos + dir + enabled.length) % enabled.length]);
  };

  const focusTrigger = () => rootRef.current?.querySelector('[aria-haspopup]')?.focus();
  // El foco vuelve al botón antes de ejecutar la acción, así un diálogo abierto por `onSelect` puede tomarlo.
  const select = (item) => { if (item.disabled) return; close(); focusTrigger(); item.onSelect?.(item); };

  const onListKeyDown = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); move(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
    else if (e.key === 'Home') { e.preventDefault(); setActive(enabled[0] ?? -1); }
    else if (e.key === 'End') { e.preventDefault(); setActive(enabled[enabled.length - 1] ?? -1); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (items[active]) select(items[active]); }
    else if (e.key === 'Escape' || e.key === 'Tab') { close(); focusTrigger(); }
  };

  return (
    <span ref={rootRef} className={cx(styles.root, className)}>
      {trigger({
        onClick: () => (open ? close() : setOpen(true)),
        'aria-expanded': open,
        'aria-haspopup': 'menu',
      })}
      {open && (
        <ul
          ref={listRef}
          role="menu"
          tabIndex={-1}
          aria-label={ariaLabel}
          aria-activedescendant={active >= 0 ? `menu-item-${items[active].id}` : undefined}
          className={cx(styles.list, styles[safePlacement])}
          onKeyDown={onListKeyDown}
        >
          {items.map((item, i) => (
            <li key={item.id} role="none" className={item.separatorBefore ? styles.sep : undefined}>
              <div
                id={`menu-item-${item.id}`}
                role="menuitem"
                aria-disabled={item.disabled || undefined}
                className={cx(styles.item, i === active && styles.active, item.destructive && styles.destructive, item.disabled && styles.disabled)}
                onMouseEnter={() => !item.disabled && setActive(i)}
                onClick={() => select(item)}
              >
                {item.icon && <span className={styles.icon} aria-hidden="true"><Icon name={item.icon} size={16} /></span>}
                <span>{item.label}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </span>
  );
}
