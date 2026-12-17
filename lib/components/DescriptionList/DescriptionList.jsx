import styles from './DescriptionList.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

// Etapa 3 (sin frame de Figma — pendiente de validar con diseño). Lista de pares etiqueta / valor para pantallas de
// detalle y vistas de solo lectura (Key-Value, Property List, Metadata). `items`: [{ label, value, span? }] — `value`
// puede ser un nodo (Badge, link). Sin valor muestra "—". `columns` 1 | 2 | 3; `layout="inline"` pone la etiqueta a la
// izquierda en una sola columna. Usa <dl>/<dt>/<dd>.
export default function DescriptionList({ items, columns = 2, layout = 'stacked', className }) {
  return (
    <dl
      className={cx(styles.list, layout === 'inline' && styles.inline, className)}
      style={layout === 'inline' ? undefined : { '--dl-columns': columns }}
    >
      {items.map((it) => (
        <div key={it.label} className={styles.pair} style={it.span ? { gridColumn: `span ${it.span}` } : undefined}>
          <dt className={styles.term}>{it.label}</dt>
          <dd className={styles.value}>{it.value === undefined || it.value === null || it.value === '' ? '—' : it.value}</dd>
        </div>
      ))}
    </dl>
  );
}
