import { useEffect, useId, useRef, useState } from 'react';
import { Icon } from '../../../icons/icons.jsx';
import FloatingPanel from '../FloatingPanel/FloatingPanel.jsx';
import { MONTHS } from '../Calendar/Calendar.jsx';
import cal from '../Calendar/Calendar.module.css';
import styles from './PeriodPicker.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

// Selector de período: MES (`mode="month"`, valor `AAAA-MM`) o AÑO (`mode="year"`, valor `AAAA`). Sin frame de
// Figma. Campo de solo lectura + panel con grilla (12 meses de un año navegable, o 12 años por página).
// `min`/`max` en el mismo formato del valor. `onChange` recibe `{ target: { value, name } }`.
// Exporta `MonthPicker` y `YearPicker` como atajos.
export default function PeriodPicker({
  mode = 'month', label, value = '', onChange, min, max, placeholder,
  helperText, error = false, disabled = false, name, id, className, ...rest
}) {
  const isMonth = mode === 'month';
  const generatedId = useId();
  const baseId = id || generatedId;
  const helperId = `${baseId}-helper`;
  const rootRef = useRef(null);
  const controlRef = useRef(null);
  const wrapRef = useRef(null);
  const nowYear = new Date().getFullYear();
  const valueYear = value ? Number(value.slice(0, 4)) : nowYear;
  const [open, setOpen] = useState(false);
  const [year, setYear] = useState(valueYear);

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => { if (!rootRef.current?.contains(e.target) && !wrapRef.current?.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(false); rootRef.current?.querySelector('input')?.focus(); } };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDown); document.removeEventListener('keydown', onKey); };
  }, [open]);

  const display = !value ? '' : isMonth ? `${MONTHS[Number(value.slice(5, 7)) - 1]} ${value.slice(0, 4)}` : value;
  const emit = (v) => onChange?.({ target: { value: v, name }, currentTarget: { value: v, name } });
  const out = (v) => (min && v < min) || (max && v > max);

  const pageStart = Math.floor(year / 12) * 12;
  const items = isMonth
    ? MONTHS.map((m, i) => ({ key: `${year}-${String(i + 1).padStart(2, '0')}`, text: m.slice(0, 3), full: `${m} ${year}` }))
    : Array.from({ length: 12 }, (_, i) => ({ key: String(pageStart + i), text: String(pageStart + i), full: String(pageStart + i) }));
  const step = isMonth ? 1 : 12;
  const title = isMonth ? String(year) : `${pageStart} – ${pageStart + 11}`;
  const openPanel = () => { if (!disabled) { setYear(valueYear); setOpen(true); } };

  return (
    <div className={cx(cal.field, className)} ref={rootRef}>
      {label && <label htmlFor={baseId} className={cal.label}>{label}</label>}
      <div className={cal.control} ref={controlRef}>
        <input
          id={baseId} type="text" readOnly
          className={cx(cal.input, error && cal.error, styles.readonly)}
          value={display}
          placeholder={placeholder ?? (isMonth ? 'Elegí un mes' : 'Elegí un año')}
          disabled={disabled}
          aria-haspopup="dialog" aria-expanded={open}
          aria-invalid={error || undefined}
          aria-describedby={error && helperText ? helperId : undefined}
          onClick={openPanel}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') { e.preventDefault(); openPanel(); } }}
          {...rest}
        />
        <button type="button" className={cal.toggle} aria-label={isMonth ? 'Abrir selector de mes' : 'Abrir selector de año'} disabled={disabled}
          onClick={() => (open ? setOpen(false) : openPanel())}>
          <Icon name="bi-calendar3" size={16} />
        </button>
        {open && (
          <FloatingPanel anchorRef={controlRef} panelRef={wrapRef} width={288}>
            <div className={cal.panel} role="dialog" aria-label={isMonth ? `Meses de ${year}` : 'Años'}>
              <div className={cal.header}>
                <button type="button" className={cal.nav} aria-label={isMonth ? 'Año anterior' : 'Años anteriores'} onClick={() => setYear((y) => y - step)}><Icon name="bi-chevron-left" size={16} /></button>
                <span className={cal.title} aria-live="polite">{title}</span>
                <button type="button" className={cal.nav} aria-label={isMonth ? 'Año siguiente' : 'Años siguientes'} onClick={() => setYear((y) => y + step)}><Icon name="bi-chevron-right" size={16} /></button>
              </div>
              <div className={styles.grid}>
                {items.map((it) => (
                  <button key={it.key} type="button" className={styles.cell} aria-label={it.full} aria-pressed={it.key === value}
                    data-selected={it.key === value} data-current={it.key === (isMonth ? `${nowYear}-${String(new Date().getMonth() + 1).padStart(2, '0')}` : String(nowYear))}
                    disabled={out(it.key)} onClick={() => { emit(it.key); setOpen(false); }}>
                    {it.text}
                  </button>
                ))}
              </div>
            </div>
          </FloatingPanel>
        )}
      </div>
      {error && helperText && <p id={helperId} className={cal.helperText}>{helperText}</p>}
    </div>
  );
}

export const MonthPicker = (props) => <PeriodPicker mode="month" {...props} />;
export const YearPicker = (props) => <PeriodPicker mode="year" {...props} />;
