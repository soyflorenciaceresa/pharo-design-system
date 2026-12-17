import IconButton from '../IconButton/IconButton.jsx';
import styles from './DetailPanel.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

// Etapa 4 (sin frame de Figma — pendiente de validar con diseño). Panel de detalle EN LÍNEA (convive con la lista, no tapa
// la pantalla): encabezado con título, subtítulo, acciones y botón de cerrar; cuerpo con scroll propio; pie opcional.
// Para detalle sobre la pantalla (overlay con foco atrapado) usar Drawer; para lista + detalle completo, MasterDetail.
// `onClose` agrega el botón ×. `footer` queda fijo abajo. `height` (css) limita el alto y activa el scroll del cuerpo.
// Es una región con nombre (`aria-label` = título).
export default function DetailPanel({ title, subtitle, actions, onClose, footer, height, children, className }) {
  return (
    <aside className={cx(styles.panel, className)} aria-label={typeof title === 'string' ? title : 'Detalle'} style={height ? { height } : undefined}>
      <header className={styles.head}>
        <div className={styles.titles}>
          <h2 className={styles.title}>{title}</h2>
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </div>
        <div className={styles.actions}>
          {actions}
          {onClose && <IconButton icon="bi-x-lg" label="Cerrar detalle" size="sm" onClick={onClose} />}
        </div>
      </header>
      <div className={styles.body}>{children}</div>
      {footer && <footer className={styles.footer}>{footer}</footer>}
    </aside>
  );
}
