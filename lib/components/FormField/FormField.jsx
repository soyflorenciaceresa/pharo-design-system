import { useId } from 'react';
import styles from './FormField.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

// Etapa 3 (sin frame de Figma — pendiente de validar con diseño). Envoltorio de etiqueta + ayuda + error/éxito
// para controles que NO traen los suyos (grupo de radios, FileUpload, un control a medida). Los campos de Input/
// ya incluyen label y helperText: no envolverlos.
// `children` puede ser un nodo o una función `({ id, 'aria-describedby', 'aria-invalid' }) => nodo`, para cablear
// la accesibilidad al control real. `layout="horizontal"`: etiqueta a la izquierda (formularios de configuración).
export default function FormField({
  label,
  required = false,
  helperText,
  error,
  success,
  layout = 'vertical',
  disabled = false,
  children,
  className,
}) {
  const id = useId();
  const messageId = `${id}-msg`;
  const message = error || success || helperText;
  const tone = error ? 'error' : success ? 'success' : 'helper';
  const controlProps = { id, 'aria-describedby': message ? messageId : undefined, 'aria-invalid': error ? true : undefined };

  return (
    <div className={cx(styles.field, layout === 'horizontal' && styles.horizontal, disabled && styles.disabled, className)}>
      {label && (
        <label className={styles.label} htmlFor={id}>
          {label}
          {required && <span className={styles.required} aria-hidden="true"> *</span>}
          {required && <span className={styles.srOnly}> (obligatorio)</span>}
        </label>
      )}
      <div className={styles.control}>
        {typeof children === 'function' ? children(controlProps) : children}
        {message && (
          <p id={messageId} className={cx(styles.message, styles[tone])} role={error ? 'alert' : undefined}>
            {message}
          </p>
        )}
      </div>
    </div>
  );
}
