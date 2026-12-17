import Avatar from '../Avatar/Avatar.jsx';
import StatusTracker from '../StatusTracker/StatusTracker.jsx';
import styles from './WorkflowCard.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

// Etapa 4 (sin frame de Figma — pendiente de validar con diseño). Tarjeta de un trámite en curso (una solicitud, una
// operación): título, referencia, recorrido (StatusTracker), responsable, vencimiento y acciones. Una sola tarjeta para todos
// los módulos. `stages` / `current` / `status` van al StatusTracker. `assignee` { name, src? }, `dueDate` (texto),
// `overdue` (marca el vencimiento con texto "Vencido"), `meta` (nodo), `actions` (nodo: botones), `onOpen` (el título pasa a ser
// un botón), `selected`.
export default function WorkflowCard({ title, reference, stages, current, status = 'in-progress', assignee, dueDate, overdue = false, meta, actions, onOpen, selected = false, className }) {
  return (
    <article className={cx(styles.card, selected && styles.selected, className)}>
      <header className={styles.head}>
        <div className={styles.titles}>
          {reference && <span className={styles.ref}>{reference}</span>}
          {onOpen ? <button type="button" className={styles.titleBtn} onClick={onOpen}>{title}</button> : <h3 className={styles.title}>{title}</h3>}
        </div>
        {assignee && (
          <span className={styles.assignee} title={`Responsable: ${assignee.name}`}>
            <Avatar name={assignee.name} src={assignee.src} size="sm" />
            <span className={styles.assigneeName}>{assignee.name}</span>
          </span>
        )}
      </header>
      <StatusTracker stages={stages} current={current} status={status} />
      {(dueDate || meta) && (
        <div className={styles.foot}>
          {dueDate && <span className={cx(styles.due, overdue && styles.overdue)}>{overdue ? 'Vencido · ' : 'Vence: '}{dueDate}</span>}
          {meta}
        </div>
      )}
      {actions && <div className={styles.actions}>{actions}</div>}
    </article>
  );
}
