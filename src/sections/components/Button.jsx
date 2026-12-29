import { useEffect, useRef, useState } from 'react';
import Button from '@kit/components/Button/Button.jsx';
import DocGrid from '../../lib/DocGrid.jsx';

const noop = () => {};

/* ───────────────────────── Overview ───────────────────────── */

const TYPES = [
  { name: 'Primary', variant: 'primary', label: 'Guardar' },
  { name: 'Secondary', variant: 'secondary', label: 'Cancelar' },
  { name: 'Tertiary', variant: 'tertiary', label: 'Limpiar filtros' },
];

const CHOOSING = [
  { level: 'High emphasis', component: 'Button · Primary', rationale: 'Acción principal de la vista. Máximo una por vista o sección.', examples: 'Guardar, Nuevo buque, Siguiente' },
  { level: 'Medium emphasis', component: 'Button · Secondary', rationale: 'Acción secundaria que convive con la principal.', examples: 'Cancelar, Recargar, Exportar' },
  { level: 'Low emphasis', component: 'Button · Tertiary', rationale: 'Acción terciaria o de baja jerarquía, sin contenedor visible en reposo.', examples: 'Limpiar filtros, Ver detalle' },
];

function Overview() {
  return (
    <>
      <div className="tokGroup">
        <h2>Types</h2>
        <div className="demo demoHero demoHeroTall">
          {TYPES.map((t, i) => (
            <div key={t.name} className="heroItem">
              <Button variant={t.variant} onClick={noop}>{t.label}</Button>
              <span className="numMark">{i + 1}</span>
            </div>
          ))}
        </div>

        <ul className="typeList">
          {TYPES.map((t, i) => (
            <li key={t.name}><span className="numMark numMarkSm">{i + 1}</span>{t.name}</li>
          ))}
        </ul>
      </div>

      <div className="tokGroup">
        <h2>Jerarquía</h2>
        <div className="demo demoHero demoHeroTall hierarchyStack">
          {TYPES.map((t) => (
            <Button key={t.name} variant={t.variant} onClick={noop}>{t.label}</Button>
          ))}
        </div>
      </div>

      <div className="tokGroup">
        <h2>Choosing buttons</h2>
        <DocGrid
          columns={[
            { key: 'level', label: 'Level of emphasis', width: 200 },
            { key: 'component', label: 'Component', width: 200 },
            { key: 'rationale', label: 'Rationale' },
            { key: 'examples', label: 'Example actions', width: 260 },
          ]}
          rows={CHOOSING}
        />
      </div>
    </>
  );
}

/* ───────────────────────── Specs ───────────────────────── */

const VARIANTS = [
  { name: 'Primary', node: <Button tabIndex={-1}>Button</Button> },
  { name: 'Right Icon', node: <Button iconEnd="bi-chevron-right" tabIndex={-1}>Button</Button> },
  { name: 'Left Icon', node: <Button iconStart="icon-plus" tabIndex={-1}>Button</Button> },
  { name: 'Icon Only', node: <Button iconOnly iconStart="icon-plus" aria-label="Agregar" tabIndex={-1} /> },
];

const SIMULATED = { hover: 'sim-hover', pressed: 'sim-pressed', focus: 'sim-focus' };
const STATES = [
  ['default', 'Default'],
  ['hover', 'Hover'],
  ['pressed', 'Pressed'],
  ['focus', 'Focus'],
  ['disabled', 'Disabled'],
];

function NumberedBox({ items }) {
  return (
    <>
      <div className="demo demoHero">
        {items.map((it, i) => (
          <div key={it.name} className="heroItem">
            {it.node}
            <span className="numMark">{i + 1}</span>
          </div>
        ))}
      </div>
      <ul className="typeList">
        {items.map((it, i) => (
          <li key={it.name}><span className="numMark numMarkSm">{i + 1}</span>{it.name}</li>
        ))}
      </ul>
    </>
  );
}

const PARTS = [['Contenedor'], ['Ícono leading'], ['Label'], ['Ícono trailing'], ['Borde'], ['Anillo de foco']];

// Marcador numerado con línea guía hacia el elemento (arriba o abajo del botón).
function AnatMark({ n, side, left }) {
  return (
    <span className={`anatMk anatMk-${side}`} style={{ left }}>
      <span className="anatNum">{n}</span>
      <span className="anatLine" />
    </span>
  );
}

function Anatomy() {
  return (
    <>
      <div className="demo anatomyFig">
        <figure className="anatCol">
          <div className="anatStage">
            <Button iconStart="icon-plus" tabIndex={-1}>Label</Button>
            <AnatMark n={1} side="top" left="4%" />
            <AnatMark n={3} side="top" left="64%" />
            <AnatMark n={2} side="bottom" left="22%" />
          </div>
          <figcaption>Left Icon</figcaption>
        </figure>
        <figure className="anatCol">
          <div className="anatStage">
            <Button iconEnd="bi-chevron-right" tabIndex={-1}>Label</Button>
            <AnatMark n={4} side="bottom" left="82%" />
          </div>
          <figcaption>Right Icon</figcaption>
        </figure>
        <figure className="anatCol">
          <div className="anatStage">
            <Button variant="secondary" tabIndex={-1}>Label</Button>
            <AnatMark n={5} side="top" left="76%" />
          </div>
          <figcaption>Secondary</figcaption>
        </figure>
        <figure className="anatCol">
          <div className="anatStage">
            <Button className="sim-focus" tabIndex={-1}>Label</Button>
            <AnatMark n={6} side="bottom" left="100%" />
          </div>
          <figcaption>Primary · Focus</figcaption>
        </figure>
      </div>
      <ul className="typeList">
        {PARTS.map(([name], i) => (
          <li key={name}>
            <span className="numMark numMarkSm">{i + 1}</span>
            <span>{name}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

const SIZING = [
  { p: 'Height', a: 'hug → 32.8px (8 + 16.8 + 8)', o: 'hug → 32.8px (el borde se dibuja inset)', i: '32px (8 + 16 + 8)' },
  { p: 'Width', a: 'hug, sin min/max definidos', o: 'hug', i: '32px fijo (cuadrado)' },
  { p: 'Padding x / y', a: '--spacing-padding-button-x (16px) / --spacing-padding-button-y (8px)', o: 'ídem', i: '--spacing-padding-button-y (8px) en los 4 lados' },
  { p: 'Gap ícono–label', a: '--spacing-gap-button (4px)', o: 'ídem', i: 'No aplica' },
  { p: 'Radius', a: '--radius-button (8px)', o: 'ídem', i: 'ídem' },
  { p: 'Ícono', a: '--size-icon-sm (16×16)', o: '—', i: '--size-icon-sm (16×16)' },
  { p: 'Borde', a: 'ninguno', o: '--border-action-secondary-width (1px)', i: 'ninguno' },
];

// Figura de cotas: el Button real a escala 3× con capas de medición (padding, ícono, label) y
// etiquetas en px reales. Las capas se calculan midiendo el botón renderizado.
export function MeasureFigure({ kind, variant = 'primary' }) {
  const wrap = useRef(null);
  const [g, setG] = useState(null);

  useEffect(() => {
    const w = wrap.current;
    if (!w) return;
    const rel = (el) => {
      const r = el.getBoundingClientRect();
      const o = w.getBoundingClientRect();
      return { x: r.left - o.left, y: r.top - o.top, w: r.width, h: r.height };
    };
    const btn = w.querySelector('button');
    const icon = btn.querySelector('[class*="_icon_"]');
    const label = btn.querySelector('[class*="_label_"]');
    setG({ btn: rel(btn), icon: icon && rel(icon), label: label && rel(label) });
  }, [kind]);

  const box = (r, cls, extra) => <span className={cls} style={{ left: r.x, top: r.y, width: r.w, height: r.h, ...extra }} />;
  const tag = (text, x, y, align = 'left') => (
    <span className="cota" style={{ left: x, top: y, transform: align === 'center' ? 'translateX(-50%)' : align === 'right' ? 'translateX(-100%)' : undefined }}>{text}</span>
  );

  return (
    <div className="sizingPanel">
      <div className="sizingWrap" ref={wrap}>
        {kind === 'text' ? (
          <Button variant={variant} iconStart="icon-plus" tabIndex={-1}>Button</Button>
        ) : (
          <Button variant={variant} iconOnly iconStart="icon-plus" aria-label="Agregar" tabIndex={-1} />
        )}
        {g && (
          <>
            {box(g.btn, 'cotaBtn')}
            {g.icon && box(g.icon, 'cotaBox')}
            {g.label && box(g.label, 'cotaBox')}
            {kind === 'text' ? (
              <>
                {tag('px 16', g.btn.x, g.btn.y - 34)}
                {tag('py 8', g.btn.x + g.btn.w / 2, g.btn.y - 34, 'center')}
                {tag('h 32.8', g.btn.x - 16, g.btn.y + g.btn.h / 2 - 10, 'right')}
                {tag('gap 4', g.icon.x + g.icon.w + (g.label.x - g.icon.x - g.icon.w) / 2, g.btn.y + g.btn.h + 14, 'center')}
              </>
            ) : (
              <>
                {tag('p 8', g.btn.x, g.btn.y - 34)}
                {tag('ícono 16', g.btn.x + g.btn.w + 16, g.btn.y + g.btn.h / 2 - 10)}
                {tag('32 × 32', g.btn.x + g.btn.w / 2, g.btn.y + g.btn.h + 14, 'center')}
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function Sizing() {
  return (
    <>
      <p>Un único tamaño (md). Layout: fila, <code>align-items: center</code>, <code>justify-content: center</code>. Ancho hug; alto derivado del contenido (no hay height fijo). Cotas a escala 3×, valores en px reales.</p>
      <div className="sizingFig">
        <MeasureFigure kind="text" />
        <MeasureFigure kind="icon" />
      </div>
      <DocGrid
        columns={[
          { key: 'p', label: 'Propiedad', width: 160 },
          { key: 'a', label: 'Primary / Tertiary / Left / Right Icon' },
          { key: 'o', label: 'Secondary' },
          { key: 'i', label: 'Icon Only' },
        ]}
        rows={SIZING}
      />
      <p className="tokMeta">El borde de Secondary se dibuja con <code>box-shadow: inset</code> para que todas las jerarquías midan lo mismo y se alineen en una fila.</p>
    </>
  );
}

// Tokens del componente: [token, uso, tipo de probe]
const TOKENS = [
  ['--surface-action-default', 'Primary · fondo en reposo', 'color'],
  ['--surface-action-hover', 'Primary · fondo en hover', 'color'],
  ['--surface-action-pressed', 'Primary · fondo en pressed', 'color'],
  ['--surface-action-disabled', 'Primary · fondo deshabilitado', 'color'],
  ['--text-on-action', 'Primary · texto e íconos', 'color'],
  ['--surface-action-secondary-default', 'Secondary · fondo en reposo', 'color'],
  ['--surface-action-secondary-hover', 'Secondary y Tertiary · fondo en hover', 'color'],
  ['--surface-action-secondary-pressed', 'Secondary y Tertiary · fondo en pressed', 'color'],
  ['--surface-action-secondary-disabled', 'Secondary · fondo deshabilitado', 'color'],
  ['--border-action-secondary-default', 'Secondary · borde en reposo', 'color'],
  ['--border-action-secondary-hover', 'Secondary · borde en hover', 'color'],
  ['--border-action-secondary-pressed', 'Secondary · borde en pressed', 'color'],
  ['--border-action-secondary-disabled', 'Secondary · borde deshabilitado', 'color'],
  ['--text-action-secondary-default', 'Secondary y Tertiary · texto en reposo', 'color'],
  ['--text-action-secondary-hover', 'Secondary y Tertiary · texto en hover', 'color'],
  ['--text-action-secondary-pressed', 'Secondary y Tertiary · texto en pressed', 'color'],
  ['--color-text-disabled', 'Texto e íconos deshabilitados', 'color'],
  ['--color-border-focus', 'Anillo de foco', 'color'],
  ['--font-family-base', 'Label · familia tipográfica', 'text'],
  ['--font-size-button-label', 'Label · tamaño', 'size'],
  ['--font-weight-button-label', 'Label · peso', 'text'],
  ['--spacing-padding-button-x', 'Padding horizontal del contenedor', 'size'],
  ['--spacing-padding-button-y', 'Padding vertical; padding total en Icon Only', 'size'],
  ['--spacing-gap-button', 'Gap entre ícono y label', 'size'],
  ['--radius-button', 'Radio del contenedor', 'size'],
  ['--size-icon-sm', 'Ícono leading / trailing', 'size'],
  ['--border-action-secondary-width', 'Borde de Secondary', 'size'],
  ['--border-width-focus', 'Anillo de foco', 'size'],
];

const toHex = (rgb) => {
  const m = rgb.match(/\d+(\.\d+)?/g);
  if (!m || m.length < 3) return rgb;
  return '#' + m.slice(0, 3).map((n) => Math.round(Number(n)).toString(16).padStart(2, '0')).join('').toUpperCase();
};

// Resuelve el valor real del token en el navegador (los alias de tokens.css son var(...)).
function TokenValue({ token, kind }) {
  const [text, setText] = useState('');
  const probe = useRef(null);
  useEffect(() => {
    const el = probe.current;
    if (!el) return;
    const cs = getComputedStyle(el);
    if (kind === 'color') setText(toHex(cs.backgroundColor));
    else if (kind === 'size') setText(cs.width);
    else setText(token === '--font-family-base' ? cs.fontFamily.split(',')[0].replace(/"/g, '') : cs.fontWeight);
  }, [token, kind]);
  const style =
    kind === 'color' ? { background: `var(${token})` } : kind === 'size' ? { width: `var(${token})` } : token === '--font-family-base' ? { fontFamily: `var(${token})` } : { fontWeight: `var(${token})` };
  return (
    <span className="tokValue">
      {kind === 'color' && text && <span className="tokSwatch" style={{ background: text }} />}
      <span className="mono">{text}</span>
      <span ref={probe} aria-hidden="true" style={{ position: 'absolute', visibility: 'hidden', pointerEvents: 'none', height: 0, ...style }} />
    </span>
  );
}

export function Specs() {
  return (
    <>
      <div className="tokGroup">
        <h2>Variantes</h2>
        <NumberedBox items={VARIANTS} />
      </div>

      <div className="tokGroup">
        <h2>Estados</h2>
        <NumberedBox
          items={STATES.map(([state, label]) => ({
            name: label,
            node: (
              <Button disabled={state === 'disabled'} className={SIMULATED[state]} tabIndex={-1}>
                Button
              </Button>
            ),
          }))}
        />
      </div>

      <div className="tokGroup">
        <h2>Anatomía</h2>
        <Anatomy />
      </div>

      <div className="tokGroup">
        <h2>Sizing</h2>
        <Sizing />
      </div>

      <div className="tokGroup">
        <h2>Tokens</h2>
        <DocGrid
          columns={[
            { key: 'token', label: 'Token', width: 300, render: (r) => <code className="tokName">{r.token}</code> },
            { key: 'value', label: 'Valor', width: 200, render: (r) => <TokenValue token={r.token} kind={r.kind} /> },
            { key: 'use', label: 'Uso' },
          ]}
          rows={TOKENS.map(([token, use, kind]) => ({ token, use, kind }))}
        />
      </div>
    </>
  );
}

/* ───────────────────────── Guidelines ───────────────────────── */

const WHEN_TO_USE = [
  { c: 'Enviar o guardar un formulario', v: 'Primary', alt: '—' },
  { c: 'Acción principal de un listado (Nuevo cliente)', v: 'Primary con ícono a la izquierda', alt: '—' },
  { c: 'Acción secundaria junto a la principal (Cancelar, Exportar)', v: 'Secondary', alt: '—' },
  { c: 'Acción de baja jerarquía en una card, panel o fila (Ver detalle, Limpiar filtros)', v: 'Tertiary', alt: '—' },
  { c: 'Avanzar en un flujo de varios pasos (Siguiente)', v: 'Primary con ícono a la derecha', alt: '—' },
  { c: 'Acción compacta con ícono universal (agregar, editar, cerrar)', v: 'Icon Only, siempre con tooltip', alt: '—' },
  { c: 'Navegar a otra página o URL', v: 'No usar Button', alt: 'Link, ítem de Sidebar o Breadcrumb' },
  { c: 'Activar o desactivar una opción', v: 'No usar Button', alt: 'Switch o Checkbox' },
  { c: 'Elegir entre vistas u opciones excluyentes', v: 'No usar Button', alt: 'Tabs, Radio o Select' },
  { c: 'Moverse entre páginas de resultados', v: 'No usar Button', alt: 'Pagination' },
  { c: 'Acción destructiva (Eliminar, Anular)', v: 'Secondary + modal de confirmación', alt: 'Falta una variante Danger (a validar con diseño)' },
];

export function Guidelines() {
  return (
    <>
      <div className="tokGroup">
        <h2>Cuándo usar cada tipo</h2>
        <DocGrid
          columns={[
            { key: 'c', label: 'Caso' },
            { key: 'v', label: 'Usá', width: 260 },
            { key: 'alt', label: 'Si no es una acción', width: 260 },
          ]}
          rows={WHEN_TO_USE}
        />
      </div>

      <div className="tokGroup">
        <h2>Escribir el label</h2>
        <ul className="docList">
          <li>Verbo en infinitivo + objeto: “Guardar cambios”, “Crear cliente”.</li>
          <li>Entre 1 y 3 palabras, en una sola línea.</li>
          <li>Mayúscula solo en la primera letra: “Nueva operación”.</li>
        </ul>
        <div className="dosdonts">
          <div className="do">
            <strong>Hacé</strong>
            <div className="doDemo"><Button onClick={noop}>Guardar cambios</Button><Button variant="secondary" onClick={noop}>Crear cliente</Button></div>
            Nombrá la acción con un verbo claro.
          </div>
          <div className="dont">
            <strong>Evitá</strong>
            <div className="doDemo"><Button onClick={noop}>ACEPTAR</Button><Button variant="secondary" onClick={noop}>OK.</Button></div>
            Mayúsculas, puntos finales o labels genéricos como “Aceptar” u “OK” cuando se puede nombrar la acción.
          </div>
        </div>
      </div>

      <div className="tokGroup">
        <h2>Agrupar botones</h2>
        <ul className="docList">
          <li>Máximo un Primary por vista o por sección independiente.</li>
          <li>Con un primario y secundarios, el primario va siempre a la izquierda.</li>
          <li>Separá los botones de un mismo grupo con un token de spacing, nunca con un valor fijo.</li>
        </ul>
        <div className="dosdonts">
          <div className="do">
            <strong>Hacé</strong>
            <div className="doDemo">
              <Button onClick={noop}>Guardar</Button><Button variant="secondary" onClick={noop}>Cancelar</Button>
            </div>
            Un solo botón principal, acompañado por secundarios.
          </div>
          <div className="dont">
            <strong>Evitá</strong>
            <div className="doDemo"><Button onClick={noop}>Guardar</Button><Button onClick={noop}>Exportar</Button></div>
            Dos Primary uno al lado del otro: compiten por la atención.
          </div>
        </div>
      </div>

      <div className="tokGroup">
        <h2>Ubicación</h2>
        <DocGrid
          columns={[
            { key: 'ctx', label: 'Contexto', width: 220 },
            { key: 'rule', label: 'Dónde va el botón' },
          ]}
          rows={[
            { ctx: 'Formulario', rule: 'En el encabezado de la página, a la derecha del título: el principal (Guardar) a la izquierda del grupo y las secundarias (Cancelar) a continuación.' },
            { ctx: 'Listado', rule: 'En el encabezado, a la derecha del título: Nuevo como principal, y Recargar o Exportar como secundarias.' },
            { ctx: 'Diálogo', rule: 'En el pie del diálogo, alineado a la derecha: acción principal a la izquierda del grupo y Cancelar a continuación.' },
            { ctx: 'Card, panel o fila', rule: 'Acciones de baja jerarquía (Tertiary) dentro del contenido; nunca un Primary por fila.' },
            { ctx: 'Flujo de varios pasos', rule: 'Anterior y Siguiente separados: Anterior a la izquierda y Siguiente (Right Icon) a la derecha.' },
          ]}
        />
      </div>

      <div className="tokGroup">
        <h2>Comportamiento</h2>
        <ul className="docList">
          <li>Texto largo: el label se mantiene en una sola línea y, si el contenedor limita el ancho, se corta con puntos suspensivos; los íconos no se achican.</li>
          <li>Deshabilitado: el botón no responde a clic ni teclado. Explicá en pantalla qué falta para habilitarlo.</li>
          <li>Hover, Pressed y Focus son estados de interacción: no se configuran, los resuelve el componente.</li>
          <li>Tamaño único (md). Todavía no existen el estado de carga ni un tamaño grande.</li>
          <li>Con <code>href</code> se renderiza como enlace con el mismo aspecto; úsalo solo cuando navega.</li>
          <li>En pantallas táctiles el área activa se amplía a 44×44 sin cambiar el tamaño visual del botón.</li>
        </ul>
      </div>

      <div className="tokGroup">
        <h2>Íconos</h2>
        <ul className="docList">
          <li>Usá siempre un ícono de 16×16 de la librería de íconos; otro tamaño rompe el alto del botón.</li>
          <li>El ícono tiene que tener relación con la acción; no lo uses como decoración.</li>
          <li>Todo botón solo ícono lleva tooltip y <code>aria-label</code> que repita la acción.</li>
        </ul>
      </div>

      <div className="tokGroup">
        <h2>Otras cosas a evitar</h2>
        <ul className="docList">
          <li>Un Tertiary como único llamado a la acción de un formulario.</li>
          <li>Dejar un botón deshabilitado sin explicar qué falta para habilitarlo.</li>
          <li>Desacoplar la instancia para cambiar colores o padding, o dibujar botones sueltos en lugar de usar el componente.</li>
        </ul>
      </div>
    </>
  );
}

/* ───────────────────────── Accessibility ───────────────────────── */

const CONTRAST = [
  ['Texto blanco / Primary Default #4059FD', '5,17:1', '4,5:1', 'Cumple'],
  ['Texto blanco / Primary Hover #364CD7', '6,62:1', '4,5:1', 'Cumple'],
  ['Texto blanco / Primary Pressed #2D3EB1', '8,62:1', '4,5:1', 'Cumple'],
  ['Texto #4059FD / blanco (Secondary, Tertiary)', '5,17:1', '4,5:1', 'Cumple'],
  ['Texto #364CD7 / #F5F7FF (Hover)', '6,19:1', '4,5:1', 'Cumple'],
  ['Texto #2D3EB1 / #ECEEFF (Pressed)', '7,49:1', '4,5:1', 'Cumple'],
  ['Anillo de foco #667AFD / fondo blanco', '3,64:1', '3:1', 'Cumple'],
  ['Texto deshabilitado #A3A3A3 / #D9DEFF', '1,90:1', '—', 'Exento (1.4.3)'],
];

export function Accessibility() {
  const [showContrast, setShowContrast] = useState(false);
  return (
    <>
      <div className="tokGroup">
        <h2>Patrón</h2>
        <p>Sigue el patrón Button de WAI-ARIA APG. Se implementa con el elemento nativo <code>&lt;button type="button"&gt;</code> (<code>type="submit"</code> en formularios).</p>
      </div>

      <div className="tokGroup">
        <h2>Teclado</h2>
        <DocGrid
          columns={[
            { key: 'k', label: 'Tecla', width: 200 },
            { key: 'a', label: 'Acción' },
          ]}
          rows={[
            { k: 'Tab / Shift+Tab', a: 'Mueve el foco al botón siguiente o anterior, según el orden del DOM.' },
            { k: 'Enter', a: 'Activa el botón.' },
            { k: 'Espacio', a: 'Activa el botón al soltar la tecla.' },
          ]}
        />
        <ul className="docList">
          <li>El orden de foco sigue el orden visual (izquierda a derecha, arriba a abajo).</li>
          <li>El botón no mueve el foco por sí mismo. Si abre un modal, el foco va al modal y vuelve al botón al cerrarlo.</li>
          <li>Con <code>disabled</code> nativo el botón sale del orden de tabulación. Si tiene que seguir siendo descubrible (por ejemplo, para explicar por qué está deshabilitado), usá <code>aria-disabled="true"</code> e ignorá la activación.</li>
        </ul>
      </div>

      <div className="tokGroup">
        <h2>Lector de pantalla</h2>
        <ul className="docList">
          <li>Rol: <code>button</code> (nativo).</li>
          <li>Nombre accesible: el texto del label. En solo ícono, <code>aria-label</code> es obligatorio (“Agregar fila”).</li>
          <li>Los íconos llevan <code>aria-hidden="true"</code>: son decorativos cuando hay label.</li>
          <li>Anuncios: Default → “Guardar, botón”. Disabled → “Guardar, botón, no disponible”. Si abre un menú: <code>aria-haspopup="menu"</code> + <code>aria-expanded</code>.</li>
        </ul>
      </div>

      <div className="tokGroup">
        <h2>Visual</h2>
        <p>Todos los pares de texto y fondo cumplen WCAG 2.2 AA (4,5:1 para texto, 3:1 para el anillo de foco). El texto deshabilitado está exento.</p>
        <Button variant="tertiary" iconEnd={showContrast ? undefined : 'bi-chevron-down'} aria-expanded={showContrast} onClick={() => setShowContrast(!showContrast)}>
          {showContrast ? 'Ocultar los ratios de contraste' : 'Ver los ratios de contraste'}
        </Button>
        {showContrast && (
          <div style={{ marginTop: 'var(--spacing-sm)' }}>
            <DocGrid
              columns={[
                { key: 'p', label: 'Par' },
                { key: 'c', label: 'Contraste', width: 120 },
                { key: 'm', label: 'Mínimo', width: 100 },
                { key: 'r', label: 'Resultado', width: 150 },
              ]}
              rows={CONTRAST.map(([p, c, m, r]) => ({ p, c, m, r }))}
            />
          </div>
        )}
        <ul className="docList" style={{ marginTop: 'var(--spacing-md)' }}>
          <li>Área táctil: 32.8px de alto supera el mínimo AA de 24×24. En pantallas táctiles (`pointer: coarse`) el área activa se amplía a 44×44 sin cambiar el tamaño visual.</li>
          <li>No depender solo del color: el foco agrega un anillo, y el estado Disabled se refuerza con cursor y, si aplica, un texto que explique el motivo.</li>
          <li>Movimiento: las transiciones de color duran 120ms y se desactivan con <code>prefers-reduced-motion</code>.</li>
        </ul>
      </div>
    </>
  );
}

/* ───────────────────────── Página ───────────────────────── */

// Esta página es solo el Overview. Specs, Guidelines y Accessibility (exportados arriba) quedan
// disponibles para armar las páginas de cada tipo (Primary, Secondary, Text).
export default function ButtonDoc() {
  return (
    <section className="tokSection docPage">
      <h1>Overview</h1>
      <p className="homeDesc">El botón ejecuta una acción. Su tipo indica la importancia de la acción dentro de la pantalla.</p>
      <div className="homeDivider" role="separator" />
      <Overview />
    </section>
  );
}
