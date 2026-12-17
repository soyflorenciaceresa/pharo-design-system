import { useId, useRef, useState } from 'react';
import { Icon } from '../../icons/icons.jsx';
import Spinner from '../Spinner/Spinner.jsx';
import styles from './SearchBar.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

// Etapa 4 (sin frame de Figma — pendiente de validar con diseño). Campo de búsqueda de una pantalla o lista, con
// sugerencias opcionales. NO es el `Buscador` de la TopBar (ese manda la consulta al asistente de IA).
// Controlado o no: `value` / `onChange(texto)`; sin `value` guarda su propio texto. `onSearch(texto)` al apretar Enter.
// `suggestions`: strings o { id?, label, description?, icon? } (filtrado y orden los decide la pantalla, que es quien sabe
// buscar); `onSuggestionSelect(sugerencia)` al elegir una (si no hay, completa el campo y dispara onSearch).
// `suggestionsTitle` (ej. "Búsquedas recientes") encabeza la lista. `loading` muestra un spinner. `size` md | sm.
// Teclado: ↓ ↑ recorren, Enter elige, Esc cierra y, con la lista cerrada, borra el texto. ARIA combobox + listbox.
export default function SearchBar({
  value,
  onChange,
  onSearch,
  suggestions = [],
  onSuggestionSelect,
  suggestionsTitle,
  placeholder = 'Buscar…',
  label = 'Buscar',
  loading = false,
  disabled = false,
  size = 'md',
  className,
}) {
  const id = useId();
  const inputRef = useRef(null);
  const [inner, setInner] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const text = value ?? inner;
  const items = suggestions.map((s) => (typeof s === 'string' ? { label: s } : s));
  const showList = open && items.length > 0;

  const setText = (v) => { if (value === undefined) setInner(v); onChange?.(v); };
  const choose = (item) => {
    setOpen(false); setActive(-1);
    if (onSuggestionSelect) onSuggestionSelect(item);
    else { setText(item.label); onSearch?.(item.label); }
  };
  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setOpen(true); setActive((a) => (items.length ? (a + 1) % items.length : -1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setOpen(true); setActive((a) => (items.length ? (a <= 0 ? items.length - 1 : a - 1) : -1)); }
    else if (e.key === 'Enter') { e.preventDefault(); if (showList && active >= 0) choose(items[active]); else { setOpen(false); onSearch?.(text.trim()); } }
    else if (e.key === 'Escape') { if (showList) { e.stopPropagation(); setOpen(false); setActive(-1); } else if (text) { setText(''); } }
  };

  return (
    <div className={cx(styles.root, size === 'sm' && styles.sm, className)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) { setOpen(false); setActive(-1); } }}>
      <div className={cx(styles.box, disabled && styles.disabled)} role="search">
        <Icon name="bi-search" size={16} className={styles.icon} aria-hidden="true" />
        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-expanded={showList}
          aria-controls={`${id}-list`}
          aria-autocomplete={items.length ? 'list' : undefined}
          aria-activedescendant={showList && active >= 0 ? `${id}-opt-${active}` : undefined}
          aria-label={label}
          className={styles.input}
          value={text}
          placeholder={placeholder}
          disabled={disabled}
          onChange={(e) => { setText(e.target.value); setOpen(true); setActive(-1); }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
        />
        {loading && <Spinner size="sm" />}
        {text && !disabled && (
          <button type="button" className={styles.clear} aria-label="Borrar búsqueda" onClick={() => { setText(''); inputRef.current?.focus(); }}>
            <Icon name="bi-x-lg" size={14} aria-hidden="true" />
          </button>
        )}
      </div>
      {showList && (
        <div className={styles.panel}>
          {suggestionsTitle && <div className={styles.title}>{suggestionsTitle}</div>}
          <ul id={`${id}-list`} role="listbox" aria-label="Sugerencias" className={styles.list}>
            {items.map((it, i) => (
              <li key={it.id ?? it.label} id={`${id}-opt-${i}`} role="option" aria-selected={i === active} className={cx(styles.option, i === active && styles.active)} onMouseDown={(e) => e.preventDefault()} onClick={() => choose(it)}>
                {it.icon && <Icon name={it.icon} size={16} className={styles.optIcon} aria-hidden="true" />}
                <span className={styles.optText}>
                  <span>{it.label}</span>
                  {it.description && <span className={styles.optDesc}>{it.description}</span>}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
      <span className={styles.srOnly} role="status">{showList ? `${items.length} sugerencias` : ''}</span>
    </div>
  );
}
