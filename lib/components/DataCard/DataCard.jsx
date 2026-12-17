import { Icon } from '../../icons/icons.jsx';
import TrendIndicator from '../TrendIndicator/TrendIndicator.jsx';
import styles from './DataCard.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

// Etapa 3 (sin frame de Figma — pendiente de validar con diseño). Tarjeta de datos genérica; no crear una por módulo.
// `type`: statistic (un número) | kpi (número + objetivo con barra) | summary (lista etiqueta/valor) | information (texto +
// metadatos) | comparison (actual vs. anterior). Para el KPI de las homes de módulo ya existe CardMetric (con frame de Figma).
// Props: `title`, `description`, `icon`, `value`, `trend` { direction, value, sentiment, label }, `target` (kpi: { value, label },
// `progress` 0–100), `items` (summary [{label,value}]), `previous` (comparison { label, value }), `meta` (nodo, metadatos),
// `footer`, `action` (nodo, p. ej. un enlace/botón), `layout` vertical | horizontal, `selected`, `disabled`,
// `onClick` (la tarjeta pasa a ser un botón), `children`.
export default function DataCard({
  type = 'statistic',
  title,
  description,
  icon,
  value,
  trend,
  progress,
  target,
  items,
  previous,
  meta,
  footer,
  action,
  layout = 'vertical',
  selected = false,
  disabled = false,
  onClick,
  children,
  className,
}) {
  const interactive = Boolean(onClick) && !disabled;
  const Root = interactive ? 'button' : 'div';
  const pct = progress === undefined ? undefined : Math.max(0, Math.min(100, progress));

  return (
    <Root
      type={interactive ? 'button' : undefined}
      onClick={interactive ? onClick : undefined}
      aria-pressed={interactive && selected ? true : undefined}
      aria-disabled={disabled || undefined}
      className={cx(styles.card, layout === 'horizontal' && styles.horizontal, interactive && styles.interactive, selected && styles.selected, disabled && styles.disabled, className)}
    >
      {icon && <span className={styles.icon}><Icon name={icon} size={20} aria-hidden="true" /></span>}
      <div className={styles.body}>
        <div className={styles.head}>
          <span className={styles.title}>{title}</span>
          {action && <span className={styles.action}>{action}</span>}
        </div>
        {description && <span className={styles.description}>{description}</span>}

        {(type === 'statistic' || type === 'kpi' || type === 'comparison') && value !== undefined && (
          <div className={styles.valueRow}>
            <span className={styles.value}>{value}</span>
            {trend && <TrendIndicator {...trend} />}
          </div>
        )}

        {type === 'kpi' && pct !== undefined && (
          <div className={styles.kpi}>
            <div className={styles.track} role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={`Avance de ${title}`}>
              <div className={styles.fill} style={{ width: `${pct}%` }} />
            </div>
            {target && <span className={styles.targetText}>{target.label ?? 'Objetivo'}: {target.value} · {pct}%</span>}
          </div>
        )}

        {type === 'comparison' && previous && (
          <div className={styles.previous}>
            <span className={styles.previousLabel}>{previous.label ?? 'Período anterior'}</span>
            <span className={styles.previousValue}>{previous.value}</span>
          </div>
        )}

        {type === 'summary' && items && (
          <dl className={styles.summary}>
            {items.map((it) => (
              <div key={it.label} className={styles.summaryRow}>
                <dt>{it.label}</dt>
                <dd>{it.value}</dd>
              </div>
            ))}
          </dl>
        )}

        {children}
        {meta && <div className={styles.meta}>{meta}</div>}
        {footer && <div className={styles.footer}>{footer}</div>}
      </div>
    </Root>
  );
}
