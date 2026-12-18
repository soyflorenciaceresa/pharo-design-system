import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { Icon } from '../../icons/icons.jsx';
import styles from './Toast.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

const TYPES = ['info', 'success', 'error', 'warning'];
const PLACEMENTS = ['top-right', 'top-center', 'bottom-right', 'bottom-center', 'bottom-left', 'top-left'];
const ICONS = { info: 'icon-alert-info', success: 'icon-alert-success', error: 'icon-alert-error', warning: 'icon-alert-warning' };
// Duración por defecto (ms). 0 = no se cierra sola. Error queda hasta que se cierre (WCAG 2.2.1: no hay
// que perder un mensaje de error por timeout). Propuesta — sin frame de Figma.
const DEFAULT_DURATION = { info: 5000, success: 4000, warning: 8000, error: 0 };

/** Toast — pieza visual de una notificación efímera. Normalmente se usa vía `useToast()`; se exporta para documentarla y componerla. */
export function Toast({ type = 'info', title, children, action, closable = true, closeLabel = 'Cerrar notificación', onClose, className, ...rest }) {
  const resolved = TYPES.includes(type) ? type : 'info';
  return (
    <div
      className={cx(styles.toast, className)}
      data-type={resolved}
      role={resolved === 'error' || resolved === 'warning' ? 'alert' : 'status'}
      {...rest}
    >
      <Icon name={ICONS[resolved]} size={20} className={styles.icon} aria-hidden="true" />
      <div className={styles.text}>
        {title && <span className={styles.title}>{title}</span>}
        {children && <span className={styles.message}>{children}</span>}
        {action && (
          <button type="button" className={styles.action} onClick={action.onClick}>{action.label}</button>
        )}
      </div>
      {closable && (
        <button type="button" className={styles.close} aria-label={closeLabel} onClick={onClose}>
          <Icon name="icon-close" size={16} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

// Un toast con su propio temporizador. Se pausa con hover o foco dentro y retoma con el tiempo restante.
function ToastItem({ item, onDismiss }) {
  const { id, duration, ...props } = item;
  const remaining = useRef(duration);
  const startedAt = useRef(0);
  const timer = useRef(null);
  const [leaving, setLeaving] = useState(false);

  const dismiss = useCallback(() => {
    clearTimeout(timer.current);
    setLeaving(true);
  }, []);

  const start = useCallback(() => {
    if (!remaining.current || remaining.current <= 0) return;
    startedAt.current = Date.now();
    clearTimeout(timer.current);
    timer.current = setTimeout(dismiss, remaining.current);
  }, [dismiss]);

  const pause = useCallback(() => {
    if (!timer.current || !remaining.current) return;
    clearTimeout(timer.current);
    remaining.current -= Date.now() - startedAt.current;
  }, []);

  useEffect(() => {
    start();
    return () => clearTimeout(timer.current);
  }, [start]);

  // Se retira tras la animación de salida (140 ms); un temporizador en vez de `animationend`
  // para que no quede colgado si el navegador no corre animaciones (pestaña en segundo plano, reduced-motion).
  useEffect(() => {
    if (!leaving) return undefined;
    const t = setTimeout(() => onDismiss(id), 160);
    return () => clearTimeout(t);
  }, [leaving, id, onDismiss]);

  return (
    <div
      className={styles.item}
      data-leaving={leaving || undefined}
      onMouseEnter={pause}
      onMouseLeave={start}
      onFocus={pause}
      onBlur={start}
    >
      <Toast
        type={props.type}
        title={props.title}
        action={props.action && { label: props.action.label, onClick: () => { props.action.onClick?.(); dismiss(); } }}
        closable={props.closable}
        closeLabel={props.closeLabel}
        onClose={() => { props.onClose?.(); dismiss(); }}
      >
        {props.message}
      </Toast>
    </div>
  );
}

const ToastContext = createContext(null);

let counter = 0;

/**
 * ToastProvider — se monta una sola vez en la raíz de la app. Renderiza la región de notificaciones (aria-live)
 * y expone `useToast()`. `placement` define la esquina; `max` limita cuántos se ven a la vez (los más viejos se descartan).
 */
export function ToastProvider({ placement = 'bottom-right', max = 4, label = 'Notificaciones', children }) {
  const [items, setItems] = useState([]);
  const resolvedPlacement = PLACEMENTS.includes(placement) ? placement : 'bottom-right';

  const dismiss = useCallback((id) => setItems((list) => list.filter((t) => t.id !== id)), []);
  const clear = useCallback(() => setItems([]), []);

  const show = useCallback((input) => {
    const opts = typeof input === 'string' ? { message: input } : input;
    const type = TYPES.includes(opts.type) ? opts.type : 'info';
    const id = opts.id ?? `toast-${++counter}`;
    const duration = opts.duration ?? DEFAULT_DURATION[type];
    setItems((list) => {
      const rest = list.filter((t) => t.id !== id); // mismo id = reemplaza (útil para "Exportando…" → "Exportado")
      return [...rest, { closable: true, ...opts, id, type, duration }].slice(-max);
    });
    return id;
  }, [max]);

  const api = useMemo(() => {
    const typed = (type) => (message, opts) => show({ ...opts, type, message });
    return { show, dismiss, clear, info: typed('info'), success: typed('success'), warning: typed('warning'), error: typed('error') };
  }, [show, dismiss, clear]);

  const top = resolvedPlacement.startsWith('top');

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div className={styles.region} data-placement={resolvedPlacement} role="region" aria-label={label}>
        {(top ? items : [...items].reverse()).map((item) => (
          <ToastItem key={item.id} item={item} onDismiss={dismiss} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

/** `const toast = useToast(); toast.success('Buque guardado')` — también `toast.show({ type, title, message, action, duration })`. */
export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast: falta <ToastProvider> en la raíz de la app.');
  return ctx;
}

export default Toast;
