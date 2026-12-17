import { useEffect, useMemo, useRef, useState } from 'react';
import Button from '../Button/Button.jsx';
import SearchBar from '../SearchBar/SearchBar.jsx';
import SplitView from '../SplitView/SplitView.jsx';
import styles from './MasterDetail.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

// Etapa 4 (sin frame de Figma — pendiente de validar con diseño). Lista a la izquierda y detalle del elemento elegido a la
// derecha, en un SplitView. `items`: [{ id, title, subtitle?, meta?, status? }] (`status`: nodo, p. ej. un Badge). Controlado:
// `selectedId` / `onSelect(id)`. `renderDetail(item)` dibuja el detalle (típicamente un DetailPanel); `emptyDetail` es el nodo
// que se ve sin selección. `searchable` agrega un SearchBar que filtra por título y subtítulo. `listTitle` encabeza la lista.
// Responsive por el ancho del propio contenedor: por debajo de 640 px NO hay dos paneles — se ve la lista y, al elegir, el
// detalle a pantalla completa con un botón "Volver a la lista".
export default function MasterDetail({ items, selectedId, onSelect, renderDetail, emptyDetail, listTitle, searchable = true, height = 480, defaultSize = 36, className }) {
  const rootRef = useRef(null);
  const [narrow, setNarrow] = useState(false);
  const [q, setQ] = useState('');
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return undefined;
    const ro = new ResizeObserver(([e]) => setNarrow(e.contentRect.width < 640));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const shown = useMemo(() => items.filter((it) => `${it.title} ${it.subtitle ?? ''}`.toLowerCase().includes(q.trim().toLowerCase())), [items, q]);
  const selected = items.find((it) => it.id === selectedId);

  const list = (
    <div className={styles.list}>
      {listTitle && <h2 className={styles.listTitle}>{listTitle}</h2>}
      {searchable && <SearchBar size="sm" label="Buscar en la lista" placeholder="Buscar…" value={q} onChange={setQ} className={styles.search} />}
      <ul className={styles.items} aria-label={typeof listTitle === 'string' ? listTitle : 'Lista'}>
        {shown.map((it) => (
          <li key={it.id}>
            <button type="button" className={cx(styles.item, it.id === selectedId && styles.selected)} aria-current={it.id === selectedId ? 'true' : undefined} onClick={() => onSelect(it.id)}>
              <span className={styles.main}>
                <span className={styles.title}>{it.title}</span>
                {it.subtitle && <span className={styles.sub}>{it.subtitle}</span>}
              </span>
              {(it.status || it.meta) && <span className={styles.side}>{it.status}{it.meta && <span className={styles.meta}>{it.meta}</span>}</span>}
            </button>
          </li>
        ))}
        {shown.length === 0 && <li className={styles.none}>Sin resultados.</li>}
      </ul>
    </div>
  );
  const detail = selected ? renderDetail(selected) : (emptyDetail ?? <p className={styles.placeholder}>Elegí un elemento de la lista para ver su detalle.</p>);

  return (
    <div ref={rootRef} className={cx(styles.root, className)} style={{ height }}>
      {narrow ? (
        selected ? (
          <div className={styles.full}>
            <Button variant="tertiary" iconStart="bi-arrow-return-left" onClick={() => onSelect(null)}>Volver a la lista</Button>
            {detail}
          </div>
        ) : list
      ) : (
        <SplitView height="100%" defaultSize={defaultSize} min={25} max={60} primary={list} secondary={<div className={styles.detail}>{detail}</div>} primaryLabel="Lista" secondaryLabel="Detalle" />
      )}
    </div>
  );
}
