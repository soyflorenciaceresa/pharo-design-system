import { useState } from 'react';
import Button from '../Button/Button.jsx';
import Popover from '../Popover/Popover.jsx';
import TextField from '../Input/TextField/TextField.jsx';
import { Icon } from '../../icons/icons.jsx';
import Tooltip from '../Tooltip/Tooltip.jsx';
import styles from './SavedFilters.module.css';

// Etapa 4 (sin frame de Figma — pendiente de validar con diseño). Filtros guardados ("vistas"): una lista que el usuario aplica
// con un clic, y un formulario para guardar el filtro actual con un nombre. No persiste nada: la pantalla guarda lo que
// recibe en `onSave`. `filters`: [{ id, name, description? }]; `activeId` marca el aplicado; `onSelect(id | null)`;
// `onSave(nombre)` (solo si `canSave`, p. ej. hay filtros activos); `onDelete(id)`. Nombre obligatorio, sin repetir.
export default function SavedFilters({ filters, activeId, onSelect, onSave, onDelete, canSave = true, maxNameLength = 40, className }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const active = filters.find((f) => f.id === activeId);

  const save = () => {
    const n = name.trim();
    if (!n) { setError('Escribí un nombre'); return; }
    if (filters.some((f) => f.name.toLowerCase() === n.toLowerCase())) { setError('Ya existe un filtro con ese nombre'); return; }
    onSave?.(n);
    setName(''); setError('');
  };

  return (
    <Popover
      open={open}
      onOpenChange={setOpen}
      label="Filtros guardados"
      className={className}
      trigger={(p) => <Button variant="secondary" iconStart="bi-bookmark" {...p}>{active ? active.name : 'Filtros guardados'}{filters.length > 0 && !active ? ` (${filters.length})` : ''}</Button>}
    >
      <div className={styles.panel}>
        {filters.length === 0 ? (
          <p className={styles.empty}>Todavía no guardaste filtros.</p>
        ) : (
          <ul className={styles.list} aria-label="Filtros guardados">
            {filters.map((f) => (
              <li key={f.id} className={styles.row}>
                <button type="button" className={styles.item} aria-pressed={f.id === activeId} onClick={() => { onSelect?.(f.id === activeId ? null : f.id); setOpen(false); }}>
                  <Icon name={f.id === activeId ? 'bi-bookmark-fill' : 'bi-bookmark'} size={14} aria-hidden="true" />
                  <span className={styles.text}><span>{f.name}</span>{f.description && <span className={styles.desc}>{f.description}</span>}</span>
                </button>
                {onDelete && <Tooltip content={`Eliminar filtro ${f.name}`}><Button variant="tertiary" iconOnly iconStart="bi-trash" aria-label={`Eliminar filtro ${f.name}`} size="sm" onClick={() => onDelete(f.id)} /></Tooltip>}
              </li>
            ))}
          </ul>
        )}
        {onSave && (
          <div className={styles.save}>
            <TextField label="Guardar filtro actual" placeholder="Nombre del filtro" value={name} maxLength={maxNameLength} disabled={!canSave} error={Boolean(error)} helperText={error || (!canSave ? 'Aplicá algún filtro para poder guardarlo.' : undefined)}
              onChange={(e) => { setName(e.target.value); setError(''); }} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); save(); } }} />
            <Button size="sm" onClick={save} disabled={!canSave}>Guardar</Button>
          </div>
        )}
      </div>
    </Popover>
  );
}
