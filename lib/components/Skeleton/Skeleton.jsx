import styles from './Skeleton.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

// Placeholder de contenido que todavía carga. Decorativo: el contenedor debe llevar aria-busy="true".
// shape: 'text' (línea) | 'rect' (bloque) | 'circle'. `lines` repite líneas de texto (la última, más corta).
export default function Skeleton({ shape = 'text', width, height, lines = 1, className }) {
  if (shape === 'text' && lines > 1) {
    return (
      <span className={cx(styles.lines, className)} aria-hidden="true">
        {Array.from({ length: lines }, (_, i) => (
          <span key={i} className={cx(styles.skeleton, styles.text)} style={{ width: i === lines - 1 ? '60%' : width }} />
        ))}
      </span>
    );
  }
  return <span aria-hidden="true" className={cx(styles.skeleton, styles[shape], className)} style={{ width, height }} />;
}
