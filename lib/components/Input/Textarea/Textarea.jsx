import { useId } from 'react';
import styles from './Textarea.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

// Sin frame de Figma — no existía un campo de texto largo en el kit (varias pantallas lo dejaban
// anotado como pendiente: Observaciones). Mismo contrato y mismo box que `TextField` (label, error,
// helperText, disabled, estados `:focus`); `rows` define el alto inicial y el usuario puede
// agrandarlo en vertical. `maxLength` muestra un contador `n / max`.
export default function Textarea({
  label,
  value = '',
  onChange,
  placeholder = 'Placeholder text',
  helperText,
  error = false,
  disabled = false,
  rows = 4,
  maxLength,
  id,
  className,
  ...rest
}) {
  const generatedId = useId();
  const areaId = id || generatedId;
  const helperId = `${areaId}-helper`;

  return (
    <div className={cx(styles.field, className)}>
      {label && (
        <label htmlFor={areaId} className={styles.label}>
          {label}
        </label>
      )}
      <textarea
        id={areaId}
        className={cx(styles.area, error && styles.error)}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        rows={rows}
        maxLength={maxLength}
        aria-invalid={error || undefined}
        aria-describedby={error && helperText ? helperId : undefined}
        {...rest}
      />
      {(maxLength || (error && helperText)) && (
        <div className={styles.footer}>
          {error && helperText ? <p id={helperId} className={styles.helperText}>{helperText}</p> : <span />}
          {maxLength && <span className={styles.counter}>{String(value).length} / {maxLength}</span>}
        </div>
      )}
    </div>
  );
}
