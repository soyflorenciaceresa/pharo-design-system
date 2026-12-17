import { useState } from 'react';
import styles from './Avatar.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

const SIZES = ['sm', 'md', 'lg'];

export function getInitials(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return '';
  const first = parts[0][0];
  const last = parts.length > 1 ? parts[parts.length - 1][0] : '';
  return (first + last).toUpperCase();
}

// Color estable por nombre: mismo nombre → mismo color de la paleta --color-avatar-1…6.
function colorIndex(name = '') {
  let h = 0;
  for (let i = 0; i < name.length; i += 1) h = (h * 31 + name.charCodeAt(i)) >>> 0;
  return (h % 6) + 1;
}

// Foto (`src`) o, si falta o falla la carga, iniciales sobre color. `name` es el nombre accesible.
export default function Avatar({ name = '', src, size = 'md', className }) {
  const [failed, setFailed] = useState(false);
  const safeSize = SIZES.includes(size) ? size : 'md';
  const showImage = src && !failed;
  return (
    <span
      role="img"
      aria-label={name || 'Usuario'}
      className={cx(styles.avatar, styles[safeSize], className)}
      style={showImage ? undefined : { background: `var(--color-avatar-${colorIndex(name)})` }}
    >
      {showImage ? (
        <img src={src} alt="" className={styles.img} onError={() => setFailed(true)} />
      ) : (
        <span aria-hidden="true">{getInitials(name) || '?'}</span>
      )}
    </span>
  );
}

// Pila superpuesta. `people`: [{ name, src }]. Muestra hasta `max` y un "+N" con el resto.
export function AvatarGroup({ people = [], max = 4, size = 'md', className }) {
  const visible = people.slice(0, max);
  const extra = people.length - visible.length;
  return (
    <span className={cx(styles.group, className)} role="group" aria-label={`${people.length} personas`}>
      {visible.map((p, i) => (
        <Avatar key={`${p.name}-${i}`} name={p.name} src={p.src} size={size} className={styles.stacked} />
      ))}
      {extra > 0 && (
        <span className={cx(styles.avatar, styles[size], styles.stacked, styles.more)} aria-label={`${extra} más`} role="img">
          <span aria-hidden="true">+{extra}</span>
        </span>
      )}
    </span>
  );
}
