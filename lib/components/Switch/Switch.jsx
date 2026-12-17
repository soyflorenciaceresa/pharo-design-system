import { useId } from 'react';
import styles from './Switch.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

// Interruptor on/off de efecto inmediato (a diferencia de Checkbox, que se confirma al enviar un form).
export default function Switch({ label, checked = false, onChange, disabled = false, id, className, ...rest }) {
  const generatedId = useId();
  const inputId = id || generatedId;
  return (
    <label htmlFor={inputId} className={cx(styles.wrap, disabled && styles.disabled, className)}>
      <span className={styles.track}>
        <input id={inputId} type="checkbox" role="switch" checked={checked} onChange={onChange} disabled={disabled} {...rest} />
        <span className={styles.visual}><span className={styles.thumb} /></span>
      </span>
      {label && <span className={styles.label}>{label}</span>}
    </label>
  );
}
