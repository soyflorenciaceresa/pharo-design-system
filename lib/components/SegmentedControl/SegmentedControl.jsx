import { useId } from 'react';
import { Icon } from '../../icons/icons.jsx';
import styles from './SegmentedControl.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

// Selector excluyente de 2–5 opciones cortas que cambia la vista/modo (ej. Lista | Tarjetas).
// Radios nativos por debajo: teclado (flechas) y lectores de pantalla sin código extra.
// `options`: [{ value, label, icon?, disabled? }]. Controlado (value / onChange(value)).
export default function SegmentedControl({ options = [], value, onChange, name, 'aria-label': ariaLabel, disabled = false, fullWidth = false, className }) {
  const generatedName = useId();
  const groupName = name || generatedName;
  return (
    <div role="radiogroup" aria-label={ariaLabel} className={cx(styles.root, fullWidth && styles.full, className)}>
      {options.map((opt) => (
        <label key={opt.value} className={cx(styles.segment, (disabled || opt.disabled) && styles.disabled)}>
          <input
            type="radio"
            name={groupName}
            value={opt.value}
            checked={value === opt.value}
            disabled={disabled || opt.disabled}
            onChange={() => onChange?.(opt.value)}
          />
          <span className={styles.face}>
            {opt.icon && <span className={styles.icon} aria-hidden="true"><Icon name={opt.icon} size={16} /></span>}
            {opt.label && <span>{opt.label}</span>}
          </span>
        </label>
      ))}
    </div>
  );
}
