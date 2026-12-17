import { useState } from 'react';
import { Icon } from '../../../icons/icons.jsx';
import TextField from '../TextField/TextField.jsx';

// TextField de contraseña con botón "mostrar / ocultar". Sin frame de Figma.
// `autoComplete` por defecto "current-password" (usar "new-password" en altas / cambios).
export default function PasswordField({ placeholder = '', autoComplete = 'current-password', disabled, ...rest }) {
  const [visible, setVisible] = useState(false);
  return (
    <TextField
      {...rest}
      type={visible ? 'text' : 'password'}
      placeholder={placeholder}
      autoComplete={autoComplete}
      disabled={disabled}
      suffix={
        <button type="button" onClick={() => setVisible((v) => !v)} disabled={disabled} aria-pressed={visible} aria-label={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'}>
          <Icon name={visible ? 'bi-eye-slash' : 'bi-eye'} size={16} />
        </button>
      }
    />
  );
}
