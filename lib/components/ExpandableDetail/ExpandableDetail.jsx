import { useEffect, useId, useRef, useState } from 'react';
import styles from './ExpandableDetail.module.css';

// Etapa 4 (sin frame de Figma — pendiente de validar con diseño). Contenido largo recortado con "Ver más / Ver menos" (una
// descripción, observaciones, una lista de notas). El botón aparece solo si el contenido realmente no entra: se mide con el
// ancho real (y se vuelve a medir al cambiar el tamaño). `lines` = líneas visibles recortadas (default 3). El contenido recortado
// sigue en el DOM, así que lectores de pantalla y la búsqueda del navegador lo encuentran. Controlado: `expanded` / `onToggle`.
export default function ExpandableDetail({ children, lines = 3, moreLabel = 'Ver más', lessLabel = 'Ver menos', expanded, onToggle, className }) {
  const id = useId();
  const ref = useRef(null);
  const [inner, setInner] = useState(false);
  const [overflows, setOverflows] = useState(false);
  const isOpen = expanded ?? inner;

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const measure = () => { if (!isOpen) setOverflows(el.scrollHeight - el.clientHeight > 1); };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [children, lines, isOpen]);

  const toggle = () => { if (expanded === undefined) setInner(!isOpen); onToggle?.(!isOpen); };
  return (
    <div className={className}>
      <div id={id} ref={ref} className={isOpen ? styles.open : styles.clamp} style={isOpen ? undefined : { '--ed-lines': lines }}>{children}</div>
      {(overflows || isOpen) && <button type="button" className={styles.toggle} aria-expanded={isOpen} aria-controls={id} onClick={toggle}>{isOpen ? lessLabel : moreLabel}</button>}
    </div>
  );
}
