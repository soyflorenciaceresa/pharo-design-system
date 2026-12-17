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
  success = false,
  readOnly = false,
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
        className={cx(styles.area, error && styles.error, !error && success && styles.success, readOnly && styles.readOnly)}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        readOnly={readOnly || undefined}
        rows={rows}
        maxLength={maxLength}
        aria-invalid={error || undefined}
        aria-describedby={(error || success) && helperText ? helperId : undefined}
        {...rest}
      />
      {(maxLength || ((error || success) && helperText)) && (
        <div className={styles.footer}>
          {(error || success) && helperText ? <p id={helperId} className={cx(styles.helperText, !error && styles.helperSuccess)}>{helperText}</p> : <span />}
          {maxLength && <span className={styles.counter}>{String(value).length} / {maxLength}</span>}
        </div>
      )}
    </div>
  );
}
