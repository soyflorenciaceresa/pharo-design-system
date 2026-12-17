import { useRef } from 'react';
import styles from './Tabs.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

const VARIANTS = ['underline', 'boxed'];

// Tabs de la Figma (underline, horizontal) + extensiones sin frame de Figma: `variant="boxed"` (pestañas tipo
// segmento sobre fondo gris) y `orientation="vertical"` (lista de pestañas a la izquierda del contenido).
// Teclado (patrón APG): flechas mueven el foco y activan, Inicio/Fin saltan al primero/último.
export default function Tabs({ items = [], value, onChange, variant = 'underline', orientation = 'horizontal', 'aria-label': ariaLabel, className }) {
  const rowRef = useRef(null);
  const vertical = orientation === 'vertical';
  const safeVariant = VARIANTS.includes(variant) ? variant : 'underline';

  function onKeyDown(e) {
    const keys = vertical ? ['ArrowUp', 'ArrowDown'] : ['ArrowLeft', 'ArrowRight'];
    const enabled = items.filter((it) => !it.disabled);
    if (!enabled.length) return;
    const idx = enabled.findIndex((it) => it.id === value);
    let next;
    if (e.key === keys[1]) next = enabled[(idx + 1) % enabled.length];
    else if (e.key === keys[0]) next = enabled[(idx - 1 + enabled.length) % enabled.length];
    else if (e.key === 'Home') next = enabled[0];
    else if (e.key === 'End') next = enabled[enabled.length - 1];
    if (!next) return;
    e.preventDefault();
    onChange?.(next.id);
    rowRef.current?.querySelector(`[data-tab="${CSS.escape(String(next.id))}"]`)?.focus();
  }

  return (
    <div className={cx(styles.tabs, styles[safeVariant], vertical && styles.vertical, className)}>
      <div className={styles.row} role="tablist" aria-label={ariaLabel} aria-orientation={orientation} ref={rowRef} onKeyDown={onKeyDown}>
        {items.map((item) => {
          const active = item.id === value;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              data-tab={item.id}
              aria-selected={active}
              tabIndex={active ? 0 : -1}
              disabled={item.disabled}
              className={cx(styles.tab, active && styles.active)}
              onClick={() => onChange?.(item.id)}
            >
              <span className={styles.label}>{item.label}</span>
              <span className={styles.indicator} />
            </button>
          );
        })}
      </div>
      <div className={styles.border} />
    </div>
  );
}
