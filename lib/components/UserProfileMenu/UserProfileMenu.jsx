import Menu from '../Menu/Menu.jsx';
import Avatar from '../Avatar/Avatar.jsx';
import styles from './UserProfileMenu.module.css';

// Menú del usuario logueado (avatar + nombre → perfil, preferencias, cerrar sesión). Sin frame de Figma. Compone
// `Avatar` + `Menu`. `user`: { name, email, src? }. `items` son los de `Menu`; si se pasa `onSignOut` se agrega
// "Cerrar sesión" al final, separado. `compact` oculta nombre/email (solo avatar, ej. TopBar angosta).
// El Sidebar ya muestra al usuario en su pie; este componente es para otros contextos (cabeceras, pantallas sin Sidebar).
export default function UserProfileMenu({ user, items = [], onSignOut, compact = false, placement = 'bottom-end', className }) {
  const all = [
    ...items,
    ...(onSignOut ? [{ id: 'sign-out', label: 'Cerrar sesión', icon: 'bi-box-arrow-right', onSelect: onSignOut, separatorBefore: items.length > 0 }] : []),
  ];
  return (
    <Menu
      placement={placement}
      aria-label={`Menú de ${user.name}`}
      className={className}
      items={all}
      trigger={(p) => (
        <button type="button" className={styles.trigger} aria-label={compact ? `Menú de ${user.name}` : undefined} {...p}>
          <Avatar name={user.name} src={user.src} />
          {!compact && (
            <span className={styles.text}>
              <span className={styles.name}>{user.name}</span>
              {user.email && <span className={styles.email}>{user.email}</span>}
            </span>
          )}
        </button>
      )}
    />
  );
}
