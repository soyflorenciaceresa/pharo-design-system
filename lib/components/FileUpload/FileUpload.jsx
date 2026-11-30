import { useEffect, useId, useRef, useState } from 'react';
import { Icon } from '../../icons/icons.jsx';
import Alert from '../Alert/Alert.jsx';
import Button from '../Button/Button.jsx';
import styles from './FileUpload.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

// Sin frame de Figma — rediseñado a partir del patrón *File upload* de eBay Playbook:
// zona para arrastrar y soltar (ícono, título, descripción de lo que se acepta y enlace
// "Elegir archivos") y, debajo, la lista de archivos elegidos (nombre, estado de carga y
// acción de quitar). `<input type="file">` real, oculto a la vista pero accesible.
//
// El kit no tiene backend: no sube nada. El campo valida (tipo y tamaño) y avisa qué archivos
// se eligieron; el estado de carga (`status`) lo controla la pantalla.
//
// Compatibilidad: `value` (nombre del archivo, string) sigue funcionando para un solo archivo;
// `files` es la forma completa (varios archivos, estados).

function matchesAccept(file, accept) {
  if (!accept) return true;
  const rules = accept.split(',').map((r) => r.trim().toLowerCase()).filter(Boolean);
  const name = file.name.toLowerCase();
  const type = (file.type || '').toLowerCase();
  return rules.some((r) => (r.startsWith('.') ? name.endsWith(r) : r.endsWith('/*') ? type.startsWith(r.slice(0, -1)) : type === r));
}

function formatSize(bytes) {
  const mb = bytes / (1024 * 1024);
  if (mb >= 1) return `${Number.isInteger(mb) ? mb : mb.toFixed(1).replace('.', ',')} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

function describeAccept(accept) {
  if (!accept) return '';
  const names = accept
    .split(',')
    .map((r) => r.trim().toLowerCase())
    .filter(Boolean)
    .map((r) => {
      if (r === 'image/*') return 'imágenes';
      if (r === 'video/*') return 'videos';
      if (r === 'audio/*') return 'audios';
      if (r.startsWith('.')) return r.slice(1).toUpperCase();
      return (r.split('/')[1] || r).toUpperCase();
    });
  if (names.length <= 1) return names[0] ?? '';
  return `${names.slice(0, -1).join(', ')} o ${names[names.length - 1]}`;
}

export default function FileUpload({
  label,
  value,
  files,
  onChange,
  onRemove,
  accept,
  multiple = false,
  maxSize,
  maxFiles,
  disabled = false,
  heading,
  description,
  browseLabel,
  error,
  helperText,
  id,
  className,
}) {
  const generatedId = useId();
  const inputId = id || generatedId;
  const inputRef = useRef(null);
  const [dragOver, setDragOver] = useState(false);
  const [rejections, setRejections] = useState([]);

  const list = files ?? (value ? [{ id: 'value', name: value, status: 'done' }] : []);
  const limit = maxFiles ?? (multiple ? Infinity : 1);
  const atLimit = list.length >= limit;

  // Al quitar el último archivo, el foco vuelve al campo (el input reaparece).
  const hadFiles = useRef(list.length > 0);
  useEffect(() => {
    if (hadFiles.current && list.length === 0) inputRef.current?.focus();
    hadFiles.current = list.length > 0;
  }, [list.length]);

  function handleFiles(fileList) {
    const incoming = [...fileList];
    const problems = [];
    let valid = [];
    for (const file of incoming) {
      if (!matchesAccept(file, accept)) problems.push(`${file.name}: el formato no está permitido.`);
      else if (maxSize && file.size > maxSize) problems.push(`${file.name}: supera los ${formatSize(maxSize)}.`);
      else valid.push(file);
    }
    const room = limit - list.length;
    if (valid.length > room) {
      problems.push(room === 1 ? 'Solo se puede elegir un archivo.' : `Solo se pueden elegir ${room} archivos más.`);
      valid = valid.slice(0, room);
    }
    setRejections(problems);
    if (valid.length) onChange?.({ target: { files: valid } });
  }

  function handleInputChange(e) {
    handleFiles(e.target.files);
    e.target.value = '';
  }

  function handleDrop(e) {
    e.preventDefault();
    setDragOver(false);
    if (disabled) return;
    handleFiles(e.dataTransfer.files);
  }

  const noun = multiple ? 'archivos' : 'archivo';
  const headingText = heading ?? `Arrastrá y soltá ${multiple ? 'archivos' : 'un archivo'}`;
  const browseText = browseLabel ?? `Elegir ${noun}`;
  const descriptionText =
    description ??
    ((maxSize || accept)
      ? [maxSize && `Hasta ${formatSize(maxSize)} por archivo.`, accept && `Admite ${describeAccept(accept)}.`].filter(Boolean).join(' ')
      : `Elegí ${multiple ? 'archivos' : 'un archivo'} de tu dispositivo.`);
  const messages = [...rejections, ...(error && helperText ? [helperText] : [])];
  const errorId = `${inputId}-error`;

  return (
    <div className={cx(styles.field, className)}>
      {label && (
        <label htmlFor={inputId} className={styles.label}>
          {label}
        </label>
      )}

      {messages.length > 0 && (
        <Alert
          id={errorId}
          key={messages.join('|')}
          type="error"
          placement="section"
          closable={false}
          title={messages.length > 1 || multiple ? 'No se pudieron agregar algunos archivos' : 'No se pudo agregar el archivo'}
        >
          {messages.map((m, i) => (
            <span key={m}>{i > 0 && <br />}{m}</span>
          ))}
        </Alert>
      )}

      {!atLimit && (
        <>
          <input
            ref={inputRef}
            id={inputId}
            type="file"
            accept={accept}
            multiple={multiple}
            className={styles.input}
            onChange={handleInputChange}
            disabled={disabled}
            aria-describedby={messages.length > 0 ? errorId : undefined}
          />
          <label
            htmlFor={inputId}
            className={cx(styles.zone, dragOver && styles.zoneDrag, disabled && styles.zoneDisabled)}
            onDragOver={(e) => {
              e.preventDefault();
              if (!disabled) setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
          >
            <span className={styles.zoneIcon}>
              <Icon name="bi-upload" size={24} aria-hidden="true" />
            </span>
            <span className={styles.zoneText}>
              <span className={styles.zoneHeading}>{headingText}</span>
              <span className={styles.zoneDescription}>{descriptionText}</span>
              <span className={styles.zoneLink}>{browseText}</span>
            </span>
          </label>
        </>
      )}

      {list.length > 0 && (
        <ul className={styles.list} aria-label="Archivos elegidos">
          {list.map((file, i) => (
            <li key={file.id ?? `${file.name}-${i}`} className={cx(styles.item, file.status === 'error' && styles.itemError)}>
              <span className={styles.itemText}>
                <span className={styles.itemName} title={file.name}>{file.name}</span>
                {file.status === 'error' && file.error && <span className={styles.itemMessage}>{file.error}</span>}
              </span>
              {file.status === 'uploading' && (
                <span role="status" className={styles.spinnerWrap}>
                  <Icon name="icon-spinner" size={20} className={styles.spinner} aria-hidden="true" />
                  <span className={styles.srOnly}>Subiendo {file.name}</span>
                </span>
              )}
              {onRemove && !disabled && (
                <Button
                  variant="tertiary"
                  iconOnly
                  iconStart="icon-close"
                  onClick={() => onRemove(file)}
                  aria-label={`${file.status === 'uploading' ? 'Cancelar la carga de' : 'Quitar'} ${file.name}`}
                />
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
