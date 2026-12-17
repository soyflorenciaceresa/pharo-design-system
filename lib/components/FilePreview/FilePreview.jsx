import { Icon } from '../../icons/icons.jsx';
import Button from '../Button/Button.jsx';
import Dialog from '../Dialog/Dialog.jsx';
import { fileKind, KIND_ICON, formatBytes } from '../AttachmentList/AttachmentList.jsx';
import styles from './FilePreview.module.css';

// Etapa 3 (sin frame de Figma — pendiente de validar con diseño). Vista previa de un archivo en un Dialog.
// `file` { name, type, url, size }: imagen → <img>; PDF → visor del navegador (<iframe>); el resto no se previsualiza y
// ofrece descargar. `open` / `onClose`; `onDownload(file)` agrega el botón "Descargar". Sin `file.url` muestra el aviso.
export default function FilePreview({ open, file, onClose, onDownload }) {
  if (!file) return null;
  const kind = fileKind(file);
  return (
    <Dialog
      open={open}
      title={file.name}
      onClose={onClose}
      footer={
        <>
          {onDownload && <Button variant="secondary" iconStart="bi-download" onClick={() => onDownload(file)}>Descargar</Button>}
          <Button onClick={onClose}>Cerrar</Button>
        </>
      }
    >
      <div className={styles.stage}>
        {file.url && kind === 'image' && <img src={file.url} alt={file.name} className={styles.image} />}
        {file.url && kind === 'pdf' && <iframe src={file.url} title={`Vista previa de ${file.name}`} className={styles.frame} />}
        {(!file.url || (kind !== 'image' && kind !== 'pdf')) && (
          <div className={styles.fallback}>
            <Icon name={KIND_ICON[kind]} size={40} aria-hidden="true" />
            <p className={styles.fallbackText}>No hay vista previa disponible para este archivo.{file.size ? ` (${formatBytes(file.size)})` : ''}</p>
          </div>
        )}
      </div>
    </Dialog>
  );
}
