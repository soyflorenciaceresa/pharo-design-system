import styles from './ButtonGroup.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

// Agrupa acciones relacionadas. Por defecto separa los botones con espacio (`attached={false}`); con `attached`
// los une en un solo bloque (bordes compartidos, esquinas redondeadas solo en los extremos) — pensado para
// botones `secondary` de igual peso (ej. Día | Semana | Mes). `align="end"` los alinea a la derecha.
// Sin frame de Figma (en Figma existe `Action Group`, que es solo una fila con espacio).
export default function ButtonGroup({ children, attached = false, align = 'start', 'aria-label': ariaLabel, className }) {
  return (
    <div role="group" aria-label={ariaLabel} className={cx(styles.group, attached && styles.attached, align === 'end' && styles.end, className)}>
      {children}
    </div>
  );
}
