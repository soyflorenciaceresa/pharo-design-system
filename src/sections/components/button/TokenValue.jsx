import { useEffect, useRef, useState } from 'react';

const toHex = (rgb) => {
  const m = rgb.match(/\d+(\.\d+)?/g);
  if (!m || m.length < 3) return rgb;
  return '#' + m.slice(0, 3).map((n) => Math.round(Number(n)).toString(16).padStart(2, '0')).join('').toUpperCase();
};

// Resuelve el valor real del token en el navegador (los alias de tokens.css son var(...)).
// kind: 'color' | 'size' | 'family' | 'weight'
export default function TokenValue({ token, kind }) {
  const [text, setText] = useState('');
  const probe = useRef(null);

  useEffect(() => {
    const el = probe.current;
    if (!el) return;
    const cs = getComputedStyle(el);
    if (kind === 'color') setText(toHex(cs.backgroundColor));
    else if (kind === 'size') setText(cs.width);
    else if (kind === 'family') setText(cs.fontFamily.split(',')[0].replace(/"/g, ''));
    else setText(cs.fontWeight);
  }, [token, kind]);

  const style =
    kind === 'color' ? { background: `var(${token})` }
    : kind === 'size' ? { width: `var(${token})` }
    : kind === 'family' ? { fontFamily: `var(${token})` }
    : { fontWeight: `var(${token})` };

  return (
    <span className="tokValue">
      {kind === 'color' && text && <span className="tokSwatch" style={{ background: text }} />}
      <span className="mono">{text}</span>
      <span ref={probe} aria-hidden="true" style={{ position: 'absolute', visibility: 'hidden', pointerEvents: 'none', height: 0, ...style }} />
    </span>
  );
}
