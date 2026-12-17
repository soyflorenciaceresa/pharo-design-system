import { Icon } from '../../icons/icons.jsx';
import styles from './TrendIndicator.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

// Etapa 3 (sin frame de Figma — pendiente de validar con diseño). Variación de una métrica: flecha + valor ("+4,2 %").
// `direction` up | down | flat (qué pasó con el número); `sentiment` positive | negative | neutral (si eso es bueno o malo:
// que bajen las demoras es "down" + "positive"). Sin `sentiment` se deduce: up = positive, down = negative.
// El color no es el único canal: la flecha y el texto oculto ("sube", "baja", "sin cambios") lo acompañan.
const WORD = { up: 'Sube', down: 'Baja', flat: 'Sin cambios' };
const ICON = { up: 'bi-arrow-up-short', down: 'bi-arrow-down-short', flat: 'bi-dash' };

export default function TrendIndicator({ direction = 'flat', value, sentiment, label, className }) {
  const tone = sentiment ?? (direction === 'up' ? 'positive' : direction === 'down' ? 'negative' : 'neutral');
  return (
    <span className={cx(styles.trend, styles[tone], className)}>
      <Icon name={ICON[direction]} size={16} aria-hidden="true" />
      <span className={styles.srOnly}>{WORD[direction]}: </span>
      {value}
      {label && <span className={styles.label}>{label}</span>}
    </span>
  );
}
