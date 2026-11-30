import { useMemo } from 'react';
import Checkbox from '../Checkbox/Checkbox.jsx';
import styles from './CheckboxList.module.css';

// Sin frame de Figma — no existía un checklist de selección múltiple en el
// kit todavía (las cards `CardModule` con `selectable` son una grilla con ícono/acento,
// pensada para catálogos con identidad visual propia como los módulos; acá
// el catálogo es una lista simple de nombres — empresas, perfiles, roles —
// sin ícono/acento por ítem, así que una lista liviana encaja mejor que
// forzar cards).
//
// Cada ítem es un `Checkbox` liso — mismo formato que "Inactivo"/"Bloqueado"
// (sin borde de fila, sin hover, sin look de grilla/tabla): una lista
// `display:flex; flex-direction: column; gap` apilando Checkbox. **No lleva
// buscador**: si el catálogo es largo, la pantalla pone su propio campo de
// búsqueda arriba y le pasa a `items` la lista ya filtrada (ver
// `modules/Main/SearchableCheckboxList.jsx`). Los ítems filtrados siguen
// seleccionados en `selectedIds`: el componente no los toca.
//
// Controlado (`selectedIds`/`onChange`) a diferencia de la selección de
// DataGrid (que es semi-controlada/transitoria) — acá el formulario que lo
// usa necesita persistir la selección al guardar, así que no puede vivir
// solo como estado interno.
export default function CheckboxList({
  items = [],
  selectedIds = [],
  onChange,
  emptyMessage = 'No se encontraron resultados.',
  disabled = false,
  columns = 1,
}) {
  const selected = useMemo(() => new Set(selectedIds), [selectedIds]);

  function toggleItem(id) {
    const next = new Set(selected);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    onChange?.([...next]);
  }

  return (
    <div className={styles.root}>
      {items.length === 0 && <p className={styles.empty}>{emptyMessage}</p>}

      <div className={columns === 2 ? styles.itemsTwoCol : styles.items}>
        {items.map((item) => (
          <Checkbox
            key={item.id}
            checked={selected.has(item.id)}
            onChange={() => toggleItem(item.id)}
            disabled={disabled}
            label={
              item.description ? (
                <span className={styles.rowText}>
                  <span className={styles.rowLabel}>{item.label}</span>
                  <span className={styles.rowDescription}>{item.description}</span>
                </span>
              ) : (
                item.label
              )
            }
          />
        ))}
      </div>
    </div>
  );
}
