import { useMemo, useState } from 'react';
import TextField from '@kit/components/Input/TextField/TextField.jsx';
import CheckboxList from '@kit/components/CheckboxList/CheckboxList.jsx';
import styles from './SearchableCheckboxList.module.css';

// Composición de pantalla (no es del design system): `CheckboxList` no trae buscador,
// así que acá se pone un `TextField` arriba y se le pasa la lista ya filtrada. Filtrar
// solo oculta opciones; lo seleccionado en `selectedIds` se conserva.
export default function SearchableCheckboxList({ items = [], searchPlaceholder = 'Buscar...', ...rest }) {
  const [search, setSearch] = useState('');
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return items;
    return items.filter((i) => i.label.toLowerCase().includes(q) || i.description?.toLowerCase().includes(q));
  }, [items, search]);
  return (
    <div className={styles.root}>
      <TextField
        type="search"
        placeholder={searchPlaceholder}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        aria-label={searchPlaceholder}
        disabled={rest.disabled}
      />
      <CheckboxList items={filtered} {...rest} />
    </div>
  );
}
