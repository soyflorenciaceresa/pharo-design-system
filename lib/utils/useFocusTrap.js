import { useEffect } from 'react';

const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

// Hook interno de los overlays modales (Drawer, ConfirmDialog, CommandMenu): al abrir, lleva el foco adentro
// (a `[data-autofocus]` o al primer elemento enfocable), mantiene Tab dentro del contenedor y al cerrar devuelve
// el foco a quien lo tenía. `ref` apunta al contenedor del overlay.
export default function useFocusTrap(ref, active) {
  useEffect(() => {
    if (!active || !ref.current) return undefined;
    const node = ref.current;
    const previous = document.activeElement;
    const items = () => [...node.querySelectorAll(FOCUSABLE)].filter((el) => el.offsetParent !== null);
    (node.querySelector('[data-autofocus]') || items()[0] || node).focus?.();

    function onKeyDown(e) {
      if (e.key !== 'Tab') return;
      const list = items();
      if (!list.length) { e.preventDefault(); return; }
      const first = list[0];
      const last = list[list.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
    node.addEventListener('keydown', onKeyDown);
    return () => { node.removeEventListener('keydown', onKeyDown); previous?.focus?.(); };
  }, [ref, active]);
}
