import { Fragment } from 'react';
import { Icon } from '../../icons/icons.jsx';
import Skeleton from '../Skeleton/Skeleton.jsx';
import styles from './SearchResults.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

// Resalta (con <mark>) las apariciones de `query` en `text`, sin distinguir mayúsculas ni tildes ("buque" encuentra "Búque").
export function highlight(text, query) {
  const q = (query || '').trim();
  if (!q || typeof text !== 'string') return text;
  const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const nt = norm(text);
  const nq = norm(q);
  const parts = [];
  let from = 0;
  let idx = nt.indexOf(nq, from);
  while (idx !== -1) {
    if (idx > from) parts.push(text.slice(from, idx));
    parts.push(<mark key={idx} className={styles.mark}>{text.slice(idx, idx + q.length)}</mark>);
    from = idx + q.length;
    idx = nt.indexOf(nq, from);
  }
  parts.push(text.slice(from));
  return parts;
}

// Etapa 4 (sin frame de Figma — pendiente de validar con diseño). Lista de resultados de una búsqueda (Search Result Item
// incluido). `results`: [{ id, title, description?, type?, meta?, icon?, href? }]; `query` se resalta en título y
// descripción. `groupBy="type"` agrupa con encabezados. Con `href` el ítem es un enlace; si no, un botón que llama a
// `onSelect(item)`. `loading` muestra esqueletos; sin resultados, `emptyState` (nodo) o un texto con la consulta.
export default function SearchResults({ results, query, groupBy, onSelect, loading = false, emptyState, className }) {
  if (loading) {
    return (
      <div className={cx(styles.root, className)} aria-busy="true">
        {[0, 1, 2].map((i) => <div key={i} className={styles.skeleton}><Skeleton width="40%" /><Skeleton lines={2} width="80%" /></div>)}
      </div>
    );
  }
  if (!results.length) {
    return (
      <div className={cx(styles.root, className)} role="status">
        {emptyState ?? <p className={styles.empty}>{query ? `No encontramos resultados para "${query}".` : 'No hay resultados.'}</p>}
      </div>
    );
  }
  const groups = groupBy === 'type'
    ? [...results.reduce((m, r) => m.set(r.type ?? 'Otros', [...(m.get(r.type ?? 'Otros') ?? []), r]), new Map())]
    : [[null, results]];

  const item = (r) => {
    const Tag = r.href ? 'a' : 'button';
    const props = r.href ? { href: r.href } : { type: 'button', onClick: () => onSelect?.(r) };
    return (
      <Tag className={styles.item} {...props}>
        {r.icon && <span className={styles.icon}><Icon name={r.icon} size={18} aria-hidden="true" /></span>}
        <span className={styles.body}>
          <span className={styles.title}>{highlight(r.title, query)}</span>
          {r.description && <span className={styles.desc}>{highlight(r.description, query)}</span>}
        </span>
        {r.meta && <span className={styles.meta}>{r.meta}</span>}
      </Tag>
    );
  };

  return (
    <div className={cx(styles.root, className)}>
      <p className={styles.count} role="status">{results.length} {results.length === 1 ? 'resultado' : 'resultados'}{query ? ` para "${query}"` : ''}</p>
      {groups.map(([type, list]) => (
        <Fragment key={type ?? 'all'}>
          {type && <h3 className={styles.group}>{type} <span className={styles.groupCount}>({list.length})</span></h3>}
          <ul className={styles.list}>{list.map((r) => <li key={r.id}>{item(r)}</li>)}</ul>
        </Fragment>
      ))}
    </div>
  );
}
