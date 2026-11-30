import { Icon } from '../../icons/icons.jsx';
import styles from './ModuleIcon.module.css';

const ACCENTS = ['blue', 'violet', 'green', 'amber', 'red', 'cyan', 'pink', 'indigo', 'neutral'];
const SIZES = ['sm', 'md'];

// Sin frame de Figma — ⚠️ pendiente de validar con diseño. Cuadrado redondeado con el ícono de un módulo sobre el
// fondo suave de su color identificatorio. Identifica al módulo en el Sidebar (isotipo, `sm`) y en las cards
// (`md`); antes cada componente tenía su propia copia de este badge y de la paleta de acentos.
// Decorativo: no lleva texto ni nombre accesible (el nombre del módulo va al lado, en el componente que lo usa).
export default function ModuleIcon({ icon = 'app-window', accent = 'blue', size = 'md', className }) {
  let resolvedAccent = accent;
  if (!ACCENTS.includes(accent)) {
    if (import.meta.env.DEV) console.warn(`ModuleIcon: accent inválido "${accent}", se usa "blue".`);
    resolvedAccent = 'blue';
  }
  let resolvedSize = size;
  if (!SIZES.includes(size)) {
    if (import.meta.env.DEV) console.warn(`ModuleIcon: size inválido "${size}", se usa "md".`);
    resolvedSize = 'md';
  }
  return (
    <span className={[styles.moduleIcon, className].filter(Boolean).join(' ')} data-accent={resolvedAccent} data-size={resolvedSize}>
      <Icon name={icon} size={16} aria-hidden="true" />
    </span>
  );
}
