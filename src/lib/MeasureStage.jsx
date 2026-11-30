import { useEffect, useRef, useState } from 'react';

// Figura de cotas con el componente real ampliado (`zoom`). `build(root, h)` recibe el nodo raíz y los helpers
// `rel` (rect relativo a la figura), `box` (recuadro rojo punteado) y `tag` (cota de texto) y devuelve los overlays.
export default function MeasureStage({ children, zoom = 2, build }) {
  const wrap = useRef(null);
  const [overlay, setOverlay] = useState(null);

  useEffect(() => {
    const w = wrap.current;
    const o = w.getBoundingClientRect();
    const rel = (el) => {
      const r = el.getBoundingClientRect();
      return { x: r.left - o.left, y: r.top - o.top, w: r.width, h: r.height };
    };
    const box = (r, cls = 'cotaBox', style) => (
      <span key={`b${r.x}-${r.y}-${r.w}-${cls}`} className={cls} style={{ left: r.x, top: r.y, width: r.w, height: r.h, ...style }} />
    );
    const tag = (text, x, y, align = 'left') => (
      <span key={`t${text}-${x}-${y}`} className="cota" style={{ left: x, top: y, transform: align === 'center' ? 'translateX(-50%)' : align === 'right' ? 'translateX(-100%)' : undefined }}>{text}</span>
    );
    setOverlay(build(w, { rel, box, tag }));
  }, []);

  return (
    <div className="demo demoHero measureBox">
      <div className="sizingPanel">
        <div className="sizingWrap" ref={wrap}>
          <div style={{ zoom }}>{children}</div>
          {overlay}
        </div>
      </div>
    </div>
  );
}
