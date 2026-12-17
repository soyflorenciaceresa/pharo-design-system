import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Icon } from '../../../icons/icons.jsx';
import FloatingPanel from '../FloatingPanel/FloatingPanel.jsx';
import Chip from '../../Chip/Chip.jsx';
import cb from '../Combobox/Combobox.module.css';
import styles from './MultiSelect.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}
const norm = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

// Selección múltiple con búsqueda. Sin frame de Figma. Hermano de `Combobox` (misma API de opciones):
// `options` = [{ value, label }], `value` = array de `value`, `onChange` recibe
// `{ target: { value: [...], name } }`. Lo elegido se muestra como Chips removibles dentro del campo; la lista
// queda abierta al elegir (se pueden marcar varias). Backspace con el buscador vacío quita el último chip.
export default function MultiSelect({
  label, value = [], onChange, options = [], placeholder = 'Buscar...', emptyMessage = 'No se encontraron resultados.',
  helperText, error = false, disabled = false, name, id, className, ...rest
}) {
  const generatedId = useId();
  const baseId = id || generatedId;
  const listId = `${baseId}-list`;
  const helperId = `${baseId}-helper`;
  const rootRef = useRef(null);
  const controlRef = useRef(null);
  const wrapRef = useRef(null);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);

  const selected = options.filter((o) => value.includes(o.value));
  const filtered = useMemo(() => (query ? options.filter((o) => norm(o.label).includes(norm(query))) : options), [options, query]);

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => {
      if (rootRef.current?.contains(e.target) || wrapRef.current?.contains(e.target)) return;
      setOpen(false); setQuery('');
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [open]);

  useEffect(() => { if (open) listRef.current?.children[active]?.scrollIntoView?.({ block: 'nearest' }); }, [open, active]);

  const emit = (next) => onChange?.({ target: { value: next, name }, currentTarget: { value: next, name } });
  const toggle = (opt) => {
    if (!opt) return;
    emit(value.includes(opt.value) ? value.filter((v) => v !== opt.value) : [...value, opt.value]);
    setQuery('');
    inputRef.current?.focus();
  };

  function onKeyDown(e) {
    if (disabled) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); if (!open) { setOpen(true); setActive(0); } else setActive((a) => Math.min(filtered.length - 1, a + 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); if (!open) setOpen(true); else setActive((a) => Math.max(0, a - 1)); }
    else if (e.key === 'Enter') { if (open) { e.preventDefault(); toggle(filtered[active]); } }
    else if (e.key === 'Escape') { if (open) { e.preventDefault(); e.stopPropagation(); setOpen(false); setQuery(''); } }
    else if (e.key === 'Tab') { setOpen(false); setQuery(''); }
    else if (e.key === 'Backspace' && !query && value.length) emit(value.slice(0, -1));
  }

  return (
    <div className={cx(cb.field, className)} ref={rootRef}>
      {label && <label htmlFor={baseId} className={cb.label}>{label}</label>}
      <div
        ref={controlRef}
        className={cx(styles.box, error && styles.error, disabled && styles.disabled)}
        onClick={() => { if (!disabled) { inputRef.current?.focus(); setOpen(true); } }}
      >
        {selected.map((o) => (
          <Chip key={o.value} disabled={disabled} onRemove={() => emit(value.filter((v) => v !== o.value))} removeLabel={`Quitar ${o.label}`}>{o.label}</Chip>
        ))}
        <input
          ref={inputRef}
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
          className={styles.search}
          value={query}
          placeholder={selected.length ? '' : placeholder}
          disabled={disabled}
          onChange={(e) => { setQuery(e.target.value); setActive(0); setOpen(true); }}
          onFocus={() => { if (!disabled) setOpen(true); }}
          onKeyDown={onKeyDown}
          {...rest}
        />
        <span className={styles.chevron} aria-hidden="true"><Icon name="bi-chevron-down" size={16} /></span>
        {open && (
          <FloatingPanel anchorRef={controlRef} panelRef={wrapRef}>
            <ul ref={listRef} id={listId} role="listbox" aria-multiselectable="true" className={cb.panel}>
              {filtered.length === 0 && <li className={cb.empty} role="presentation">{emptyMessage}</li>}
              {filtered.map((opt, i) => {
                const on = value.includes(opt.value);
                return (
                  <li
                    key={opt.value}
                    id={`${baseId}-opt-${i}`}
                    role="option"
                    aria-selected={on}
                    className={cx(cb.item, styles.option)}
                    data-active={i === active}
                    data-selected={on}
                    onMouseEnter={() => setActive(i)}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => toggle(opt)}
                  >
                    <span className={styles.check} aria-hidden="true">{on && <Icon name="bi-check-lg" size={14} />}</span>
                    {opt.label}
                  </li>
                );
              })}
            </ul>
          </FloatingPanel>
        )}
      </div>
      {error && helperText && <p id={helperId} className={cb.helperText}>{helperText}</p>}
    </div>
  );
}
