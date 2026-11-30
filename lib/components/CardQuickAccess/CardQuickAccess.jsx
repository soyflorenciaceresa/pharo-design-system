import ModuleIcon from '../ModuleIcon/ModuleIcon.jsx';
import styles from './CardQuickAccess.module.css';

export default function CardQuickAccess({ icon = 'app-window', accent = 'blue', title, subtitle, onClick, href }) {
  const Tag = href ? 'a' : 'button';
  return (
    <Tag
      className={styles.card}
      href={href}
      type={href ? undefined : 'button'}
      onClick={onClick}
    >
      <ModuleIcon icon={icon} accent={accent} />
      <span className={styles.textCol}>
        <span className={styles.title}>{title}</span>
        {subtitle && <span className={styles.subtitle}>{subtitle}</span>}
      </span>
    </Tag>
  );
}
