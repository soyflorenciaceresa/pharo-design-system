import { useEffect, useId, useRef, useState } from 'react';
import { Icon } from '../../../icons/icons.jsx';
import FloatingPanel from '../FloatingPanel/FloatingPanel.jsx';
import { MONTHS, WEEKDAYS, toIso, fromIso, formatIso, todayParts } from '../Calendar/Calendar.jsx';
import cal from '../Calendar/Calendar.module.css';
import styles from './DateRangePicker.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}
const cmp = (a, b) => (a.y - b.y) || (a.m - b.m) || (a.d - b.d);
const shift = (p, days) => { const dt = new Date(p.y, p.m, p.d + days); return { y: dt.getFullYear(), m: dt.getMonth(), d: dt.getDate() }; };

// Rango de fechas. Sin frame de Figma. `value` = `{ start, end }` (cada uno `AAAA-MM-DD` o ''); `onChange` recibe
// `{ target: { value: { start, end }, name } }`. Se elige el inicio y luego el fin (si el segundo clic es anterior,
// se invierten); mientras se elige el fin se previsualiza el rango. Campo de solo lectura (no se tipea).
// Teclado en la grilla: flechas, Inicio/Fin, RePág/AvPág, Enter elige, Esc cierra.
export default function DateRangePicker({
  label, value = { start: '', end: '' }, onChange, min, max, placeholder = 'dd/mm/aaaa – dd/mm/aaaa',
  helperText, error = false, disabled = false, name, id, className, ...rest
}) {
  const generatedId = useId();
  const baseId = id || generatedId;
  const helperId = `${baseId}-helper`;
  const rootRef = useRef(null);
  const controlRef = useRef(null);
  const wrapRef = useRef(null);
  const gridRef = useRef(null);
  const s = fromIso(value.start);
  const e = fromIso(value.end);
  const minP = fromIso(min);
  const maxP = fromIso(max);
  const [open, setOpen] = useState(false);
  const [view, setView] = useState(() => s ?? todayParts());
  const [focusDay, setFocusDay] = useState(() => s ?? todayParts());
  const [anchor, setAnchor] = useState(null); // inicio elegido, esperando el fin
  const [hover, setHover] = useState(null);

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (ev) => { if (!rootRef.current?.contains(ev.target) && !wrapRef.current?.contains(ev.target)) setOpen(false); };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [open]);
  useEffect(() => { if (open) gridRef.current?.querySelector('[data-focus="true"]')?.focus(); }, [open, focusDay]);

  const outOfRange = (p) => (minP && cmp(p, minP) < 0) || (maxP && cmp(p, maxP) > 0);
  const emit = (a, b) => onChange?.({ target: { value: { start: a ? toIso(a.y, a.m, a.d) : '', end: b ? toIso(b.y, b.m, b.d) : '' }, name } });

  function pick(p) {
    if (outOfRange(p)) return;
    if (!anchor) { setAnchor(p); emit(p, null); return; }
    const [a, b] = cmp(p, anchor) < 0 ? [p, anchor] : [anchor, p];
    emit(a, b);
    setAnchor(null); setHover(null); setOpen(false);
  }
  function openPanel() {
    if (disabled) return;
    const start = s ?? todayParts();
    setView({ y: start.y, m: start.m }); setFocusDay(start); setAnchor(null); setOpen(true);
  }
  function moveFocus(next) { setFocusDay(next); setView({ y: next.y, m: next.m }); if (anchor) setHover(next); }
  function onGridKeyDown(ev) {
    const dow = (new Date(focusDay.y, focusDay.m, focusDay.d).getDay() + 6) % 7;
    const month = (n) => { const dt = new Date(focusDay.y, focusDay.m + n, 1); const last = new Date(dt.getFullYear(), dt.getMonth() + 1, 0).getDate(); return { y: dt.getFullYear(), m: dt.getMonth(), d: Math.min(focusDay.d, last) }; };
    const map = { ArrowLeft: () => shift(focusDay, -1), ArrowRight: () => shift(focusDay, 1), ArrowUp: () => shift(focusDay, -7), ArrowDown: () => shift(focusDay, 7), Home: () => shift(focusDay, -dow), End: () => shift(focusDay, 6 - dow), PageUp: () => month(-1), PageDown: () => month(1) };
    if (map[ev.key]) { ev.preventDefault(); moveFocus(map[ev.key]()); }
    else if (ev.key === 'Escape') { ev.preventDefault(); ev.stopPropagation(); setOpen(false); rootRef.current?.querySelector('input')?.focus(); }
  }

  const first = new Date(view.y, view.m, 1);
  const offset = (first.getDay() + 6) % 7;
  const cells = Array.from({ length: 42 }, (_, i) => { const dt = new Date(view.y, view.m, 1 - offset + i); return { y: dt.getFullYear(), m: dt.getMonth(), d: dt.getDate() }; });
  const today = todayParts();
  const same = (a, b) => a && b && cmp(a, b) === 0;
  // rango visible: elegido, o en curso (inicio + hover)
  const rs = anchor ?? s;
  const re = anchor ? hover : e;
  const [lo, hi] = rs && re ? (cmp(rs, re) <= 0 ? [rs, re] : [re, rs]) : [rs, null];
  const inRange = (c) => lo && hi && cmp(c, lo) > 0 && cmp(c, hi) < 0;
  const text = value.start ? `${formatIso(value.start)}${value.end ? ` – ${formatIso(value.end)}` : ' – …'}` : '';

  return (
    <div className={cx(cal.field, className)} ref={rootRef}>
      {label && <label htmlFor={baseId} className={cal.label}>{label}</label>}
      <div className={cal.control} ref={controlRef}>
        <input
          id={baseId} type="text" readOnly
          className={cx(cal.input, error && cal.error, styles.readonly)}
          value={text} placeholder={placeholder} disabled={disabled}
          aria-haspopup="dialog" aria-expanded={open}
          aria-invalid={error || undefined}
          aria-describedby={error && helperText ? helperId : undefined}
          onClick={openPanel}
          onKeyDown={(ev) => { if (ev.key === 'Enter' || ev.key === ' ' || ev.key === 'ArrowDown') { ev.preventDefault(); openPanel(); } }}
          {...rest}
        />
        <button type="button" className={cal.toggle} aria-label="Abrir calendario" aria-haspopup="dialog" aria-expanded={open} disabled={disabled}
          onClick={() => (open ? setOpen(false) : openPanel())}>
          <Icon name="bi-calendar3" size={16} />
        </button>
        {open && (
          <FloatingPanel anchorRef={controlRef} panelRef={wrapRef} width={288}>
            <div className={cal.panel} role="dialog" aria-label={`Rango de fechas, ${MONTHS[view.m]} ${view.y}`}>
              <div className={cal.header}>
                <button type="button" className={cal.nav} aria-label="Mes anterior" onClick={() => setView((v) => { const d = new Date(v.y, v.m - 1, 1); return { y: d.getFullYear(), m: d.getMonth() }; })}><Icon name="bi-chevron-left" size={16} /></button>
                <span className={cal.title} aria-live="polite">{MONTHS[view.m]} {view.y}</span>
                <button type="button" className={cal.nav} aria-label="Mes siguiente" onClick={() => setView((v) => { const d = new Date(v.y, v.m + 1, 1); return { y: d.getFullYear(), m: d.getMonth() }; })}><Icon name="bi-chevron-right" size={16} /></button>
              </div>
              <div className={cal.grid} role="grid" ref={gridRef} onKeyDown={onGridKeyDown}>
                <div className={cal.row} role="row">{WEEKDAYS.map((w) => <span key={w} className={cal.weekday} role="columnheader">{w}</span>)}</div>
                {Array.from({ length: 6 }, (_, r) => (
                  <div key={r} className={cal.row} role="row">
                    {cells.slice(r * 7, r * 7 + 7).map((c) => {
                      const isEdge = same(c, lo) || same(c, hi);
                      const isFocus = same(c, focusDay);
                      return (
                        <span key={`${c.m}-${c.d}`} role="gridcell" aria-selected={isEdge || inRange(c)} className={cx(inRange(c) && styles.band, same(c, lo) && hi && styles.bandStart, same(c, hi) && styles.bandEnd)}>
                          <button
                            type="button" className={cal.day}
                            data-selected={isEdge} data-today={same(c, today)} data-outside={c.m !== view.m} data-focus={isFocus}
                            data-inrange={inRange(c)}
                            tabIndex={isFocus ? 0 : -1} disabled={outOfRange(c)}
                            aria-label={`${c.d} de ${MONTHS[c.m]} de ${c.y}`}
                            onMouseEnter={() => anchor && setHover(c)}
                            onClick={() => pick(c)}
                          >{c.d}</button>
                        </span>
                      );
                    })}
                  </div>
                ))}
              </div>
              <p className={styles.hint} aria-live="polite">{anchor ? 'Elegí la fecha de fin' : 'Elegí la fecha de inicio'}</p>
            </div>
          </FloatingPanel>
        )}
      </div>
      {error && helperText && <p id={helperId} className={cal.helperText}>{helperText}</p>}
    </div>
  );
}
