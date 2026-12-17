import { useId, useRef, useState } from 'react';
import styles from './SplitView.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

// Etapa 4 (sin frame de Figma — pendiente de validar con diseño). Dos paneles lado a lado (o uno sobre otro) con divisor
// movible: lista + vista previa, formulario + ayuda. `primary` y `secondary` son nodos. `orientation` horizontal (columnas) |
// vertical (filas). `defaultSize` = tamaño inicial del PRIMER panel en % (default 40); `min` / `max` en % (20 / 80).
// Divisor accesible (role="separator", `aria-valuenow`): se arrastra con el mouse o, con foco, ←/→ (↑/↓ en vertical) mueven de a
// 5 %, Inicio / Fin van a los límites y Enter alterna colapsar el segundo panel. `secondaryOpen` (controlado) oculta el segundo
// panel y deja el primero a todo el ancho. `height` fija el alto del conjunto (si no, se ajusta al contenido).
export default function SplitView({ primary, secondary, orientation = 'horizontal', defaultSize = 40, min = 20, max = 80, secondaryOpen = true, height, primaryLabel = 'Panel principal', secondaryLabel = 'Panel secundario', className }) {
  const id = useId();
  const rootRef = useRef(null);
  const [size, setSize] = useState(defaultSize);
  const [collapsed, setCollapsed] = useState(false);
  const vertical = orientation === 'vertical';
  const hidden = !secondaryOpen || collapsed;
  const clamp = (v) => Math.min(max, Math.max(min, v));

  const startDrag = (e) => {
    e.preventDefault();
    const rect = rootRef.current.getBoundingClientRect();
    const move = (ev) => setSize(clamp(Math.round(((vertical ? ev.clientY - rect.top : ev.clientX - rect.left) / (vertical ? rect.height : rect.width)) * 100)));
    const up = () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };
  const onKey = (e) => {
    const dec = vertical ? 'ArrowUp' : 'ArrowLeft';
    const inc = vertical ? 'ArrowDown' : 'ArrowRight';
    if (e.key === dec) { e.preventDefault(); setSize((s) => clamp(s - 5)); }
    else if (e.key === inc) { e.preventDefault(); setSize((s) => clamp(s + 5)); }
    else if (e.key === 'Home') { e.preventDefault(); setSize(min); }
    else if (e.key === 'End') { e.preventDefault(); setSize(max); }
    else if (e.key === 'Enter') { e.preventDefault(); setCollapsed((c) => !c); }
  };

  return (
    <div ref={rootRef} className={cx(styles.root, vertical && styles.vertical, className)} style={height ? { height } : undefined}>
      <div id={`${id}-p`} className={styles.pane} role="region" aria-label={primaryLabel} style={hidden ? { flex: 1 } : { flexBasis: `${size}%`, flexGrow: 0, flexShrink: 0 }}>{primary}</div>
      {!hidden && (
        <>
          <div role="separator" tabIndex={0} aria-orientation={vertical ? 'horizontal' : 'vertical'} aria-controls={`${id}-p`} aria-valuenow={size} aria-valuemin={min} aria-valuemax={max} aria-label="Cambiar tamaño de los paneles" className={styles.handle} onPointerDown={startDrag} onKeyDown={onKey} />
          <div className={styles.pane} role="region" aria-label={secondaryLabel} style={{ flex: 1 }}>{secondary}</div>
        </>
      )}
    </div>
  );
}
