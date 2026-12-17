import Button from '../Button/Button.jsx';

// Botón solo-ícono. Composición de Button (iconOnly) que vuelve obligatorio el nombre accesible:
// `label` se usa como aria-label y como title (tooltip nativo).
export default function IconButton({ icon, label, variant = 'tertiary', ...rest }) {
  if (import.meta.env.DEV && !label) console.warn('IconButton: `label` es obligatorio (nombre accesible).');
  return <Button iconOnly iconStart={icon} variant={variant} aria-label={label} title={label} {...rest} />;
}
