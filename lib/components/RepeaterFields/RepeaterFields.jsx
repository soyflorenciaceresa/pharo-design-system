import Button from '../Button/Button.jsx';
import Tooltip from '../Tooltip/Tooltip.jsx';
import styles from './RepeaterFields.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

// Etapa 3 (sin frame de Figma — pendiente de validar con diseño). Campos repetibles: una lista de ítems, cada uno
// con sus propios campos (teléfonos, contactos, direcciones de entrega). Para colecciones con muchas columnas y
// edición en diálogo, usar ChildGridSection.
// Controlado: `items` (array de objetos con `id`) / `onChange(nuevoArray)`. `renderItem(item, index, update)` dibuja los
// campos; `update(patch)` fusiona cambios en ese ítem. `createItem()` crea uno nuevo (debe traer un `id` único).
// `min` evita quitar por debajo de ese número; `max` oculta "Agregar" al llegar. `reorderable`: botones subir/bajar.
// `readOnly`: sin agregar, quitar ni ordenar.
export default function RepeaterFields({
  items,
  onChange,
  renderItem,
  createItem,
  addLabel = 'Agregar',
  itemLabel = 'Ítem',
  min = 0,
  max,
  reorderable = false,
  readOnly = false,
  emptyText = 'Todavía no hay elementos.',
  className,
}) {
  const update = (index, patch) => onChange(items.map((it, i) => (i === index ? { ...it, ...patch } : it)));
  const remove = (index) => onChange(items.filter((_, i) => i !== index));
  const move = (index, dir) => {
    const target = index + dir;
    if (target < 0 || target >= items.length) return;
    const next = [...items];
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next);
  };
  const canAdd = !readOnly && (max === undefined || items.length < max);

  return (
    <div className={cx(styles.root, className)}>
      {items.length === 0 && <p className={styles.empty}>{emptyText}</p>}
      <ul className={styles.list}>
        {items.map((item, i) => (
          <li key={item.id} className={styles.item} aria-label={`${itemLabel} ${i + 1}`}>
            <div className={styles.fields}>{renderItem(item, i, (patch) => update(i, patch))}</div>
            {!readOnly && (
              <div className={styles.controls}>
                {reorderable && (
                  <>
                    <Tooltip content={`Subir ${itemLabel.toLowerCase()} ${i + 1}`}><Button variant="tertiary" iconOnly iconStart="bi-arrow-up-short" aria-label={`Subir ${itemLabel.toLowerCase()} ${i + 1}`} size="sm" disabled={i === 0} onClick={() => move(i, -1)} /></Tooltip>
                    <Tooltip content={`Bajar ${itemLabel.toLowerCase()} ${i + 1}`}><Button variant="tertiary" iconOnly iconStart="bi-arrow-down-short" aria-label={`Bajar ${itemLabel.toLowerCase()} ${i + 1}`} size="sm" disabled={i === items.length - 1} onClick={() => move(i, 1)} /></Tooltip>
                  </>
                )}
                <Tooltip content={`Quitar ${itemLabel.toLowerCase()} ${i + 1}`}><Button variant="tertiary" iconOnly iconStart="bi-trash" aria-label={`Quitar ${itemLabel.toLowerCase()} ${i + 1}`} size="sm" disabled={items.length <= min} onClick={() => remove(i)} /></Tooltip>
              </div>
            )}
          </li>
        ))}
      </ul>
      {canAdd && (
        <div className={styles.add}>
          <Button variant="secondary" iconStart="bi-plus-lg" onClick={() => onChange([...items, createItem()])}>{addLabel}</Button>
        </div>
      )}
    </div>
  );
}
