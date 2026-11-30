import Button from '@kit/components/Button/Button.jsx';
import DocGrid from '../../../lib/DocGrid.jsx';

// Contraste del texto contra su fondo en cada estado (WCAG 1.4.3: 4.5:1). Medido con los colores de los tokens.
// Disabled queda exento de WCAG, pero se informa.
const CONTRAST = {
  primary: [
    { state: 'Default', fg: '#FFFFFF', bg: '#4059FD', ratio: 5.17 },
    { state: 'Hover', fg: '#FFFFFF', bg: '#364CD7', ratio: 6.62 },
    { state: 'Pressed', fg: '#FFFFFF', bg: '#2D3EB1', ratio: 8.62 },
    { state: 'Disabled', fg: '#A3A3A3', bg: '#D9DEFF', ratio: 1.9, exempt: true },
  ],
  secondary: [
    { state: 'Default', fg: '#4059FD', bg: '#FFFFFF', ratio: 5.17 },
    { state: 'Hover', fg: '#364CD7', bg: '#F5F7FF', ratio: 6.19 },
    { state: 'Pressed', fg: '#2D3EB1', bg: '#ECEEFF', ratio: 7.49 },
    { state: 'Disabled', fg: '#A3A3A3', bg: '#FFFFFF', ratio: 2.52, exempt: true },
  ],
  tertiary: [
    { state: 'Default', fg: '#4059FD', bg: '#F7F8FA', ratio: 4.86 },
    { state: 'Hover', fg: '#364CD7', bg: '#F5F7FF', ratio: 6.19 },
    { state: 'Pressed', fg: '#2D3EB1', bg: '#ECEEFF', ratio: 7.49 },
    { state: 'Disabled', fg: '#A3A3A3', bg: '#F7F8FA', ratio: 2.37, exempt: true },
  ],
};

// Anillo de foco (#667AFD) contra lo que tiene al lado; mínimo WCAG 1.4.11: 3:1.
const FOCUS = {
  primary: { where: 'Anillo interno de 2px sobre el relleno del botón (#4059FD)', ratio: 1.42 },
  secondary: { where: 'Anillo externo de 2px sobre el fondo de la página (#F7F8FA)', ratio: 3.43 },
  tertiary: { where: 'Anillo interno de 2px sobre el fondo de la página (#F7F8FA)', ratio: 3.43 },
};

const RING = {
  primary: 'Anillo interno de 2px (inset), dentro del botón.',
  secondary: 'Borde de 1px más un anillo externo de 2px.',
  tertiary: 'Anillo interno de 2px (inset), dentro del botón.',
};

export default function ButtonA11yTab({ variant }) {
  const f = FOCUS[variant];
  return (
    <>
      <div className="tokGroup">
        <h2>Guidelines</h2>
        <p className="typeDesc a11yText">El botón es un <code>&lt;button&gt;</code> nativo (o un <code>&lt;a&gt;</code> cuando lleva <code>href</code>), así que el navegador y los lectores de pantalla ya conocen su rol. Su nombre accesible es su texto. Los íconos son decorativos (<code>aria-hidden</code>).</p>
      </div>
      <div className="tokGroup">
        <h2>Interacción con teclado</h2>
        <p className="typeDesc a11yText">Los botones están en el orden natural de tabulación: Tab avanza y Shift+Tab retrocede. Espacio y Enter activan el botón con foco.</p>
        <div className="demo demoHero demoHeroTall">
          <div className="bpBtnCol"><Button variant={variant} className="sim-focus" tabIndex={-1}>Button</Button></div>
        </div>
      </div>
      <div className="tokGroup">
        <h2>Indicador de foco</h2>
        <p className="typeDesc a11yText">{RING[variant]} Usa <code>--color-border-focus</code> y solo aparece con teclado (<code>:focus-visible</code>), no al hacer clic con el mouse.</p>
        <DocGrid
          columns={[
            { key: 'where', label: 'Dónde apoya el anillo', render: (r) => r.where },
            { key: 'ratio', label: 'Contraste', width: 260, render: (r) => <span>{r.ratio}:1 {r.ratio >= 3 ? '✓' : '✗ por debajo de 3:1 (WCAG 1.4.11)'}</span> },
          ]}
          rows={[f]}
        />
        {f.ratio < 3 && (
          <p className="typeDesc a11yText">El anillo interno apoya sobre el azul del propio botón y casi no se distingue. Es un punto a resolver con diseño: por ejemplo un anillo externo con separación, o un color de anillo con más contraste.</p>
        )}
      </div>
      <div className="tokGroup">
        <h2>Etiquetado</h2>
        <ul className="typeList">
          <li>Si el ícono solo repite el texto, no lo describas. Si agrega información que el texto no da, la etiqueta empieza con el texto y la información del ícono va después: funciona mejor para quien controla el dispositivo por voz.</li>
          <li>Un botón solo de ícono necesita <code>aria-label</code>, porque no tiene texto visible. El componente avisa por consola en desarrollo si falta.</li>
          <li>Un botón con texto largo se corta con “…” y conserva su nombre completo para el lector de pantalla.</li>
        </ul>
      </div>
      <div className="tokGroup">
        <h2>Estado deshabilitado</h2>
        <p className="typeDesc a11yText">Un botón deshabilitado sale del orden de Tab y no recibe foco ni clic. Si lleva <code>href</code> y está deshabilitado, se renderiza como botón y no como link.</p>
      </div>
      <div className="tokGroup">
        <h2>Área táctil</h2>
        <p className="typeDesc a11yText">En pantallas táctiles el área activa es de al menos 44×44 px, sin cambiar el tamaño visual del botón (32.8 px de alto). En un grupo de botones, las áreas contiguas pueden solaparse unos píxeles.</p>
      </div>
      <div className="tokGroup">
        <h2>Contraste</h2>
        <p className="typeDesc a11yText">El texto necesita al menos 4.5:1 contra su fondo (WCAG 1.4.3). El estado deshabilitado está exento, pero se informa.</p>
        <DocGrid
          columns={[
            { key: 'state', label: 'Estado', width: 140 },
            { key: 'fg', label: 'Texto', width: 130, render: (r) => <code className="tokName">{r.fg}</code> },
            { key: 'bg', label: 'Fondo', width: 130, render: (r) => <code className="tokName">{r.bg}</code> },
            { key: 'ratio', label: 'Contraste', render: (r) => <span>{r.ratio}:1 {r.ratio >= 4.5 ? '✓' : r.exempt ? '(exento: deshabilitado)' : '✗'}</span> },
          ]}
          rows={CONTRAST[variant]}
        />
      </div>
      <div className="tokGroup">
        <h2>Otros</h2>
        <ul className="typeList">
          <li>Modo de alto contraste (<code>forced-colors</code>): el botón dibuja un borde de 1px con el color de texto del sistema.</li>
          <li>Las transiciones se desactivan con <code>prefers-reduced-motion</code>.</li>
        </ul>
      </div>
    </>
  );
}
