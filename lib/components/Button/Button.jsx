import { Icon } from '../../icons/icons.jsx';
import Spinner from '../Spinner/Spinner.jsx';
import styles from './Button.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

// Un slot de ícono acepta un nombre de icons.jsx (string) o cualquier nodo.
// Siempre decorativo: el nombre accesible sale del label/aria-label.
function IconSlot({ icon }) {
  if (!icon) return null;
  return (
    <span className={styles.icon} aria-hidden="true">
      {typeof icon === 'string' ? <Icon name={icon} size={16} /> : icon}
    </span>
  );
}

const VARIANTS = ['primary', 'secondary', 'tertiary'];
const SIZES = ['sm', 'md', 'lg'];

// `destructive` (boolean, sin frame de Figma): modificador rojo para acciones que borran o no se pueden deshacer. Se combina con
// la jerarquía: primary → rojo sólido, secondary → borde y texto rojos, tertiary → solo texto rojo.
// `variant="destructive"` sigue funcionando como alias deprecado de `variant="primary" destructive`.
export default function Button({
  variant = 'primary',
  destructive = false,
  size = 'md',
  loading = false,
  iconStart,
  iconEnd,
  iconOnly = false,
  children,
  disabled = false,
  type = 'button',
  href,
  className,
  ...rest
}) {
  const legacyDestructive = variant === 'destructive';
  if (import.meta.env.DEV) {
    if (legacyDestructive) console.warn('Button: variant="destructive" está deprecado; usá destructive (con variant primary, secondary o tertiary).');
    else if (!VARIANTS.includes(variant)) console.warn(`Button: variant "${variant}" no existe; usá 'primary', 'secondary' o 'tertiary' (y destructive para acciones destructivas).`);
    if (iconOnly && !rest['aria-label'] && !rest['aria-labelledby']) console.warn('Button: iconOnly requiere aria-label (el botón no tiene texto visible).');
  }
  const isDestructive = destructive || legacyDestructive;
  const safeVariant = VARIANTS.includes(variant) ? variant : 'primary';
  const safeSize = SIZES.includes(size) ? size : 'md';
  // loading: mantiene el ancho (el contenido queda invisible bajo el spinner), bloquea clicks y avisa con aria-busy.
  const classes = cx(styles.btn, styles[safeVariant], styles[safeSize], iconOnly && styles.iconOnly, loading && styles.loading, className);

  const inner = iconOnly ? (
    <IconSlot icon={iconStart ?? iconEnd} />
  ) : (
    <>
      <IconSlot icon={iconStart} />
      <span className={styles.label}>{children}</span>
      <IconSlot icon={iconEnd} />
    </>
  );
  const content = loading ? (
    <>
      <span className={styles.hidden}>{inner}</span>
      <span className={styles.spinner}><Spinner size="sm" decorative /></span>
    </>
  ) : inner;

  // Si navega a otra URL, <a> con los mismos estilos (handoff 605:91, "Como link").
  if (href && !disabled && !loading) {
    return (
      <a href={href} className={classes} data-destructive={isDestructive || undefined} {...rest}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={classes} data-destructive={isDestructive || undefined} disabled={disabled || loading} aria-busy={loading || undefined} {...rest}>
      {content}
    </button>
  );
}
