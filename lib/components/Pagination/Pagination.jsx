import { useId } from 'react';
import { Icon } from '../../icons/icons.jsx';
import styles from './Pagination.module.css';

// Paginación. API original (`page`, `totalPages`, `onPrevious`, `onNext`) sin cambios. Extensiones sin frame de
// Figma: `total` + `pageSize` muestran el rango "1–10 de 87"; `pageSizeOptions` + `onPageSizeChange(n)` agregan el
// selector "Filas por página" (select nativo, accesible).
export default function Pagination({ page, totalPages, onPrevious, onNext, total, pageSize, pageSizeOptions, onPageSizeChange }) {
  const sizeId = useId();
  const showRange = typeof total === 'number' && typeof pageSize === 'number';
  const from = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const to = showRange ? Math.min(total, page * pageSize) : 0;
  return (
    <div className={styles.pagination}>
      {pageSizeOptions && onPageSizeChange && (
        <div className={styles.size}>
          <label htmlFor={sizeId} className={styles.label}>Filas por página</label>
          <select id={sizeId} className={styles.select} value={pageSize} onChange={(e) => onPageSizeChange(Number(e.target.value))}>
            {pageSizeOptions.map((n) => <option key={n} value={n}>{n}</option>)}
          </select>
        </div>
      )}
      {showRange && <span className={styles.label} aria-live="polite">{from}–{to} de {total}</span>}
      <button
        type="button"
        className={styles.chevron}
        onClick={onPrevious}
        disabled={page <= 1}
        aria-label="Página anterior"
      >
        <Icon name="bi-chevron-left" size={16} />
      </button>
      <span className={styles.label}>{page} de {totalPages}</span>
      <button
        type="button"
        className={styles.chevron}
        onClick={onNext}
        disabled={page >= totalPages}
        aria-label="Página siguiente"
      >
        <Icon name="bi-chevron-right" size={16} />
      </button>
    </div>
  );
}
