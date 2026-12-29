import { Icon } from '../../icons/icons.jsx';
import { fileKind, KIND_ICON } from '../AttachmentList/AttachmentList.jsx';
import Button from '../Button/Button.jsx';
import Tooltip from '../Tooltip/Tooltip.jsx';
import styles from './DocumentCard.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

// Etapa 3 (sin frame de Figma — pendiente de validar con diseño). Tarjeta de un documento: miniatura (o ícono por tipo),
// título, metadatos y acciones. `file` { name, type } decide el ícono; `thumbnail` (url) lo pisa por una imagen.
// `status`: nodo (p. ej. un Badge). `onOpen`: toda la tarjeta abre el documento (el título pasa a ser un botón);
// `actions`: [{ label, icon, onClick }] como botones de ícono. `selected` marca la tarjeta.
export default function DocumentCard({ title, description, file, thumbnail, meta, status, onOpen, actions = [], selected = false, className }) {
  const kind = fileKind(file ?? { name: title });
  return (
    <article className={cx(styles.card, selected && styles.selected, className)}>
      <div className={styles.thumb}>
        {thumbnail ? <img src={thumbnail} alt="" className={styles.img} /> : <Icon name={KIND_ICON[kind]} size={32} aria-hidden="true" />}
      </div>
      <div className={styles.body}>
        <div className={styles.head}>
          {onOpen ? <button type="button" className={styles.titleBtn} onClick={onOpen}>{title}</button> : <h3 className={styles.title}>{title}</h3>}
          {status}
        </div>
        {description && <p className={styles.description}>{description}</p>}
        {meta && <p className={styles.meta}>{meta}</p>}
      </div>
      {actions.length > 0 && (
        <div className={styles.actions}>
          {actions.map((a) => <Tooltip key={a.label} content={a.label}><Button variant="tertiary" iconOnly iconStart={a.icon} aria-label={a.label} size="sm" onClick={a.onClick} /></Tooltip>)}
        </div>
      )}
    </article>
  );
}
