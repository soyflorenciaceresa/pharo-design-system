import { Children, useState, useId } from 'react';
import { Icon } from '../../icons/icons.jsx';
import styles from './Form.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

// Wrapper sin campos propios: sin hijos (o solo valores vacíos como `false`/`null`) no se dibuja,
// para no dejar una card vacía ocupando espacio.
// Etapa 3 (sin frame de Figma — pendiente de validar con diseño), todo opcional y sin cambiar el aspecto por defecto:
// - `description`: texto de apoyo bajo el título.
// - `actions`: nodo a la derecha del título (botón de la sección, estado).
// - `collapsible` (+ `defaultExpanded`): la sección se puede plegar. Para contenido diferible sigue valiendo Accordion;
//   esto es para formularios largos donde TODAS las secciones son centrales pero el usuario quiere ocultar las ya completas.
export default function Form({ title, description, actions, collapsible = false, defaultExpanded = true, children, className }) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const bodyId = useId();
  if (Children.toArray(children).length === 0) return null;
  const open = !collapsible || expanded;
  return (
    <div className={cx(styles.container, className)}>
      <div className={styles.header}>
        {collapsible ? (
          <button type="button" className={styles.toggle} aria-expanded={expanded} aria-controls={bodyId} onClick={() => setExpanded((v) => !v)}>
            <span className={styles.title}>{title}</span>
            <Icon name={expanded ? 'bi-chevron-up' : 'bi-chevron-down'} size={16} aria-hidden="true" />
          </button>
        ) : (
          <span className={styles.title}>{title}</span>
        )}
        {actions && <div className={styles.actions}>{actions}</div>}
      </div>
      {description && <p className={styles.description}>{description}</p>}
      {open && (
        <>
          <div className={styles.divider} />
          <div className={styles.content} id={bodyId}>{children}</div>
        </>
      )}
    </div>
  );
}
