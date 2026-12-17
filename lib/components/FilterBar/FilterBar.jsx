import { useEffect, useId, useMemo, useState } from 'react';
import Button from '../Button/Button.jsx';
import Chip from '../Chip/Chip.jsx';
import TextField from '../Input/TextField/TextField.jsx';
import Dropdown from '../Input/Dropdown/Dropdown.jsx';
import MultiSelect from '../Input/MultiSelect/MultiSelect.jsx';
import DateRangePicker from '../Input/DateRangePicker/DateRangePicker.jsx';
import styles from './FilterBar.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

const isEmpty = (v) => v === undefined || v === null || v === '' || (Array.isArray(v) && v.length === 0) || (typeof v === 'object' && !Array.isArray(v) && !v.start && !v.end);

// Cantidad de filtros con valor. Útil para mostrar "Filtros (3)" fuera de la barra.
export function countActiveFilters(value = {}) {
  return Object.values(value).filter((v) => !isEmpty(v)).length;
}

// Texto legible del valor de un filtro (para los chips): "Estado: Activo", "Puertos: Rosario, Zárate".
export function describeFilter(filter, v) {
  const labelOf = (val) => filter.options?.find((o) => String(o.value) === String(val))?.label ?? val;
  let text;
  if (filter.type === 'multiselect') text = (v ?? []).map(labelOf).join(', ');
  else if (filter.type === 'dateRange') text = [v?.start, v?.end].filter(Boolean).join(' → ');
  else if (filter.type === 'select') text = labelOf(v);
  else text = String(v);
  return `${filter.label}: ${text}`;
}

// Etapa 4 (sin frame de Figma — pendiente de validar con diseño). Barra de filtros de una lista. Controlada por valores:
// `filters` [{ key, label, type: select | multiselect | text | dateRange, options?, placeholder? }], `value` ({ [key]: valor }),
// `onChange(nuevoValor)`.
// `mode` instant (cada cambio se aplica) | manual (se edita un borrador y se aplica con "Aplicar"; "Limpiar" lo vacía).
// `layout` inline (controles en una fila que parte) | expanded (botón "Filtros (n)" que despliega un panel).
// `showChips`: chips removibles de los filtros aplicados. `onSave(valor)`: agrega "Guardar filtro" (ver SavedFilters).
// `startSlot`: nodo antes de los filtros (típicamente un SearchBar). El contador de filtros activos es un status accesible.
export default function FilterBar({ filters, value, onChange, mode = 'instant', layout = 'inline', showChips = true, onSave, startSlot, applyLabel = 'Aplicar', clearLabel = 'Limpiar', className }) {
  const id = useId();
  const manual = mode === 'manual';
  const [draft, setDraft] = useState(value);
  const [open, setOpen] = useState(layout === 'inline');
  useEffect(() => setDraft(value), [value]);
  useEffect(() => setOpen(layout === 'inline'), [layout]);

  const shown = manual ? draft : value;
  const count = countActiveFilters(value);
  const dirty = manual && JSON.stringify(draft) !== JSON.stringify(value);
  const set = (key, v) => {
    const next = { ...shown };
    if (isEmpty(v)) delete next[key]; else next[key] = v;
    if (manual) setDraft(next); else onChange(next);
  };
  const apply = () => onChange(draft);
  const clear = () => { setDraft({}); onChange({}); };
  const chips = useMemo(() => filters.filter((f) => !isEmpty(value[f.key])), [filters, value]);

  const control = (f) => {
    const v = shown[f.key];
    if (f.type === 'multiselect') return <MultiSelect label={f.label} placeholder={f.placeholder ?? 'Elegir…'} options={f.options ?? []} value={v ?? []} onChange={(e) => set(f.key, e.target.value)} />;
    if (f.type === 'dateRange') return <DateRangePicker label={f.label} value={v ?? { start: '', end: '' }} onChange={(e) => set(f.key, e.target.value)} />;
    if (f.type === 'text') return <TextField label={f.label} placeholder={f.placeholder ?? 'Escribir…'} value={v ?? ''} onChange={(e) => set(f.key, e.target.value)} />;
    return <Dropdown label={f.label} placeholder={f.placeholder ?? 'Todos'} options={[{ value: '', label: 'Todos' }, ...(f.options ?? [])]} value={v ?? ''} onChange={(e) => set(f.key, e.target.value)} />;
  };

  return (
    <div className={cx(styles.root, className)}>
      <div className={styles.top}>
        {startSlot && <div className={styles.start}>{startSlot}</div>}
        {layout === 'expanded' && (
          <Button variant="secondary" iconStart="bi-funnel" aria-expanded={open} aria-controls={`${id}-panel`} onClick={() => setOpen((o) => !o)}>
            Filtros{count > 0 ? ` (${count})` : ''}
          </Button>
        )}
        {layout === 'inline' && count > 0 && <span className={styles.counter} role="status">{count} {count === 1 ? 'filtro activo' : 'filtros activos'}</span>}
        <span className={styles.srOnly} role="status">{layout === 'expanded' ? `${count} filtros activos` : ''}</span>
        {onSave && count > 0 && <Button variant="tertiary" iconStart="bi-bookmark" onClick={() => onSave(value)}>Guardar filtro</Button>}
        {!manual && count > 0 && <Button variant="tertiary" onClick={clear}>{clearLabel}</Button>}
      </div>

      {open && (
        <div id={`${id}-panel`} className={cx(styles.panel, layout === 'inline' && styles.inline)} role="group" aria-label="Filtros">
          {filters.map((f) => <div key={f.key} className={styles.field}>{control(f)}</div>)}
          {manual && (
            <div className={styles.actions}>
              <Button variant="tertiary" onClick={clear} disabled={!count && !countActiveFilters(draft)}>{clearLabel}</Button>
              <Button onClick={apply} disabled={!dirty}>{applyLabel}</Button>
            </div>
          )}
        </div>
      )}

      {showChips && chips.length > 0 && (
        <ul className={styles.chips} aria-label="Filtros aplicados">
          {chips.map((f) => (
            <li key={f.key}><Chip onRemove={() => { const n = { ...value }; delete n[f.key]; onChange(n); }} removeLabel={`Quitar filtro ${f.label}`}>{describeFilter(f, value[f.key])}</Chip></li>
          ))}
        </ul>
      )}
    </div>
  );
}
