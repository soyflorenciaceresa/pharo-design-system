import styles from './Progress.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

const VARIANTS = ['default', 'success', 'danger'];

// Barra de progreso. Sin `value` es indeterminada (no se conoce el avance).
export default function Progress({ value, max = 100, label, showValue = false, variant = 'default', className }) {
  const determinate = typeof value === 'number';
  const pct = determinate ? Math.min(100, Math.max(0, (value / max) * 100)) : 0;
  const safeVariant = VARIANTS.includes(variant) ? variant : 'default';
  return (
    <div className={cx(styles.root, className)}>
      {(label || (showValue && determinate)) && (
        <div className={styles.head}>
          {label && <span className={styles.label}>{label}</span>}
          {showValue && determinate && <span className={styles.value}>{Math.round(pct)}%</span>}
        </div>
      )}
      <div
        className={styles.track}
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={determinate ? value : undefined}
      >
        <div className={cx(styles.bar, styles[safeVariant], !determinate && styles.indeterminate)} style={determinate ? { width: `${pct}%` } : undefined} />
      </div>
    </div>
  );
}
