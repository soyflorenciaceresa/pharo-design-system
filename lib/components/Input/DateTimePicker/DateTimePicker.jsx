import { useId } from 'react';
import Calendar from '../Calendar/Calendar.jsx';
import TimePicker from '../TimePicker/TimePicker.jsx';
import styles from './DateTimePicker.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

// Fecha + hora en un solo valor `AAAA-MM-DDTHH:MM` (o ''). Sin frame de Figma. Compone `Calendar` y
// `TimePicker`. Si hay fecha pero no hora, el valor queda incompleto y se emite solo la fecha (`AAAA-MM-DD`) hasta
// que se elija la hora. `onChange` recibe `{ target: { value, name } }`.
export default function DateTimePicker({ label, value = '', onChange, min, max, step = 30, helperText, error = false, disabled = false, name, className }) {
  const legendId = useId();
  const [date = '', time = ''] = value.split('T');
  const emit = (d, t) => {
    const v = d && t ? `${d}T${t}` : d || '';
    onChange?.({ target: { value: v, name }, currentTarget: { value: v, name } });
  };
  return (
    <fieldset className={cx(styles.set, className)} aria-labelledby={label ? legendId : undefined} disabled={disabled}>
      {label && <legend id={legendId} className={styles.legend}>{label}</legend>}
      <div className={styles.row}>
        <Calendar aria-label="Fecha" value={date} min={min?.slice(0, 10)} max={max?.slice(0, 10)} error={error} disabled={disabled} onChange={(e) => emit(e.target.value, time)} />
        <TimePicker aria-label="Hora" value={time} step={step} error={error} disabled={disabled} onChange={(e) => emit(date, e.target.value)} className={styles.time} />
      </div>
      {error && helperText && <p className={styles.helper}>{helperText}</p>}
    </fieldset>
  );
}
