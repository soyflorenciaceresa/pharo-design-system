import { useEffect, useId, useRef, useState } from 'react';
import { Icon } from '../../icons/icons.jsx';
import Button from '../Button/Button.jsx';
import styles from './ImageUpload.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

// Etapa 3 (sin frame de Figma — pendiente de validar con diseño). Carga de UNA imagen con vista previa (logo, foto de
// perfil, sello). Para varios archivos o documentos, FileUpload. No sube nada: valida tipo y tamaño y entrega el archivo.
// Controlado: `value` (url de la imagen o null) / `onChange(file, previewUrl)` / `onRemove()`.
// `shape` square | circle, `size` (px), `accept` (default image/*), `maxSize` (bytes, default 2 MB), `label`, `helperText`,
// `error` (string), `disabled`, `readOnly` (sin cambiar ni quitar). Soltar un archivo sobre la zona también lo carga.
export default function ImageUpload({ value, onChange, onRemove, label, helperText, error, shape = 'square', size = 120, accept = 'image/*', maxSize = 2 * 1024 * 1024, disabled = false, readOnly = false, alt = '', className }) {
  const id = useId();
  const inputRef = useRef(null);
  const [drag, setDrag] = useState(false);
  const [localError, setLocalError] = useState('');
  const [preview, setPreview] = useState(value ?? null);
  useEffect(() => setPreview(value ?? null), [value]);

  const message = error || localError;
  const locked = disabled || readOnly;

  const take = (file) => {
    if (!file || locked) return;
    if (!file.type.startsWith('image/')) { setLocalError('El archivo debe ser una imagen.'); return; }
    if (file.size > maxSize) { setLocalError(`La imagen supera los ${Math.round(maxSize / (1024 * 1024))} MB.`); return; }
    setLocalError('');
    const url = URL.createObjectURL(file);
    setPreview(url);
    onChange?.(file, url);
  };

  return (
    <div className={cx(styles.root, className)}>
      {label && <span className={styles.label} id={`${id}-label`}>{label}</span>}
      <div className={styles.row}>
        <div
          className={cx(styles.zone, shape === 'circle' && styles.circle, drag && styles.drag, message && styles.hasError, locked && styles.locked)}
          style={{ width: size, height: size }}
          onDragOver={(e) => { if (locked) return; e.preventDefault(); setDrag(true); }}
          onDragLeave={() => setDrag(false)}
          onDrop={(e) => { e.preventDefault(); setDrag(false); take(e.dataTransfer.files?.[0]); }}
        >
          {preview ? (
            <img src={preview} alt={alt} className={styles.img} />
          ) : (
            <span className={styles.placeholder}><Icon name="bi-image" size={28} aria-hidden="true" /><span>Arrastrá una imagen</span></span>
          )}
        </div>
        {!readOnly && (
          <div className={styles.actions}>
            <Button variant="secondary" size="sm" disabled={disabled} onClick={() => inputRef.current?.click()}>{preview ? 'Cambiar' : 'Elegir imagen'}</Button>
            {preview && <Button variant="tertiary" size="sm" disabled={disabled} onClick={() => { setPreview(null); setLocalError(''); onRemove?.(); }}>Quitar</Button>}
          </div>
        )}
        <input ref={inputRef} id={id} type="file" accept={accept} className={styles.input} tabIndex={-1} aria-labelledby={label ? `${id}-label` : undefined} onChange={(e) => { take(e.target.files?.[0]); e.target.value = ''; }} />
      </div>
      {message ? <p className={styles.error} role="alert">{message}</p> : helperText && <p className={styles.helper}>{helperText}</p>}
    </div>
  );
}
