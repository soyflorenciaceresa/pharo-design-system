import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Icon } from '../../icons/icons.jsx';
import Dialog from '../Dialog/Dialog.jsx';
import DataGrid from '../DataGrid/DataGrid.jsx';
import Button from '../Button/Button.jsx';
import TextField from '../Input/TextField/TextField.jsx';
import tf from '../Input/TextField/TextField.module.css';
import styles from './Lookup.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}
const norm = (s) => String(s ?? '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const DEFAULT_COLUMNS = [{ key: 'code', label: 'Código', width: 120 }, { key: 'label', label: 'Denominación' }];

// Lookup — selector de catálogo con búsqueda (código + denominación). Sin frame de Figma — pendiente de validar con diseño.
// Reemplaza el par de TextField / el Dropdown que el kit usaba para Producto, Envase, Ciudad, Tipo, Bandera, etc.
//  · Se escribe el CÓDIGO y al salir del campo (o Enter) se resuelve contra el catálogo: muestra la denominación al lado.
//    Si el código no existe, queda en error ("Código no encontrado") y el valor pasa a null.
//  · El botón de lupa (o ↓ / F4 en el campo) abre un diálogo con buscador y grilla del catálogo; se elige una fila y "Seleccionar".
//  · `value` es el código elegido (o null). `onChange(e)` recibe `{ target: { value: code|null, name }, item }`
//    (misma forma que los demás campos del kit, más `item` con la fila completa o null).
//  · Catálogo local: `options [{ code, label, ...extras }]` (el filtro del diálogo busca en todas las columnas visibles).
//    Catálogo remoto: pasar `onSearch(query)` (el consumidor actualiza `options`) y `loading`; el filtro local se desactiva.
export default function Lookup({
  label, value = null, onChange, options = [], columns = DEFAULT_COLUMNS, placeholder = 'Código',
  dialogTitle, searchPlaceholder = 'Buscar por código o denominación', required = false, disabled = false,
  error = false, helperText, notFoundMessage = 'Código no encontrado', clearable = true, onSearch, loading = false,
  name, id, className,
}) {
  const generatedId = useId();
  const baseId = id || generatedId;
  const helperId = `${baseId}-helper`;
  const descId = `${baseId}-desc`;
  const inputRef = useRef(null);
  const selected = useMemo(() => options.find((o) => String(o.code) === String(value)) ?? null, [options, value]);
  const [text, setText] = useState(value ?? '');
  const [notFound, setNotFound] = useState(false);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [pick, setPick] = useState(null);

  // Si el valor cambia desde afuera (reset de formulario, precarga), el campo lo sigue.
  useEffect(() => { setText(value ?? ''); setNotFound(false); }, [value]);

  const emit = (item) => onChange?.({ target: { value: item ? item.code : null, name }, currentTarget: { value: item ? item.code : null, name }, item });

  function resolve() {
    const t = text.trim();
    if (!t) { setNotFound(false); if (value != null) emit(null); return; }
    const hit = options.find((o) => norm(o.code) === norm(t));
    if (hit) { setNotFound(false); setText(String(hit.code)); if (String(hit.code) !== String(value)) emit(hit); }
    else { setNotFound(true); if (value != null) emit(null); }
  }

  function openDialog() {
    if (disabled) return;
    setQuery(''); setPick(null); setOpen(true);
    onSearch?.('');
  }
  function confirm() {
    const item = options.find((o) => String(o.code) === String(pick));
    if (item) { setNotFound(false); setText(String(item.code)); emit(item); }
    setOpen(false);
    inputRef.current?.focus();
  }
  function clear() {
    setText(''); setNotFound(false); emit(null);
    inputRef.current?.focus();
  }

  const rows = useMemo(() => {
    const base = options.map((o) => ({ ...o, id: o.code }));
    if (onSearch || !query.trim()) return base;
    const q = norm(query);
    return base.filter((o) => columns.some((c) => norm(o[c.key]).includes(q)));
  }, [options, query, columns, onSearch]);

  const invalid = error || notFound;
  const message = notFound ? notFoundMessage : helperText;

  return (
    <div className={cx(tf.field, className)} role="group" aria-labelledby={label ? `${baseId}-label` : undefined}>
      {label && <span id={`${baseId}-label`} className={tf.label}>{label}{required && <span aria-hidden="true"> *</span>}</span>}
      <div className={cx(styles.control, invalid && styles.invalid)} data-disabled={disabled || undefined}>
        <input
          ref={inputRef}
          id={baseId}
          type="text"
          autoComplete="off"
          className={styles.code}
          value={text}
          placeholder={placeholder}
          disabled={disabled}
          aria-label={label ? `${label}: código` : 'Código'}
          aria-required={required || undefined}
          aria-invalid={invalid || undefined}
          aria-describedby={[descId, invalid && message ? helperId : null].filter(Boolean).join(' ')}
          onChange={(e) => { setText(e.target.value); setNotFound(false); }}
          onBlur={resolve}
          onKeyDown={(e) => {
            if (e.key === 'Enter') { e.preventDefault(); resolve(); }
            else if (e.key === 'ArrowDown' || e.key === 'F4') { e.preventDefault(); openDialog(); }
          }}
        />
        <span id={descId} className={styles.desc} aria-live="polite" data-empty={!selected || undefined}>
          {selected ? selected.label : ''}
        </span>
        {clearable && !disabled && (text || value != null) && (
          <button type="button" className={styles.iconBtn} onClick={clear} aria-label="Quitar selección">
            <Icon name="icon-close" size={14} aria-hidden="true" />
          </button>
        )}
        <button type="button" className={cx(styles.iconBtn, styles.search)} onClick={openDialog} disabled={disabled} aria-label={label ? `Buscar ${label}` : 'Buscar en el catálogo'} aria-haspopup="dialog">
          <Icon name="bi-search" size={16} aria-hidden="true" />
        </button>
      </div>
      {invalid && message && <p id={helperId} className={tf.helperText}>{message}</p>}
      {!invalid && helperText && <p id={helperId} className={styles.hint}>{helperText}</p>}

      <Dialog
        open={open}
        size="md"
        title={dialogTitle ?? (label ? `Seleccionar ${label.toLowerCase()}` : 'Seleccionar')}
        onClose={() => setOpen(false)}
        footer={(
          <>
            <Button variant="tertiary" onClick={() => setOpen(false)}>Cancelar</Button>
            <Button onClick={confirm} disabled={pick == null}>Seleccionar</Button>
          </>
        )}
      >
        <div className={styles.dialogBody}>
          <TextField
            label="Buscar"
            value={query}
            placeholder={searchPlaceholder}
            onChange={(e) => { setQuery(e.target.value); onSearch?.(e.target.value); }}
            autoFocus
          />
          <DataGrid
            ariaLabel={dialogTitle ?? label ?? 'Catálogo'}
            searchable={false}
            selectable
            selectionMode="single"
            onSelectionChange={(ids) => setPick(ids[0] ?? null)}
            columns={columns}
            rows={rows}
            pageSize={6}
            loading={loading}
            emptyMessage="Sin coincidencias en el catálogo."
            rowLabel={(row) => `${row.code} ${row.label}`}
          />
        </div>
      </Dialog>
    </div>
  );
}
