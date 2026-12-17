import { useEffect, useId, useRef, useState } from 'react';
import { Icon } from '../../../icons/icons.jsx';
import TextField from '../TextField/TextField.jsx';
import FloatingPanel from '../FloatingPanel/FloatingPanel.jsx';
import styles from './Dropdown.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

export const OTHER_VALUE = '__otro__';

// Dropdown — el ÚNICO selector desplegable del kit (reemplaza a `Select`, `SelectWithOther` y
// `LanguageSelector`). Sin frame de Figma: unifica tres componentes que ya existían; el diseño del
// campo es el de `Select` (mismo box que `TextField`) y el de `variant="compact"` el de la pastilla
// de `LanguageSelector` (Figma 50:38).
// Es un listbox propio (no un <select> nativo) con teclado completo (flechas, Inicio/Fin, Enter,
// Espacio, Escape, letra inicial). `onChange` recibe un objeto con forma de evento
// (`{ target: { value, name } }`), igual que antes con `Select`, así que las pantallas no cambian.
//
// `allowOther`: suma la opción "Otro (escribir manualmente)"; al elegirla aparece un `TextField` para
// el valor propio. `value` pasa a ser `OTHER_VALUE` y el texto va en `otherValue`/`onOtherChange`
// (se guarda aparte para distinguir valores del maestro de valores escritos a mano).
export default function Dropdown({
  label,
  value,
  onChange,
  options = [],
  placeholder = 'Seleccionar...',
  helperText,
  error = false,
  success = false,
  readOnly = false,
  disabled = false,
  variant = 'field',
  icon,
  triggerLabel,
  allowOther = false,
  otherLabel = 'Otro (escribir manualmente)',
  otherValue = '',
  onOtherChange,
  name,
  id,
  className,
  ...rest
}) {
  const generatedId = useId();
  const baseId = id || generatedId;
  const listId = `${baseId}-list`;
  const helperId = `${baseId}-helper`;
  const rootRef = useRef(null);
  const controlRef = useRef(null);
  const wrapRef = useRef(null);
  const listRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);

  const all = allowOther ? [...options, { value: OTHER_VALUE, label: otherLabel }] : options;
  const selectedIndex = all.findIndex((o) => o.value === value);
  const selected = selectedIndex >= 0 ? all[selectedIndex] : null;
  const isOther = allowOther && value === OTHER_VALUE;
  const isCompact = variant === 'compact';

  useEffect(() => {
    if (!open) return undefined;
    function onDocMouseDown(e) {
      if (rootRef.current?.contains(e.target) || wrapRef.current?.contains(e.target)) return;
      setOpen(false);
    }
    document.addEventListener('mousedown', onDocMouseDown);
    return () => document.removeEventListener('mousedown', onDocMouseDown);
  }, [open]);

  useEffect(() => {
    if (open && active >= 0) listRef.current?.children[active]?.scrollIntoView?.({ block: 'nearest' });
  }, [open, active]);

  function openList() {
    if (disabled || readOnly) return;
    setActive(selectedIndex >= 0 ? selectedIndex : 0);
    setOpen(true);
  }

  function choose(i) {
    const opt = all[i];
    if (!opt) return;
    onChange?.({ target: { value: opt.value, name }, currentTarget: { value: opt.value, name } });
    setOpen(false);
  }

  function onKeyDown(e) {
    if (disabled || readOnly) return;
    const last = all.length - 1;
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        if (!open) openList();
        else setActive((a) => Math.min(last, a + 1));
        break;
      case 'ArrowUp':
        e.preventDefault();
        if (!open) openList();
        else setActive((a) => Math.max(0, a - 1));
        break;
      case 'Home':
        if (open) { e.preventDefault(); setActive(0); }
        break;
      case 'End':
        if (open) { e.preventDefault(); setActive(last); }
        break;
      case 'Enter':
      case ' ':
        e.preventDefault();
        if (!open) openList();
        else choose(active);
        break;
      case 'Escape':
        if (open) { e.preventDefault(); e.stopPropagation(); setOpen(false); }
        break;
      case 'Tab':
        setOpen(false);
        break;
      default:
        if (e.key.length === 1 && !e.ctrlKey && !e.metaKey) {
          const from = open ? active + 1 : 0;
          const ch = e.key.toLowerCase();
          const hit = [...all.slice(from), ...all.slice(0, from)].findIndex((o) => String(o.label).toLowerCase().startsWith(ch));
          if (hit >= 0) {
            const i = (from + hit) % all.length;
            if (open) setActive(i); else choose(i);
          }
        }
    }
  }

  const shown = isCompact ? (triggerLabel ?? selected?.label ?? placeholder) : (selected?.label ?? placeholder);

  return (
    <div className={cx(styles.root, className)}>
      <div ref={rootRef} className={cx(styles.field, isCompact && styles.compactField)} data-open={open}>
        {label && !isCompact && (
          <span id={`${baseId}-label`} className={styles.label} onClick={() => !disabled && rootRef.current?.querySelector('button')?.focus()}>
            {label}
          </span>
        )}
        <div className={styles.control} ref={controlRef}>
          <button
            type="button"
            id={baseId}
            role="combobox"
            aria-haspopup="listbox"
            aria-expanded={open}
            aria-controls={listId}
            aria-activedescendant={open && active >= 0 ? `${baseId}-opt-${active}` : undefined}
            aria-labelledby={label && !isCompact ? `${baseId}-label ${baseId}` : undefined}
            aria-invalid={error || undefined}
            aria-describedby={(error || success) && helperText ? helperId : undefined}
            className={cx(styles.trigger, isCompact ? styles.pill : styles.box, !selected && !isCompact && styles.placeholder, error && styles.error, !error && success && styles.success, readOnly && styles.readOnly)}
            disabled={disabled}
            onClick={() => { if (readOnly) return; open ? setOpen(false) : openList(); }}
            aria-readonly={readOnly || undefined}
            onKeyDown={onKeyDown}
            {...rest}
          >
            {icon && <Icon name={icon} size={16} />}
            <span className={styles.value}>{shown}</span>
            {!isCompact && <Icon name="bi-chevron-down" size={16} className={styles.chevron} />}
          </button>
          {open && (
            <FloatingPanel anchorRef={controlRef} panelRef={wrapRef} width={isCompact ? 176 : undefined} align={isCompact ? 'right' : 'left'}>
            <ul ref={listRef} id={listId} role="listbox" aria-labelledby={label ? `${baseId}-label` : undefined} className={cx(styles.panel, isCompact && styles.panelCompact)}>
              {all.map((opt, i) => (
                <li
                  key={opt.value}
                  id={`${baseId}-opt-${i}`}
                  role="option"
                  aria-selected={opt.value === value}
                  className={styles.item}
                  data-active={i === active}
                  data-selected={opt.value === value}
                  onMouseEnter={() => setActive(i)}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => choose(i)}
                >
                  {opt.label}
                </li>
              ))}
            </ul>
            </FloatingPanel>
          )}
        </div>
        {(error || success) && helperText && !isOther && (
          <p id={helperId} className={cx(styles.helperText, !error && styles.helperSuccess)}>{helperText}</p>
        )}
      </div>
      {isOther && (
        <TextField
          aria-label={`${typeof label === 'string' ? label : 'Valor'} — otro`}
          value={otherValue}
          onChange={(e) => onOtherChange?.(e.target.value)}
          placeholder="Escribí el valor"
          error={error}
          helperText={helperText}
          disabled={disabled}
        />
      )}
    </div>
  );
}
