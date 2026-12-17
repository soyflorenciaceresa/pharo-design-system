import { useState } from 'react';
import Avatar from '../Avatar/Avatar.jsx';
import Button from '../Button/Button.jsx';
import Textarea from '../Input/Textarea/Textarea.jsx';
import ProcessStatus from '../ProcessStatus/ProcessStatus.jsx';
import styles from './ApprovalFlow.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

// Etapa 4 (sin frame de Figma — pendiente de validar con diseño). Circuito de aprobación: una o varias etapas, cada una con sus
// aprobadores. `steps`: [{ id, title, mode: 'all' | 'any', approvers: [{ id, name, role?, status: pending | approved | rejected,
// comment?, date? }] }]. `mode` "all" = deben aprobar todos; "any" = alcanza con uno. El estado de cada etapa se DEDUCE de sus
// aprobadores (cualquier rechazo la rechaza; completa según `mode`) y la etapa actual es la primera sin completar; las
// siguientes quedan pendientes. Si el circuito ya se rechazó, no hay etapa actual.
// Acciones: si `currentUserId` es un aprobador pendiente de la etapa actual, aparecen Aprobar y Rechazar (Approval Actions):
// `onApprove(step, comentario)` y `onReject(step, comentario)`; rechazar exige comentario. `readOnly` oculta las acciones.
// El componente no cambia estados: la pantalla actualiza `steps` al recibir los callbacks.
export function stepStatus(step) {
  const a = step.approvers;
  if (a.some((x) => x.status === 'rejected')) return 'rejected';
  const approved = a.filter((x) => x.status === 'approved').length;
  if (step.mode === 'any' ? approved > 0 : approved === a.length) return 'completed';
  return approved > 0 ? 'in-progress' : 'pending';
}

export default function ApprovalFlow({ steps, currentUserId, onApprove, onReject, readOnly = false, className }) {
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');
  const statuses = steps.map(stepStatus);
  const rejectedIdx = statuses.indexOf('rejected');
  const currentIdx = rejectedIdx >= 0 ? -1 : statuses.findIndex((s) => s !== 'completed');
  const overall = rejectedIdx >= 0 ? 'rejected' : currentIdx === -1 ? 'completed' : 'in-progress';
  const cur = currentIdx >= 0 ? steps[currentIdx] : null;
  const canAct = !readOnly && cur && cur.approvers.some((a) => a.id === currentUserId && a.status === 'pending');

  const act = (kind) => {
    const c = comment.trim();
    if (kind === 'reject' && !c) { setError('Indicá el motivo del rechazo'); return; }
    (kind === 'approve' ? onApprove : onReject)?.(cur, c);
    setComment(''); setError('');
  };

  return (
    <div className={cx(styles.root, className)}>
      <div className={styles.overall}>
        <span className={styles.overallLabel}>{steps.length === 1 ? 'Aprobación' : `Aprobación en ${steps.length} etapas`}</span>
        <ProcessStatus status={overall} />
      </div>
      <ol className={styles.steps}>
        {steps.map((s, i) => {
          const st = rejectedIdx >= 0 && i > rejectedIdx ? 'pending' : statuses[i];
          return (
            <li key={s.id} className={cx(styles.step, styles[st.replace('-', '_')], i === currentIdx && styles.current)} aria-current={i === currentIdx ? 'step' : undefined}>
              <div className={styles.stepHead}>
                <span className={styles.num} aria-hidden="true">{i + 1}</span>
                <span className={styles.stepTitle}>{s.title}</span>
                <span className={styles.mode}>{s.approvers.length > 1 ? (s.mode === 'any' ? 'Alcanza con uno' : 'Deben aprobar todos') : ''}</span>
                <ProcessStatus status={st} size="sm" />
              </div>
              <ul className={styles.approvers}>
                {s.approvers.map((a) => (
                  <li key={a.id} className={styles.approver}>
                    <Avatar name={a.name} size="sm" />
                    <span className={styles.who}>
                      <span className={styles.name}>{a.name}{a.role ? <span className={styles.role}> · {a.role}</span> : null}</span>
                      {a.comment && <span className={styles.comment}>“{a.comment}”</span>}
                    </span>
                    <span className={styles.res}>
                      <ProcessStatus status={a.status === 'approved' ? 'completed' : a.status === 'rejected' ? 'rejected' : 'pending'} label={a.status === 'approved' ? 'Aprobó' : a.status === 'rejected' ? 'Rechazó' : 'Pendiente'} size="sm" />
                      {a.date && <time className={styles.date}>{a.date}</time>}
                    </span>
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ol>
      {canAct && (
        <div className={styles.actions} role="group" aria-label="Acciones de aprobación">
          <Textarea label="Comentario" placeholder="Opcional al aprobar; obligatorio al rechazar" rows={2} value={comment} error={Boolean(error)} helperText={error} onChange={(e) => { setComment(e.target.value); setError(''); }} />
          <div className={styles.buttons}>
            <Button variant="destructive" onClick={() => act('reject')}>Rechazar</Button>
            <Button onClick={() => act('approve')}>Aprobar</Button>
          </div>
        </div>
      )}
    </div>
  );
}
