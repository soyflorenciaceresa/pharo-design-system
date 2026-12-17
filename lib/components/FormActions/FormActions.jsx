import styles from './FormActions.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

// Etapa 3 (sin frame de Figma — pendiente de validar con diseño). Pie de un formulario: grupo de acciones
// (primaria a la derecha, secundarias a su izquierda) y un `hint` opcional a la izquierda ("Cambios sin guardar").
// `sticky`: queda pegado al borde inferior del contenedor con scroll, para formularios largos.
export default function FormActions({ children, hint, align = 'end', sticky = false, className }) {
  return (
    <div className={cx(styles.bar, sticky && styles.sticky, className)} role="group" aria-label="Acciones del formulario">
      {hint && <span className={styles.hint} role="status">{hint}</span>}
      <div className={cx(styles.group, align === 'start' && styles.start)}>{children}</div>
    </div>
  );
}
