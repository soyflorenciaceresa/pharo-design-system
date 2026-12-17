import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Icon } from '../../icons/icons.jsx';
import useFocusTrap from '../../utils/useFocusTrap.js';
import styles from './CommandMenu.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}
const norm = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

// Paleta de comandos (estilo ⌘K): buscador + lista de acciones/destinos agrupados. Sin frame de Figma. Es
// controlada: la pantalla decide cuándo abrirla (el atajo Ctrl/⌘+K lo registra el consumidor, ver `useCommandShortcut`).
// `commands`: [{ id, label, group?, icon?, shortcut?, keywords?: string[], onSelect }]. Filtra por label + keywords
// (sin tildes ni mayúsculas). ↑ ↓ mueven, Enter ejecuta (y cierra), Esc cierra.
export default function CommandMenu({ open, onClose, commands = [], placeholder = 'Buscar una acción o pantalla…', emptyMessage = 'Sin resultados.' }) {
  const panelRef = useRef(null);
  const listRef = useRef(null);
  const listId = useId();
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  useFocusTrap(panelRef, open);

  const filtered = useMemo(() => {
    const q = norm(query.trim());
    if (!q) return commands;
    return commands.filter((c) => norm([c.label, ...(c.keywords || [])].join(' ')).includes(q));
  }, [commands, query]);

  useEffect(() => { if (open) { setQuery(''); setActive(0); } }, [open]);
  useEffect(() => { listRef.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView?.({ block: 'nearest' }); }, [active]);

  if (!open) return null;

  const run = (c) => { if (!c) return; onClose?.(); c.onSelect?.(c); };
  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(filtered.length - 1, a + 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(0, a - 1)); }
    else if (e.key === 'Enter') { e.preventDefault(); run(filtered[active]); }
    else if (e.key === 'Escape') { e.preventDefault(); onClose?.(); }
  };

  let lastGroup;
  return (
    <div className={styles.overlay} onMouseDown={(e) => { if (e.target === e.currentTarget) onClose?.(); }}>
      <div ref={panelRef} className={styles.panel} role="dialog" aria-modal="true" aria-label="Paleta de comandos" onKeyDown={onKeyDown}>
        <div className={styles.search}>
          <Icon name="bi-search" size={16} />
          <input
            data-autofocus
            className={styles.input}
            role="combobox"
            aria-expanded="true"
            aria-controls={listId}
            aria-activedescendant={filtered[active] ? `${listId}-${filtered[active].id}` : undefined}
            aria-label="Buscar comando"
            placeholder={placeholder}
            value={query}
            onChange={(e) => { setQuery(e.target.value); setActive(0); }}
          />
        </div>
        <ul ref={listRef} id={listId} role="listbox" className={styles.list}>
          {filtered.length === 0 && <li className={styles.empty} role="presentation">{emptyMessage}</li>}
          {filtered.map((c, i) => {
            const header = c.group && c.group !== lastGroup ? c.group : null;
            lastGroup = c.group;
            return (
              <li key={c.id} role="presentation">
                {header && <div className={styles.group} role="presentation">{header}</div>}
                <div
                  id={`${listId}-${c.id}`} data-index={i} role="option" aria-selected={i === active}
                  className={cx(styles.item, i === active && styles.active)}
                  onMouseEnter={() => setActive(i)} onClick={() => run(c)}
                >
                  {c.icon && <span className={styles.icon} aria-hidden="true"><Icon name={c.icon} size={16} /></span>}
                  <span className={styles.label}>{c.label}</span>
                  {c.shortcut && <kbd className={styles.kbd}>{c.shortcut}</kbd>}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

// Registra Ctrl/⌘ + K y llama a `onTrigger`. Uso: useCommandShortcut(() => setOpen(true)).
export function useCommandShortcut(onTrigger) {
  useEffect(() => {
    const onKey = (e) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); onTrigger(); } };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onTrigger]);
}
