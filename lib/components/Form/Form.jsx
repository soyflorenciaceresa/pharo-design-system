import { Children } from 'react';
import styles from './Form.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

// Wrapper sin campos propios: sin hijos (o solo valores vacíos como `false`/`null`) no se dibuja,
// para no dejar una card vacía ocupando espacio.
export default function Form({ title, children, className }) {
  if (Children.toArray(children).length === 0) return null;
  return (
    <div className={cx(styles.container, className)}>
      <div className={styles.header}>
        <span className={styles.title}>{title}</span>
      </div>
      <div className={styles.divider} />
      <div className={styles.content}>{children}</div>
    </div>
  );
}
