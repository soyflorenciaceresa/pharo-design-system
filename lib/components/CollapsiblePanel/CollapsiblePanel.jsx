import { useId, useState } from 'react';
import { Icon } from '../../icons/icons.jsx';
import styles from './CollapsiblePanel.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

// Etapa 4 (sin frame de Figma — pendiente de validar con diseño). Panel plegable liviano, para filtros, ayudas o bloques
// secundarios dentro de una pantalla. Distinto de Accordion (card con identidad propia, para secciones de un formulario):
// éste puede ir sin borde (`variant="plain"`), con un `summary` visible cuando está plegado ("3 filtros aplicados") y `actions` en
// el encabezado. Controlado (`open` / `onOpenChange`) o no (`defaultOpen`). El contenido plegado se desmonta.
export default function CollapsiblePanel({ title, summary, actions, open, onOpenChange, defaultOpen = false, variant = 'card', children, className }) {
  const id = useId();
  const [inner, setInner] = useState(defaultOpen);
  const isOpen = open ?? inner;
  const toggle = () => { if (open === undefined) setInner(!isOpen); onOpenChange?.(!isOpen); };
  return (
    <section className={cx(styles.root, variant === 'plain' && styles.plain, className)}>
      <div className={styles.head}>
        <button type="button" className={styles.toggle} aria-expanded={isOpen} aria-controls={`${id}-body`} onClick={toggle}>
          <Icon name={isOpen ? 'bi-chevron-down' : 'bi-chevron-right'} size={16} aria-hidden="true" />
          <span className={styles.title}>{title}</span>
          {!isOpen && summary && <span className={styles.summary}>{summary}</span>}
        </button>
        {actions && <div className={styles.actions}>{actions}</div>}
      </div>
      {isOpen && <div id={`${id}-body`} className={styles.body}>{children}</div>}
    </section>
  );
}
