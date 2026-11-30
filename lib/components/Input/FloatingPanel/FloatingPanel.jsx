import { useLayoutEffect, useState } from 'react';
import { createPortal } from 'react-dom';

// Helper INTERNO de los componentes de Input (no es parte pública del sistema): dibuja el panel
// desplegable de `Dropdown`, `Combobox` y `Calendar` fuera de su contenedor (portal en <body>, posición
// fija), para que no lo recorte ningún `overflow` de un padre — por ejemplo el cuerpo de un `Dialog`.
// Se ubica debajo del campo (o arriba si abajo no hay lugar) y sigue al campo al hacer scroll o
// cambiar el tamaño de la ventana. `z-index` por encima del `Dialog` (100).
export default function FloatingPanel({ anchorRef, panelRef, width, align = 'left', children }) {
  const [style, setStyle] = useState({ position: 'fixed', visibility: 'hidden', zIndex: 200, top: 0, left: 0 });

  useLayoutEffect(() => {
    function place() {
      const a = anchorRef.current;
      if (!a) return;
      const r = a.getBoundingClientRect();
      const w = width ?? r.width;
      const h = panelRef?.current?.offsetHeight ?? 0;
      const below = window.innerHeight - r.bottom;
      const above = r.top;
      const flip = h > 0 && below < h + 8 && above > below;
      const left = align === 'right' ? Math.max(8, r.right - w) : Math.min(r.left, Math.max(8, window.innerWidth - w - 8));
      setStyle({
        position: 'fixed',
        zIndex: 200,
        width: w,
        left,
        top: flip ? Math.max(8, r.top - h - 4) : r.bottom + 4,
        visibility: 'visible',
      });
    }
    place();
    const raf = requestAnimationFrame(place); // 2.ª pasada: ya se conoce el alto del panel (para decidir si va arriba)
    window.addEventListener('resize', place);
    window.addEventListener('scroll', place, true);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', place);
      window.removeEventListener('scroll', place, true);
    };
  }, [anchorRef, panelRef, width, align]);

  return createPortal(<div ref={panelRef} style={style}>{children}</div>, document.body);
}
