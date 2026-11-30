import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Icon } from '../../../icons/icons.jsx';
import FloatingPanel from '../FloatingPanel/FloatingPanel.jsx';
import styles from './Combobox.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

const norm = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

// Sin frame de Figma — selector con búsqueda (el "combobox" que varias pantallas dejaban pendiente:
// Producto, Envase, Ciudad, País AFIP…). Es el hermano de `Dropdown` para catálogos largos: se escribe
// para filtrar las opciones (sin distinguir mayúsculas ni tildes) y se elige una. Mismo box, mismos
// estados y misma API que `Dropdown`: `options` = `[{ value, label }]`, `value` = el `value` elegido,
// `onChange` recibe `{ target: { value, name } }`.
// Patrón ARIA combobox con listbox (APG): el <input> tiene role="combobox" y mueve la opción activa
// con `aria-activedescendant`; el foco nunca sale del input.
export default function Combobox({
  label,
  value,
  onChange,
  options = [],
  placeholder = 'Buscar...',
  emptyMessage = 'No se encontraron resultados.',
  helperText,
  error = false,
  disabled = false,
  name,
  id,
  className,
  ...rest
}) {
  const generatedId = useId();
  const baseId = id || generatedId;
  const listId = `${baseId}-list`;
  const helperId = `${baseId}-helper`;
  const rootRef = useRef(null);
  const controlRef = useRef(null);
  const wrapRef = useRef(null);
  const listRef = useRef(null);
  const selected = options.find((o) => o.value === value) ?? null;
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState(null); // null = muestra la etiqueta elegida; string = lo que se está escribiendo
  const [active, setActive] = useState(0);

  const filtered = useMemo(() => {
    if (!query) return options;
    const q = norm(query);
    return options.filter((o) => norm(o.label).includes(q));
  }, [options, query]);

  useEffect(() => {
    if (!open) return undefined;
    function onDocMouseDown(e) {
      if (rootRef.current?.contains(e.target) || wrapRef.current?.contains(e.target)) return;
      close();
    }
    document.addEventListener('mousedown', onDocMouseDown);
    return () => document.removeEventListener('mousedown', onDocMouseDown);
  }, [open]);

  useEffect(() => {
    if (open) listRef.current?.children[active]?.scrollIntoView?.({ block: 'nearest' });
  }, [open, active]);

  function close() {
    setOpen(false);
    setQuery(null);
  }

  function choose(opt) {
    if (!opt) return;
    onChange?.({ target: { value: opt.value, name }, currentTarget: { value: opt.value, name } });
    close();
  }

  function onKeyDown(e) {
    if (disabled) return;
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        if (!open) { setOpen(true); setActive(0); } else setActive((a) => Math.min(filtered.length - 1, a + 1));
        break;
      case 'ArrowUp':
        e.preventDefault();
        if (!open) setOpen(true); else setActive((a) => Math.max(0, a - 1));
        break;
      case 'Enter':
        if (open) { e.preventDefault(); choose(filtered[active]); }
        break;
      case 'Escape':
        if (open) { e.preventDefault(); e.stopPropagation(); close(); }
        break;
      case 'Tab':
        close();
        break;
      default:
    }
  }

  const text = query ?? selected?.label ?? '';

  return (
    <div className={cx(styles.field, className)} ref={rootRef}>
      {label && <label htmlFor={baseId} className={styles.label}>{label}</label>}
      <div className={styles.control} ref={controlRef}>
        <input
          id={baseId}
          type="text"
          role="combobox"
          autoComplete="off"
          aria-autocomplete="list"
          aria-expanded={open}
          aria-controls={listId}
          aria-activedescendant={open && filtered[active] ? `${baseId}-opt-${active}` : undefined}
          aria-invalid={error || undefined}
          aria-describedby={error && helperText ? helperId : undefined}
          className={cx(styles.input, error && styles.error)}
          value={text}
          placeholder={placeholder}
          disabled={disabled}
          onChange={(e) => { setQuery(e.target.value); setActive(0); setOpen(true); }}
          onFocus={() => { if (!disabled) setOpen(true); }}
          onClick={() => { if (!disabled) setOpen(true); }}
          onKeyDown={onKeyDown}
          {...rest}
        />
        <span className={styles.icon}>
          <Icon name={open ? 'bi-search' : 'bi-chevron-down'} size={16} />
        </span>
        {open && (
          <FloatingPanel anchorRef={controlRef} panelRef={wrapRef}>
          <ul ref={listRef} id={listId} role="listbox" className={styles.panel}>
            {filtered.length === 0 && <li className={styles.empty} role="presentation">{emptyMessage}</li>}
            {filtered.map((opt, i) => (
              <li
                key={opt.value}
                id={`${baseId}-opt-${i}`}
                role="option"
                aria-selected={opt.value === value}
                className={styles.item}
                data-active={i === active}
                data-selected={opt.value === value}
                onMouseEnter={() => setActive(i)}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => choose(opt)}
              >
                {opt.label}
              </li>
            ))}
          </ul>
          </FloatingPanel>
        )}
      </div>
      {error && helperText && <p id={helperId} className={styles.helperText}>{helperText}</p>}
    </div>
  );
}
