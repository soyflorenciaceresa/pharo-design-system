import { useId, useState } from 'react';
import SectionHeader from '../SectionHeader/SectionHeader.jsx';
import Button from '../Button/Button.jsx';
import styles from './CardGroup.module.css';

// Etapa 4 (sin frame de Figma — pendiente de validar con diseño). Grupo de cards con título: ordena varias CardModule /
// DataCard / WorkflowCard en una grilla que se adapta al ancho. `minCardWidth` (px, default 240) define cuántas entran por fila;
// `columns` fija un número exacto. Encabezado = SectionHeader (`title`, `description`, `actions`, `count`; el contador por
// default es la cantidad de hijos). `collapsible` agrega un botón Ocultar / Mostrar; `emptyText` si no hay hijos.
export default function CardGroup({ title, description, actions, count, level = 2, minCardWidth = 240, columns, collapsible = false, defaultCollapsed = false, emptyText, children, className }) {
  const id = useId();
  const [hidden, setHidden] = useState(defaultCollapsed);
  const items = Array.isArray(children) ? children.filter(Boolean) : children ? [children] : [];
  const template = columns ? `repeat(${columns}, minmax(0, 1fr))` : `repeat(auto-fill, minmax(min(${minCardWidth}px, 100%), 1fr))`;
  return (
    <section className={[styles.root, className].filter(Boolean).join(' ')} aria-labelledby={title ? `${id}-t` : undefined}>
      {title && (
        <SectionHeader
          title={<span id={`${id}-t`}>{title}</span>}
          description={description}
          count={count ?? items.length}
          level={level}
          actions={<>{actions}{collapsible && <Button variant="tertiary" size="sm" aria-expanded={!hidden} aria-controls={`${id}-g`} onClick={() => setHidden((h) => !h)}>{hidden ? 'Mostrar' : 'Ocultar'}</Button>}</>}
        />
      )}
      {!hidden && (items.length ? <div id={`${id}-g`} className={styles.grid} style={{ gridTemplateColumns: template }}>{children}</div> : emptyText && <p className={styles.empty}>{emptyText}</p>)}
    </section>
  );
}
