import { useEffect, useId, useRef, useState } from 'react';
import { Icon } from '../../../icons/icons.jsx';
import FloatingPanel from '../FloatingPanel/FloatingPanel.jsx';
import styles from './Calendar.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

const MONTHS = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
const WEEKDAYS = ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá', 'Do']; // la semana arranca el lunes

const pad = (n) => String(n).padStart(2, '0');
const toIso = (y, m, d) => `${y}-${pad(m + 1)}-${pad(d)}`;
const fromIso = (iso) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
  if (!m) return null;
  const [y, mo, d] = [Number(m[1]), Number(m[2]) - 1, Number(m[3])];
  const dt = new Date(y, mo, d);
  return dt.getFullYear() === y && dt.getMonth() === mo && dt.getDate() === d ? { y, m: mo, d } : null;
};
const format = (iso) => {
  const p = fromIso(iso);
  return p ? `${pad(p.d)}/${pad(p.m + 1)}/${p.y}` : '';
};
const parseText = (text) => {
  const m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(text.trim());
  if (!m) return null;
  return fromIso(toIso(Number(m[3]), Number(m[2]) - 1, Number(m[1])));
};
const todayParts = () => {
  const t = new Date();
  return { y: t.getFullYear(), m: t.getMonth(), d: t.getDate() };
};

// Sin frame de Figma — selector de fecha propio (antes: `TextField type="date"`, que usa el calendario
// nativo del navegador y se ve distinto en cada uno). Campo de texto `dd/mm/aaaa` (se puede escribir)
// + botón que abre un calendario mensual. `value` y lo que emite `onChange` ({ target: { value, name } })
// son siempre `AAAA-MM-DD` (el mismo formato que `<input type="date">`), o '' si no hay fecha.
// `min`/`max` (`AAAA-MM-DD`) deshabilitan los días fuera de rango. Teclado en la grilla: flechas
// (día/semana), Inicio/Fin (semana), RePág/AvPág (mes), Enter selecciona, Escape cierra.
export default function Calendar({
  label,
  value = '',
  onChange,
  min,
  max,
  placeholder = 'dd/mm/aaaa',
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
  const helperId = `${baseId}-helper`;
  const rootRef = useRef(null);
  const controlRef = useRef(null);
  const wrapRef = useRef(null);
  const gridRef = useRef(null);
  const selected = fromIso(value);
  const minP = fromIso(min);
  const maxP = fromIso(max);
  const [open, setOpen] = useState(false);
  const [text, setText] = useState(format(value));
  const [view, setView] = useState(() => selected ?? todayParts()); // mes mostrado
  const [focusDay, setFocusDay] = useState(() => selected ?? todayParts());

  useEffect(() => { setText(format(value)); }, [value]);

  useEffect(() => {
    if (!open) return undefined;
    function onDocMouseDown(e) {
      if (rootRef.current?.contains(e.target) || wrapRef.current?.contains(e.target)) return;
      setOpen(false);
    }
    document.addEventListener('mousedown', onDocMouseDown);
    return () => document.removeEventListener('mousedown', onDocMouseDown);
  }, [open]);

  useEffect(() => {
    if (open) gridRef.current?.querySelector('[data-focus="true"]')?.focus();
  }, [open, focusDay]);

  const cmp = (a, b) => (a.y - b.y) || (a.m - b.m) || (a.d - b.d);
  const outOfRange = (p) => (minP && cmp(p, minP) < 0) || (maxP && cmp(p, maxP) > 0);

  function emit(iso) {
    onChange?.({ target: { value: iso, name }, currentTarget: { value: iso, name } });
  }

  function pick(p) {
    if (outOfRange(p)) return;
    emit(toIso(p.y, p.m, p.d));
    setOpen(false);
  }

  function commitText() {
    if (!text.trim()) { if (value) emit(''); return; }
    const p = parseText(text);
    if (p && !outOfRange(p)) {
      emit(toIso(p.y, p.m, p.d));
      setText(format(toIso(p.y, p.m, p.d)));
    } else {
      setText(format(value)); // no es una fecha válida: se vuelve a la última elegida
    }
  }

  function openCalendar() {
    if (disabled) return;
    const start = selected ?? todayParts();
    setView({ y: start.y, m: start.m });
    setFocusDay(start);
    setOpen(true);
  }

  function shift(p, days) {
    const dt = new Date(p.y, p.m, p.d + days);
    return { y: dt.getFullYear(), m: dt.getMonth(), d: dt.getDate() };
  }
  function shiftMonth(p, months) {
    const dt = new Date(p.y, p.m + months, 1);
    const last = new Date(dt.getFullYear(), dt.getMonth() + 1, 0).getDate();
    return { y: dt.getFullYear(), m: dt.getMonth(), d: Math.min(p.d, last) };
  }
  function moveFocus(next) {
    setFocusDay(next);
    setView({ y: next.y, m: next.m });
  }

  function onGridKeyDown(e) {
    const dow = (new Date(focusDay.y, focusDay.m, focusDay.d).getDay() + 6) % 7; // 0 = lunes
    const map = {
      ArrowLeft: () => shift(focusDay, -1),
      ArrowRight: () => shift(focusDay, 1),
      ArrowUp: () => shift(focusDay, -7),
      ArrowDown: () => shift(focusDay, 7),
      Home: () => shift(focusDay, -dow),
      End: () => shift(focusDay, 6 - dow),
      PageUp: () => shiftMonth(focusDay, -1),
      PageDown: () => shiftMonth(focusDay, 1),
    };
    if (map[e.key]) { e.preventDefault(); moveFocus(map[e.key]()); }
    else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); setOpen(false); rootRef.current?.querySelector('input')?.focus(); }
  }

  // Grilla del mes: 6 semanas desde el lunes anterior (o igual) al día 1.
  const first = new Date(view.y, view.m, 1);
  const offset = (first.getDay() + 6) % 7;
  const cells = Array.from({ length: 42 }, (_, i) => {
    const dt = new Date(view.y, view.m, 1 - offset + i);
    return { y: dt.getFullYear(), m: dt.getMonth(), d: dt.getDate() };
  });
  const today = todayParts();
  const same = (a, b) => a && b && cmp(a, b) === 0;

  return (
    <div className={cx(styles.field, className)} ref={rootRef}>
      {label && <label htmlFor={baseId} className={styles.label}>{label}</label>}
      <div className={styles.control} ref={controlRef}>
        <input
          id={baseId}
          type="text"
          inputMode="numeric"
          autoComplete="off"
          className={cx(styles.input, error && styles.error)}
          value={text}
          placeholder={placeholder}
          disabled={disabled}
          aria-invalid={error || undefined}
          aria-describedby={error && helperText ? helperId : undefined}
          onChange={(e) => setText(e.target.value)}
          onBlur={commitText}
          onKeyDown={(e) => { if (e.key === 'Enter') commitText(); if (e.key === 'ArrowDown') { e.preventDefault(); openCalendar(); } }}
          {...rest}
        />
        <button
          type="button"
          className={styles.toggle}
          aria-label="Abrir calendario"
          aria-haspopup="dialog"
          aria-expanded={open}
          disabled={disabled}
          onClick={() => (open ? setOpen(false) : openCalendar())}
        >
          <Icon name="bi-calendar3" size={16} />
        </button>
        {open && (
          <FloatingPanel anchorRef={controlRef} panelRef={wrapRef} width={288}>
          <div className={styles.panel} role="dialog" aria-label={`Calendario, ${MONTHS[view.m]} ${view.y}`}>
            <div className={styles.header}>
              <button type="button" className={styles.nav} aria-label="Mes anterior" onClick={() => setView((v) => shiftMonth({ ...v, d: 1 }, -1))}>
                <Icon name="bi-chevron-left" size={16} />
              </button>
              <span className={styles.title} aria-live="polite">{MONTHS[view.m]} {view.y}</span>
              <button type="button" className={styles.nav} aria-label="Mes siguiente" onClick={() => setView((v) => shiftMonth({ ...v, d: 1 }, 1))}>
                <Icon name="bi-chevron-right" size={16} />
              </button>
            </div>
            <div className={styles.grid} role="grid" ref={gridRef} onKeyDown={onGridKeyDown}>
              <div className={styles.row} role="row">
                {WEEKDAYS.map((w) => <span key={w} className={styles.weekday} role="columnheader">{w}</span>)}
              </div>
              {Array.from({ length: 6 }, (_, r) => (
                <div key={r} className={styles.row} role="row">
                  {cells.slice(r * 7, r * 7 + 7).map((c) => {
                    const isSel = same(c, selected);
                    const isFocus = same(c, focusDay);
                    return (
                      <span key={`${c.m}-${c.d}`} role="gridcell" aria-selected={isSel}>
                        <button
                          type="button"
                          className={styles.day}
                          data-selected={isSel}
                          data-today={same(c, today)}
                          data-outside={c.m !== view.m}
                          data-focus={isFocus}
                          tabIndex={isFocus ? 0 : -1}
                          disabled={outOfRange(c)}
                          aria-label={`${c.d} de ${MONTHS[c.m]} de ${c.y}`}
                          onClick={() => pick(c)}
                        >
                          {c.d}
                        </button>
                      </span>
                    );
                  })}
                </div>
              ))}
            </div>
            <button type="button" className={styles.todayBtn} disabled={outOfRange(today)} onClick={() => pick(today)}>Hoy</button>
          </div>
          </FloatingPanel>
        )}
      </div>
      {error && helperText && <p id={helperId} className={styles.helperText}>{helperText}</p>}
    </div>
  );
}

// Helpers de fecha compartidos con DateRangePicker / DateTimePicker (no son API pública del sistema).
export { MONTHS, WEEKDAYS, toIso, fromIso, format as formatIso, parseText as parseDateText, todayParts };
