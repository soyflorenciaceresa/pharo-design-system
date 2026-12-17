import { Icon } from '../../icons/icons.jsx';
import styles from './ProcessStatus.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

// Etapa 4 (sin frame de Figma — pendiente de validar con diseño). Estado de un proceso o trámite: pending (pendiente) |
// in-progress (en curso) | completed (completado) | rejected (rechazado) | cancelled (cancelado). Ícono + texto + color: el
// estado nunca depende solo del color. Distinto de Badge (estado de un registro maestro: activo / inactivo).
// Compartido por ProcessTimeline, StatusTracker, WorkflowCard y ApprovalFlow.
export const PROCESS_STATUS = {
  pending: { label: 'Pendiente', icon: 'bi-clock', tone: 'neutral' },
  'in-progress': { label: 'En curso', icon: 'bi-hourglass-split', tone: 'info' },
  completed: { label: 'Completado', icon: 'bi-check-circle-fill', tone: 'success' },
  rejected: { label: 'Rechazado', icon: 'bi-x-circle-fill', tone: 'danger' },
  cancelled: { label: 'Cancelado', icon: 'bi-slash-circle', tone: 'neutral' },
};

export default function ProcessStatus({ status = 'pending', label, showIcon = true, size = 'md', className }) {
  const meta = PROCESS_STATUS[status] ?? PROCESS_STATUS.pending;
  return (
    <span className={cx(styles.status, styles[meta.tone], size === 'sm' && styles.sm, className)}>
      {showIcon && <Icon name={meta.icon} size={size === 'sm' ? 12 : 14} aria-hidden="true" />}
      {label ?? meta.label}
    </span>
  );
}
