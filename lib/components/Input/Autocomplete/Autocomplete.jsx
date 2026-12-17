import { useEffect, useId, useMemo, useRef, useState } from 'react';
import FloatingPanel from '../FloatingPanel/FloatingPanel.jsx';
import cb from '../Combobox/Combobox.module.css';
import tf from '../TextField/TextField.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}
const norm = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

// Campo de TEXTO LIBRE con sugerencias. Sin frame de Figma. A diferencia de `Combobox` (solo permite elegir una
// opción del catálogo), acá el valor es lo que se escribe: las sugerencias (`suggestions`: array de strings)
// ayudan pero no obligan. `onChange` recibe `{ target: { value, name } }` tanto al tipear como al elegir.
// Se sugiere a partir de `minChars` (default 1) y se muestran hasta `maxSuggestions`.
export default function Autocomplete({
  label, value = '', onChange, suggestions = [], minChars = 1, maxSuggestions = 8, placeholder = '',
  helperText, error = false, disabled = false, name, id, className, ...rest
}) {
  const generatedId = useId();
  const baseId = id || generatedId;
  const listId = `${baseId}-list`;
  const helperId = `${baseId}-helper`;
  const rootRef = useRef(null);
  const wrapRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);

  const matches = useMemo(() => {
    if (value.length < minChars) return [];
    const q = norm(value);
    return suggestions.filter((s) => norm(s).includes(q) && s !== value).slice(0, maxSuggestions);
  }, [value, suggestions, minChars, maxSuggestions]);
  const visible = open && matches.length > 0;

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => { if (!rootRef.current?.contains(e.target) && !wrapRef.current?.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [open]);

  const emit = (v) => onChange?.({ target: { value: v, name }, currentTarget: { value: v, name } });
  const choose = (s) => { emit(s); setOpen(false); setActive(-1); };

  function onKeyDown(e) {
    if (e.key === 'ArrowDown') { e.preventDefault(); setOpen(true); setActive((a) => Math.min(matches.length - 1, a + 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(-1, a - 1)); }
    else if (e.key === 'Enter' && visible && active >= 0) { e.preventDefault(); choose(matches[active]); }
    else if (e.key === 'Escape' && visible) { e.preventDefault(); e.stopPropagation(); setOpen(false); }
  }

  return (
    <div className={cx(tf.field, className)} ref={rootRef}>
      {label && <label htmlFor={baseId} className={tf.label}>{label}</label>}
      <input
        id={baseId}
        type="text"
        role="combobox"
        autoComplete="off"
        aria-autocomplete="list"
        aria-expanded={visible}
        aria-controls={listId}
        aria-activedescendant={visible && active >= 0 ? `${baseId}-opt-${active}` : undefined}
        aria-invalid={error || undefined}
        aria-describedby={error && helperText ? helperId : undefined}
        className={cx(tf.input, error && tf.error)}
        value={value}
        placeholder={placeholder}
        disabled={disabled}
        onChange={(e) => { emit(e.target.value); setActive(-1); setOpen(true); }}
        onFocus={() => setOpen(true)}
        onKeyDown={onKeyDown}
        {...rest}
      />
      {visible && (
        <FloatingPanel anchorRef={rootRef} panelRef={wrapRef}>
          <ul id={listId} role="listbox" className={cb.panel}>
            {matches.map((s, i) => (
              <li key={s} id={`${baseId}-opt-${i}`} role="option" aria-selected={i === active} className={cb.item} data-active={i === active}
                onMouseEnter={() => setActive(i)} onMouseDown={(e) => e.preventDefault()} onClick={() => choose(s)}>
                {s}
              </li>
            ))}
          </ul>
        </FloatingPanel>
      )}
      {error && helperText && <p id={helperId} className={tf.helperText}>{helperText}</p>}
    </div>
  );
}
