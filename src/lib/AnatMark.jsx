// Marcador numerado con línea guía: arriba, abajo o a la derecha de la pieza.
// Con `top` explícito la línea guía termina justo en el borde de la parte señalada (arriba: `top` = y de la parte - 48;
// abajo: `top` = y + alto de la parte), en vez de en el borde de toda la figura. `line` alarga la línea guía (px: alto en arriba/abajo, ancho en la derecha; con `side="right"` y `left` explícito la línea nace en esa x).
export default function AnatMark({ n, side, left, top, line }) {
  const style = { left, top };
  if (side === 'top' && top !== undefined) style.bottom = 'auto';
  return (
    <span className={`anatMk anatMk-${side}`} style={style}>
      <span className="anatNum">{n}</span>
      <span className="anatLine" style={line ? (side === 'right' ? { width: line } : { height: line }) : undefined} />
    </span>
  );
}
