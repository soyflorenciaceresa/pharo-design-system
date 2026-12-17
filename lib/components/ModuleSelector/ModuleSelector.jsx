import { useState } from 'react';
import Popover from '../Popover/Popover.jsx';
import ModuleIcon from '../ModuleIcon/ModuleIcon.jsx';
import { Icon } from '../../icons/icons.jsx';
import styles from './ModuleSelector.module.css';

// Selector para cambiar de módulo sin volver al Home (botón con el módulo actual → panel con los habilitados).
// Sin frame de Figma. Compone `Popover` + `ModuleIcon`. `modules`: [{ id, title, icon, accent, href? }] (la misma
// forma que `config/modules.js`); `currentId` = módulo activo; `onSelect(module)` lo resuelve la pantalla (routing).
// Si un módulo trae `href`, se renderiza como link real. Mostrar solo los habilitados para la empresa activa.
export default function ModuleSelector({ modules = [], currentId, onSelect, label = 'Cambiar de módulo', className }) {
  const [open, setOpen] = useState(false);
  const current = modules.find((m) => m.id === currentId);
  return (
    <Popover
      open={open}
      onOpenChange={setOpen}
      label={label}
      className={className}
      trigger={(p) => (
        <button type="button" className={styles.trigger} {...p}>
          {current ? <ModuleIcon icon={current.icon} accent={current.accent} size="sm" /> : <Icon name="bi-grid-3x3-gap" size={16} />}
          <span className={styles.current}>{current?.title ?? 'Módulos'}</span>
          <Icon name="bi-chevron-down" size={16} />
        </button>
      )}
    >
      <ul className={styles.list}>
        {modules.map((m) => {
          const content = (
            <>
              <ModuleIcon icon={m.icon} accent={m.accent} size="sm" />
              <span className={styles.title}>{m.title}</span>
              {m.id === currentId && <span className={styles.check} aria-hidden="true"><Icon name="bi-check-lg" size={14} /></span>}
            </>
          );
          const common = { className: styles.item, 'aria-current': m.id === currentId ? 'true' : undefined };
          return (
            <li key={m.id}>
              {m.href
                ? <a href={m.href} {...common} onClick={() => { setOpen(false); onSelect?.(m); }}>{content}</a>
                : <button type="button" {...common} onClick={() => { setOpen(false); onSelect?.(m); }}>{content}</button>}
            </li>
          );
        })}
        {modules.length === 0 && <li className={styles.empty}>No hay módulos habilitados.</li>}
      </ul>
    </Popover>
  );
}
