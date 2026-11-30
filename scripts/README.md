# Sincronizar Figma ↔ tokens ↔ documentación

La fuente de verdad es Figma. Dos comandos (desde `design-system/`):

```bash
npm run tokens:check   # compara la copia de las variables de Figma con tokens/tokens.css
npm run tokens:sync    # regenera esa copia desde un export nuevo de Figma y corre el chequeo
```

## Flujo para cambiar un token (ej. el color del botón primario)

1. **Figma**: cambiá la variable (`surface/action/default`, o más arriba en la cadena si querés que afecte a más cosas).
2. **Export**: corré `scripts/figma-export.snippet.js` con `use_figma` (solo lectura) y guardá el JSON en `figma-export/variables.json`.
3. **`npm run tokens:sync`**: actualiza `src/data/figmaTokens.js` (lo que muestran Foundations y Tokens), **regenera el bloque de Figma de `tokens/tokens.css`** y corre el chequeo. No hay que copiar nada a mano: `tokens.css` queda igual que Figma (mismos nombres y misma cadena de alias).
4. Los componentes no se tocan: ya leen estos tokens.
5. `npm run tokens:check` debe terminar sin "valor distinto" ni "valor fijo".

Solo el bloque entre `FIGMA:START` y `FIGMA:END` es generado. Debajo queda solo la sección *Solo en código* (tokens sin variable en Figma todavía); los componentes usan siempre los nombres de Figma. `npm run tokens:css` regenera solo el bloque.
- Responsive: se genera el modo Desktop. El modo Mobile no se aplica porque Figma no define el breakpoint.

## Qué compara el chequeo

- Nombre: `color/primary/default` → `--color-primary-default`.
- Valor ya resuelto (siguiendo alias y `var()`); en Responsive, el modo Desktop; en familias tipográficas, solo la principal.
- "Sin variable en el CSS" es informativo: tokens de Figma que el código todavía no define (o define con otro nombre).
- Regla: fuera de Primitives un token siempre apunta a otro token (alias), nunca a un valor fijo; los que no cumplen se listan como "con valor fijo".
- Sale con código 1 si hay valores distintos o valores fijos, así se puede usar en CI.
