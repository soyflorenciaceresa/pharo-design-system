import { useEffect, useLayoutEffect, useRef, useState } from 'react';

// La Home de Main abre el Product Tour la primera vez; en la documentación no debe aparecer.
try { localStorage.setItem('pharo-product-tour-seen', '1'); } catch { /* sin storage: el tour no se muestra igual en el frame inerte */ }

// LayoutBase cambia el título y el favicon de la pestaña según el módulo; se restauran los de la web.
const DOC_TITLE = document.title;
const faviconEl = () => document.getElementById('app-favicon') || document.querySelector('link[rel~="icon"]');
const DOC_FAVICON = faviconEl()?.getAttribute('href');

// Pantalla real del kit, a 1440px de ancho, escalada al ancho disponible, inerte y con marcadores numerados.
// `zones`: [[nombre, (piezas) => elemento, descripción]]; `pieces(frame)` devuelve las piezas del DOM real.
export const FRAME_W = 1440;
export const pieces = (frame) => {
  const root = frame.firstElementChild;
  const main = root.children[1];
  const content = main.children[1];
  return { sidebar: root.children[0], topbar: main.querySelector('header'), content, sections: content.querySelectorAll('section'), metrics: content.querySelector('[class*="metricsRow"]') };
};

export default function ScreenFrame({ screen, frameH = 860 }) {
  const wrap = useRef(null);
  const frame = useRef(null);
  const [scale, setScale] = useState(0.6);
  const [marks, setMarks] = useState([]);

  useLayoutEffect(() => {
    const el = wrap.current;
    const fit = () => setScale(el.clientWidth / FRAME_W);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Pantalla inerte: es una vista de documentación, nada se puede clicar ni enfocar.
  useEffect(() => { frame.current?.setAttribute('inert', ''); }, []);
  useEffect(() => {
    const restore = () => {
      document.title = DOC_TITLE;
      const l = faviconEl();
      if (l && DOC_FAVICON) l.setAttribute('href', DOC_FAVICON);
    };
    const t = setTimeout(restore, 100);
    return () => { clearTimeout(t); restore(); };
  }, []);

  useEffect(() => {
    const t = setTimeout(() => {
      const f = frame.current;
      const o = wrap.current.getBoundingClientRect();
      try {
        const p = (screen.pieces ?? pieces)(f);
        setMarks(screen.zones.map(([, pick], i) => {
          const r = pick(p).getBoundingClientRect();
          if (!screen.corner && i === 0) return { n: 1, x: r.left - o.left + r.width / 2, y: r.top - o.top + r.height * 0.7 };
          if (!screen.corner && i === 1) return { n: 2, x: r.left - o.left + r.width * 0.55, y: r.top - o.top + r.height / 2 };
          return screen.corner ? { n: i + 1, x: r.left - o.left - 4, y: r.top - o.top + 16 } : { n: i + 1, x: r.right - o.left - 14, y: r.top - o.top + 14 };
        }));
      } catch { setMarks([]); }
    }, 400);
    return () => clearTimeout(t);
  }, [scale, screen]);

  const Screen = screen.Screen;
  return (
    <div className="tplWrap" ref={wrap} style={{ height: frameH * scale }}>
      <div className="tplFrame" ref={frame} style={{ width: FRAME_W, height: frameH, transform: `scale(${scale})` }}>
        <Screen />
      </div>
      {marks.map((m) => (
        <span key={m.n} className="numMark numMarkSm tplMark" style={{ left: m.x, top: m.y }}>{m.n}</span>
      ))}
    </div>
  );
}

