import styles from './Spinner.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

const SIZES = ['sm', 'md', 'lg'];

// Indicador de carga indeterminado. Por defecto anuncia `label` a lectores de pantalla (role="status");
// con `decorative` queda oculto (cuando el contenedor ya comunica el estado, ej. Button loading).
export default function Spinner({ size = 'md', label = 'Cargando', decorative = false, className }) {
  const safeSize = SIZES.includes(size) ? size : 'md';
  const a11y = decorative ? { 'aria-hidden': true } : { role: 'status', 'aria-label': label };
  return <span className={cx(styles.spinner, styles[safeSize], className)} {...a11y} />;
}
