import { createElement } from 'react';
import styles from './SectionHeader.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

// Etapa 4 (sin frame de Figma — pendiente de validar con diseño). Encabezado de una sección de contenido dentro de una
// pantalla: título, descripción, contador y acciones a la derecha. No es el título de la pantalla (PageHeader) ni el de una
// card de formulario (Form). `level` 2 | 3 | 4 elige la etiqueta h2/h3/h4 (la jerarquía real de la página, no el tamaño);
// `size` md | sm cambia el aspecto. `count`: número entre paréntesis. `divider`: línea inferior. `icon`: nodo antes del título.
export default function SectionHeader({ title, description, count, actions, level = 2, size = 'md', divider = false, icon, className }) {
  return (
    <div className={cx(styles.root, divider && styles.divider, className)}>
      <div className={styles.text}>
        {createElement(`h${level}`, { className: cx(styles.title, size === 'sm' && styles.sm) }, icon, title, count !== undefined && <span className={styles.count}> ({count})</span>)}
        {description && <p className={styles.description}>{description}</p>}
      </div>
      {actions && <div className={styles.actions}>{actions}</div>}
    </div>
  );
}
