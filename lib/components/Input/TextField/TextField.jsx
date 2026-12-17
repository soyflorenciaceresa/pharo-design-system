import { forwardRef, useId } from 'react';
import styles from './TextField.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

// Etapa 3 (sin frame de Figma): `success` (borde y mensaje de éxito; `error` tiene prioridad) y `readOnly` (se ve y se copia, no se edita; distinto de `disabled`).
// `prefix` / `suffix` (sin frame de Figma) = Input Group: texto o nodo pegado al campo dentro del mismo borde
// (símbolo de moneda, unidad, botón de mostrar contraseña…). Sin ellos el campo es idéntico al de Figma.
// Si el addon es interactivo (botón), el propio nodo debe llevar su aria-label.
const TextField = forwardRef(function TextField({
  label,
  value,
  onChange,
  placeholder = 'Placeholder text',
  helperText,
  error = false,
  success = false,
  readOnly = false,
  disabled = false,
  prefix,
  suffix,
  id,
  className,
  inputClassName,
  ...rest
}, ref) {
  const generatedId = useId();
  const inputId = id || generatedId;
  const helperId = `${inputId}-helper`;
  const hasAddon = Boolean(prefix || suffix);

  const inputEl = (
    <input
      ref={ref}
      id={inputId}
      className={cx(hasAddon ? styles.bare : cx(styles.input, error && styles.error, !error && success && styles.success, readOnly && styles.readOnly), inputClassName)}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      disabled={disabled}
      readOnly={readOnly || undefined}
      aria-invalid={error || undefined}
      aria-describedby={(error || success) && helperText ? helperId : undefined}
      {...rest}
    />
  );

  return (
    <div className={cx(styles.field, className)}>
      {label && (
        <label htmlFor={inputId} className={styles.label}>
          {label}
        </label>
      )}
      {hasAddon ? (
        <div className={cx(styles.group, error && styles.groupError, !error && success && styles.groupSuccess, disabled && styles.groupDisabled)}>
          {prefix && <span className={styles.addon}>{prefix}</span>}
          {inputEl}
          {suffix && <span className={styles.addon}>{suffix}</span>}
        </div>
      ) : inputEl}
      {(error || success) && helperText && (
        <p id={helperId} className={cx(styles.helperText, !error && styles.helperSuccess)}>
          {helperText}
        </p>
      )}
    </div>
  );
});

export default TextField;
