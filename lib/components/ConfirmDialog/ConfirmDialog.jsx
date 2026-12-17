import Dialog from '../Dialog/Dialog.jsx';
import Button from '../Button/Button.jsx';

// Confirmación de una acción (sobre todo destructiva o irreversible). Sin frame de Figma. Compone `Dialog` +
// `Button`. `destructive` pinta el botón de confirmar en rojo; `loading` lo bloquea mientras la pantalla ejecuta
// la acción asíncrona (la pantalla decide cuándo cerrar). El texto del botón debe nombrar la acción
// ("Eliminar buque", no "Aceptar"). `children` = detalle opcional bajo el mensaje.
export default function ConfirmDialog({ open, title, message, children, confirmLabel = 'Confirmar', cancelLabel = 'Cancelar', destructive = false, loading = false, onConfirm, onCancel }) {
  return (
    <Dialog
      open={open}
      title={title}
      onClose={loading ? undefined : onCancel}
      footer={(
        <>
          <Button variant="secondary" onClick={onCancel} disabled={loading}>{cancelLabel}</Button>
          <Button variant={destructive ? 'destructive' : 'primary'} onClick={onConfirm} loading={loading}>{confirmLabel}</Button>
        </>
      )}
    >
      {message && <p style={{ margin: 0, fontFamily: 'var(--font-family-base)', fontSize: 14, lineHeight: 1.5, color: 'var(--color-text-default)' }}>{message}</p>}
      {children}
    </Dialog>
  );
}
