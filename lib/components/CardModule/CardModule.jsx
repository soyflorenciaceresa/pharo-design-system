import Checkbox from '../Checkbox/Checkbox.jsx';
import ModuleIcon from '../ModuleIcon/ModuleIcon.jsx';
import styles from './CardModule.module.css';

// Con `selectable` la card pasa a ser un contenedor plano (<div>) con un Checkbox arriba a la derecha del
// badge, para habilitar/deshabilitar el módulo: ya no navega ni se puede clickear. Un checkbox dentro de un
// <button>/<a> sería HTML inválido y confuso para los lectores de pantalla, por eso es otro elemento.
// Sin frame de Figma (reemplazó a `ModuleAccessCard`): ver CLAUDE.md.
export default function CardModule({
  icon = 'app-window',
  accent = 'blue',
  title,
  description,
  onClick,
  href,
  selectable = false,
  checked = false,
  onChange,
}) {
  if (selectable) {
    return (
      <div className={`${styles.card} ${styles.cardSelectable}`}>
        <div className={styles.top}>
          <ModuleIcon icon={icon} accent={accent} />
          <Checkbox checked={checked} onChange={onChange} aria-label={`Habilitar ${title}`} />
        </div>
        <span className={styles.textCol}>
          <span className={styles.title}>{title}</span>
          <span className={styles.description}>{description}</span>
        </span>
      </div>
    );
  }

  const Tag = href ? 'a' : 'button';
  return (
    <Tag
      className={styles.card}
      href={href}
      type={href ? undefined : 'button'}
      // Abrir un módulo desde Main siempre en una ventana/pestaña nueva —
      // a pedido. Cada módulo tiene su propio Sidebar (ver
      // config/sidebars/*.js) y ahora también su propio favicon (ver
      // LayoutBase/utils/moduleFavicon.js), así que tiene sentido que viva
      // en su propia pestaña en vez de reemplazar la de Main. `rel`
      // corta el acceso de la pestaña nueva a `window.opener` — buena
      // práctica de seguridad estándar al usar `target="_blank"`.
      target={href ? '_blank' : undefined}
      rel={href ? 'noopener noreferrer' : undefined}
      onClick={onClick}
    >
      <ModuleIcon icon={icon} accent={accent} />
      <span className={styles.textCol}>
        <span className={styles.title}>{title}</span>
        <span className={styles.description}>{description}</span>
      </span>
    </Tag>
  );
}
