import styles from './Stepper.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

// Indicador de progreso de un proceso secuencial. NO navega: muestra dónde está el usuario.
// `steps`: [{ id, label, description? }]; `current`: índice del paso activo (0-based). Anteriores = completos.
// `error` marca el paso actual como con error. Los pasos no son botones (si hace falta saltar entre pasos,
// la pantalla lo resuelve con sus propios controles).
export default function Stepper({ steps = [], current = 0, error = false, orientation = 'horizontal', 'aria-label': ariaLabel = 'Progreso', className }) {
  return (
    <nav aria-label={ariaLabel} className={className}>
      <ol className={cx(styles.list, orientation === 'vertical' && styles.vertical)}>
        {steps.map((step, i) => {
          const status = i < current ? 'complete' : i === current ? (error ? 'error' : 'current') : 'upcoming';
          return (
            <li key={step.id} className={cx(styles.step, styles[status])} aria-current={i === current ? 'step' : undefined}>
              <span className={styles.marker} aria-hidden="true">
                {status === 'complete' ? (
                  <svg viewBox="0 0 13 13" width="12" height="12" fill="none"><path d="M10.8 3.25L4.9 9.2 2.2 6.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" /></svg>
                ) : status === 'error' ? '!' : i + 1}
              </span>
              <span className={styles.text}>
                <span className={styles.label}>
                  {step.label}
                  <span className={styles.sr}>{status === 'complete' ? ' (completo)' : status === 'error' ? ' (con error)' : ''}</span>
                </span>
                {step.description && <span className={styles.desc}>{step.description}</span>}
              </span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
