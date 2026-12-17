import { useMemo, useState } from 'react';
import { Icon } from '../../icons/icons.jsx';
import Avatar from '../Avatar/Avatar.jsx';
import Popover from '../Popover/Popover.jsx';
import SearchBar from '../SearchBar/SearchBar.jsx';
import styles from './TaskAssignment.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

// Etapa 4 (sin frame de Figma — pendiente de validar con diseño). Selector de responsable de una tarea o trámite (Assignment
// Selector). `users`: [{ id, name, role?, src? }]. Controlado: `value` (id, o array de ids con `multiple`) / `onChange(id | ids)`.
// El botón muestra el responsable (avatar + nombre) o "Sin asignar"; el panel tiene buscador y la lista. `unassignable` agrega
// "Quitar responsable" (solo modo simple; en `multiple` se destilda). `label` encabeza el campo. `disabled` / `readOnly`.
// Teclado: Enter abre; Tab recorre; Esc cierra.
export default function TaskAssignment({ users, value, onChange, multiple = false, unassignable = true, label = 'Responsable', placeholder = 'Sin asignar', disabled = false, readOnly = false, className }) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const ids = multiple ? (value ?? []) : value ? [value] : [];
  const selected = users.filter((u) => ids.includes(u.id));
  const shown = useMemo(() => users.filter((u) => `${u.name} ${u.role ?? ''}`.toLowerCase().includes(q.trim().toLowerCase())), [users, q]);

  const pick = (u) => {
    if (multiple) onChange(ids.includes(u.id) ? ids.filter((x) => x !== u.id) : [...ids, u.id]);
    else { onChange(u.id === value ? null : u.id); setOpen(false); }
  };
  const locked = disabled || readOnly;

  return (
    <div className={cx(styles.root, className)}>
      {label && <span className={styles.label}>{label}</span>}
      <Popover
        open={open && !locked}
        onOpenChange={(o) => { setOpen(o); if (!o) setQ(''); }}
        label={label}
        trigger={(p) => (
          <button type="button" className={styles.trigger} disabled={locked} {...p} aria-label={`${label}: ${selected.length ? selected.map((u) => u.name).join(', ') : placeholder}`}>
            {selected.length === 0 && <span className={styles.placeholder}><Icon name="bi-person" size={16} aria-hidden="true" />{placeholder}</span>}
            {selected.slice(0, 3).map((u) => <Avatar key={u.id} name={u.name} src={u.src} size="sm" />)}
            {selected.length > 0 && <span className={styles.names}>{selected.length === 1 ? selected[0].name : `${selected.length} personas`}</span>}
            {!readOnly && <Icon name="bi-chevron-down" size={14} className={styles.chev} aria-hidden="true" />}
          </button>
        )}
      >
        <div className={styles.panel}>
          <SearchBar size="sm" label="Buscar persona" placeholder="Buscar persona…" value={q} onChange={setQ} />
          <ul className={styles.list} aria-label="Personas" aria-multiselectable={multiple || undefined}>
            {shown.map((u) => {
              const on = ids.includes(u.id);
              return (
                <li key={u.id}>
                  <button type="button" className={cx(styles.option, on && styles.on)} aria-pressed={on} onClick={() => pick(u)}>
                    <Avatar name={u.name} src={u.src} size="sm" />
                    <span className={styles.who}><span>{u.name}</span>{u.role && <span className={styles.role}>{u.role}</span>}</span>
                    {on && <Icon name="bi-check-lg" size={16} aria-hidden="true" />}
                  </button>
                </li>
              );
            })}
            {shown.length === 0 && <li className={styles.none}>Sin resultados.</li>}
          </ul>
          {unassignable && !multiple && value && <button type="button" className={styles.clear} onClick={() => { onChange(null); setOpen(false); }}>Quitar responsable</button>}
        </div>
      </Popover>
    </div>
  );
}
