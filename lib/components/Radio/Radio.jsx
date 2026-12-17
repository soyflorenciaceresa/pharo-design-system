import { useId } from 'react';
import styles from './Radio.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

// Opción individual. Normalmente se usa dentro de RadioGroup; sola sirve con `name` propio.
export function Radio({ label, checked, onChange, disabled = false, name, value, id, className, ...rest }) {
  const generatedId = useId();
  const inputId = id || generatedId;
  return (
    <label htmlFor={inputId} className={cx(styles.wrap, disabled && styles.disabled, className)}>
      <span className={styles.control}>
        <input id={inputId} type="radio" name={name} value={value} checked={checked} onChange={onChange} disabled={disabled} {...rest} />
        <span className={styles.visual} />
      </span>
      {label && <span className={styles.label}>{label}</span>}
    </label>
  );
}

// Grupo de opciones excluyentes. `options`: [{ value, label, disabled? }]. Controlado (value/onChange(value)).
export default function RadioGroup({ legend, options = [], value, onChange, name, disabled = false, orientation = 'vertical', error, className }) {
  const generatedName = useId();
  const groupName = name || generatedName;
  return (
    <fieldset className={cx(styles.group, className)} disabled={disabled} aria-invalid={error ? true : undefined}>
      {legend && <legend className={styles.legend}>{legend}</legend>}
      <div className={cx(styles.options, orientation === 'horizontal' && styles.horizontal)}>
        {options.map((opt) => (
          <Radio
            key={opt.value}
            name={groupName}
            value={opt.value}
            label={opt.label}
            checked={value === opt.value}
            disabled={opt.disabled}
            onChange={() => onChange?.(opt.value)}
          />
        ))}
      </div>
      {error && <span className={styles.error}>{error}</span>}
    </fieldset>
  );
}
