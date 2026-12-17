import ProcessStatus from '../ProcessStatus/ProcessStatus.jsx';
import styles from './StatusTracker.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

// Etapa 4 (sin frame de Figma — pendiente de validar con diseño). Dónde está un trámite dentro de su recorrido, en una barra
// compacta de etapas (para tarjetas y filas de lista). `stages`: [{ id, label }]; `current`: id de la etapa actual;
// `status` de esa etapa: in-progress (default) | completed | rejected | cancelled. Las etapas anteriores quedan completas.
// Con `showLabels={false}` solo se ve la barra y el texto "Etapa 2 de 4: …" queda como texto accesible.
// Para el detalle paso por paso (responsables, fechas) usar ProcessTimeline.
export default function StatusTracker({ stages, current, status = 'in-progress', showLabels = true, className }) {
  const idx = Math.max(0, stages.findIndex((s) => s.id === current));
  const cur = stages[idx];
  const stateOf = (i) => (i < idx ? 'completed' : i === idx ? status : 'pending');
  return (
    <div className={cx(styles.root, className)}>
      <ol className={styles.bar} aria-label="Etapas del trámite">
        {stages.map((s, i) => {
          const st = stateOf(i);
          return (
            <li key={s.id} className={cx(styles.seg, styles[st.replace('-', '_')])} aria-current={i === idx ? 'step' : undefined}>
              <span className={styles.fill} aria-hidden="true" />
              {showLabels && <span className={styles.label}>{s.label}</span>}
              <span className={styles.srOnly}>{`${s.label}: ${st === 'completed' ? 'completada' : i === idx ? 'etapa actual' : 'pendiente'}`}</span>
            </li>
          );
        })}
      </ol>
      <div className={styles.summary}>
        <span className={styles.step}>Etapa {idx + 1} de {stages.length}: {cur?.label}</span>
        <ProcessStatus status={status} size="sm" />
      </div>
    </div>
  );
}
