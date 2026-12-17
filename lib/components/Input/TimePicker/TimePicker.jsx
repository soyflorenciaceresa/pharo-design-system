import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Icon } from '../../../icons/icons.jsx';
import FloatingPanel from '../FloatingPanel/FloatingPanel.jsx';
import cal from '../Calendar/Calendar.module.css';
import cb from '../Combobox/Combobox.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}
const pad = (n) => String(n).padStart(2, '0');

function parseTime(text) {
  const t = String(text).trim().replace('.', ':');
  const m = /^(\d{1,2}):?(\d{2})$/.exec(t) || /^(\d{1,2})$/.exec(t)?.concat('00');
  if (!m) return null;
  const h = Number(m[1]); const mi = Number(m[2] ?? 0);
  return h < 24 && mi < 60 ? `${pad(h)}:${pad(mi)}` : null;
}

// Selector de hora 24 h `HH:MM`. Sin frame de Figma. Campo de texto (se puede escribir "9", "930", "09:30")
// + lista de horarios cada `step` minutos entre `min` y `max`. `value` y lo que emite `onChange`
// ({ target: { value, name } }) son `HH:MM` o ''. Teclado: ↓ abre, ↑ ↓ mueven, Enter elige, Esc cierra.
export default function TimePicker({
  label, value = '', onChange, step = 30, min = '00:00', max = '23:59', placeholder = 'hh:mm',
  helperText, error = false, disabled = false, name, id, className, ...rest
}) {
  const generatedId = useId();
  const baseId = id || generatedId;
  const helperId = `${baseId}-helper`;
  const rootRef = useRef(null);
  const controlRef = useRef(null);
  const wrapRef = useRef(null);
  const listRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [text, setText] = useState(value);
  const [active, setActive] = useState(0);

  useEffect(() => { setText(value); }, [value]);

  const slots = useMemo(() => {
    const out = [];
    for (let m = 0; m < 24 * 60; m += step) {
      const s = `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;
      if (s >= min && s <= max) out.push(s);
    }
    return out;
  }, [step, min, max]);

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => { if (!rootRef.current?.contains(e.target) && !wrapRef.current?.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [open]);
  useEffect(() => { if (open) listRef.current?.children[active]?.scrollIntoView?.({ block: 'nearest' }); }, [open, active]);

  const emit = (v) => onChange?.({ target: { value: v, name }, currentTarget: { value: v, name } });
  const commit = () => {
    if (!text.trim()) { if (value) emit(''); return; }
    const t = parseTime(text);
    if (t && t >= min && t <= max) { emit(t); setText(t); } else setText(value);
  };
  const choose = (s) => { emit(s); setText(s); setOpen(false); };
  const openList = () => {
    if (disabled) return;
    const i = slots.findIndex((s) => s >= (value || '00:00'));
    setActive(i < 0 ? 0 : i);
    setOpen(true);
  };

  return (
    <div className={cx(cal.field, className)} ref={rootRef}>
      {label && <label htmlFor={baseId} className={cal.label}>{label}</label>}
      <div className={cal.control} ref={controlRef}>
        <input
          id={baseId}
          type="text"
          role="combobox"
          inputMode="numeric"
          autoComplete="off"
          aria-expanded={open}
          aria-haspopup="listbox"
          aria-activedescendant={open && slots[active] ? `${baseId}-opt-${active}` : undefined}
          aria-invalid={error || undefined}
          aria-describedby={error && helperText ? helperId : undefined}
          className={cx(cal.input, error && cal.error)}
          value={text}
          placeholder={placeholder}
          disabled={disabled}
          onChange={(e) => setText(e.target.value)}
          onBlur={() => { commit(); }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') { e.preventDefault(); if (open) setActive((a) => Math.min(slots.length - 1, a + 1)); else openList(); }
            else if (e.key === 'ArrowUp') { e.preventDefault(); if (open) setActive((a) => Math.max(0, a - 1)); }
            else if (e.key === 'Enter') { if (open && slots[active]) { e.preventDefault(); choose(slots[active]); } else commit(); }
            else if (e.key === 'Escape' && open) { e.preventDefault(); e.stopPropagation(); setOpen(false); }
          }}
          {...rest}
        />
        <button type="button" className={cal.toggle} aria-label="Abrir horarios" aria-haspopup="listbox" aria-expanded={open} disabled={disabled}
          onMouseDown={(e) => e.preventDefault()} onClick={() => (open ? setOpen(false) : openList())}>
          <Icon name="bi-clock" size={16} />
        </button>
        {open && (
          <FloatingPanel anchorRef={controlRef} panelRef={wrapRef}>
            <ul ref={listRef} role="listbox" className={cb.panel}>
              {slots.map((s, i) => (
                <li key={s} id={`${baseId}-opt-${i}`} role="option" aria-selected={s === value} className={cb.item}
                  data-active={i === active} data-selected={s === value}
                  onMouseEnter={() => setActive(i)} onMouseDown={(e) => e.preventDefault()} onClick={() => choose(s)}>
                  {s}
                </li>
              ))}
            </ul>
          </FloatingPanel>
        )}
      </div>
      {error && helperText && <p id={helperId} className={cal.helperText}>{helperText}</p>}
    </div>
  );
}
