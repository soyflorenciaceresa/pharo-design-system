import { Icon } from '../../icons/icons.jsx';
import ProcessStatus, { PROCESS_STATUS } from '../ProcessStatus/ProcessStatus.jsx';
import styles from './ProcessTimeline.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

// Etapa 4 (sin frame de Figma — pendiente de validar con diseño). Línea de tiempo de un proceso: cada paso con su estado,
// fecha, responsable y detalle. `items`: [{ id, title, description?, date?, user?, status, icon?, meta? }] con `status`
// pending | in-progress | completed | rejected | cancelled. `orientation` vertical (default) | horizontal.
// El conector se pinta "completado" cuando el paso anterior lo está. El paso en curso lleva aria-current="step".
// Cada paso dice su estado en texto (no solo por color). Para navegar un formulario por pasos usar Stepper.
export default function ProcessTimeline({ items, orientation = 'vertical', showStatus = true, className, 'aria-label': ariaLabel = 'Línea de tiempo del proceso' }) {
  return (
    <ol className={cx(styles.list, orientation === 'horizontal' ? styles.horizontal : styles.vertical, className)} aria-label={ariaLabel}>
      {items.map((it, i) => {
        const status = it.status ?? 'pending';
        const meta = PROCESS_STATUS[status] ?? PROCESS_STATUS.pending;
        const prevDone = i > 0 && (items[i - 1].status === 'completed');
        return (
          <li key={it.id} className={cx(styles.item, styles[`s_${status.replace('-', '_')}`])} aria-current={status === 'in-progress' ? 'step' : undefined}>
            <div className={styles.rail}>
              {i > 0 && <span className={cx(styles.connector, styles.before, prevDone && styles.done)} aria-hidden="true" />}
              <span className={styles.marker} aria-hidden="true"><Icon name={it.icon ?? meta.icon} size={14} /></span>
              {i < items.length - 1 && <span className={cx(styles.connector, styles.after, status === 'completed' && styles.done)} aria-hidden="true" />}
            </div>
            <div className={styles.content}>
              <div className={styles.head}>
                <span className={styles.title}>{it.title}</span>
                {showStatus && <ProcessStatus status={status} size="sm" />}
              </div>
              {(it.date || it.user) && (
                <span className={styles.sub}>
                  {it.date && <time>{it.date}</time>}{it.date && it.user ? ' · ' : ''}{it.user}
                </span>
              )}
              {it.description && <p className={styles.desc}>{it.description}</p>}
              {it.meta}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
