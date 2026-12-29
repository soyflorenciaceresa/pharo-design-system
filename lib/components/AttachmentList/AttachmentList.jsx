import { Icon } from '../../icons/icons.jsx';
import Progress from '../Progress/Progress.jsx';
import Button from '../Button/Button.jsx';
import Tooltip from '../Tooltip/Tooltip.jsx';
import styles from './AttachmentList.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

// Etapa 3 (sin frame de Figma — pendiente de validar con diseño). Utilidades compartidas con DocumentCard / FilePreview.
export function fileKind(item) {
  const name = (item?.name || '').toLowerCase();
  const type = (item?.type || '').toLowerCase();
  if (type.startsWith('image/') || /\.(png|jpe?g|gif|webp|svg)$/.test(name)) return 'image';
  if (type === 'application/pdf' || name.endsWith('.pdf')) return 'pdf';
  if (/\.(xlsx?|csv)$/.test(name) || type.includes('spreadsheet') || type.includes('excel')) return 'sheet';
  return 'other';
}
export const KIND_ICON = { image: 'bi-file-earmark-image', pdf: 'bi-file-earmark-pdf', sheet: 'bi-file-earmark-spreadsheet', other: 'bi-file-earmark' };
export function formatBytes(size) {
  if (typeof size !== 'number') return size ?? '';
  const mb = size / (1024 * 1024);
  if (mb >= 1) return `${mb.toFixed(1).replace('.', ',')} MB`;
  return `${Math.max(1, Math.round(size / 1024))} KB`;
}

// Lista de archivos adjuntos ya elegidos o subidos. `items`: [{ id, name, size (bytes o texto), type, status, progress, error }]
// con `status` uploaded (default) | uploading (muestra `progress` 0–100) | error (muestra `error`).
// Acciones por ítem (opcionales, solo si hay callback): `onPreview(item)`, `onDownload(item)`, `onRemove(item)` (oculto con `readOnly`).
export default function AttachmentList({ items, onPreview, onDownload, onRemove, readOnly = false, emptyText = 'No hay archivos adjuntos.', className }) {
  if (!items.length) return <p className={styles.empty}>{emptyText}</p>;
  return (
    <ul className={cx(styles.list, className)} aria-label="Archivos adjuntos">
      {items.map((it) => {
        const status = it.status ?? 'uploaded';
        return (
          <li key={it.id} className={cx(styles.item, status === 'error' && styles.error)}>
            <span className={styles.icon}><Icon name={KIND_ICON[fileKind(it)]} size={20} aria-hidden="true" /></span>
            <div className={styles.info}>
              <span className={styles.name}>{it.name}</span>
              {status === 'uploading' ? (
                <Progress value={it.progress ?? 0} label={`Subiendo ${it.name}`} showValue />
              ) : (
                <span className={styles.meta} role={status === 'error' ? 'alert' : undefined}>
                  {status === 'error' ? it.error ?? 'No se pudo subir el archivo.' : formatBytes(it.size)}
                </span>
              )}
            </div>
            <div className={styles.actions}>
              {onPreview && status === 'uploaded' && <Tooltip content={`Ver ${it.name}`}><Button variant="tertiary" iconOnly iconStart="bi-eye" aria-label={`Ver ${it.name}`} size="sm" onClick={() => onPreview(it)} /></Tooltip>}
              {onDownload && status === 'uploaded' && <Tooltip content={`Descargar ${it.name}`}><Button variant="tertiary" iconOnly iconStart="bi-download" aria-label={`Descargar ${it.name}`} size="sm" onClick={() => onDownload(it)} /></Tooltip>}
              {onRemove && !readOnly && <Tooltip content={`Quitar ${it.name}`}><Button variant="tertiary" iconOnly iconStart="bi-trash" aria-label={`Quitar ${it.name}`} size="sm" onClick={() => onRemove(it)} /></Tooltip>}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
