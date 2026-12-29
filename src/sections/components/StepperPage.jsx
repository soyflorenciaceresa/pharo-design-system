import Stepper from '@kit/components/Stepper/Stepper.jsx';
import SelectionPage from './selection/SelectionPage.jsx';

const STEPS = [
  { id: 'cart', label: 'Carrito' },
  { id: 'ship', label: 'Envío' },
  { id: 'pay', label: 'Pago' },
  { id: 'review', label: 'Revisión' },
  { id: 'done', label: 'Listo' },
];
const SHORT = STEPS.slice(0, 3);
const Box = ({ width = 420, children }) => <div style={{ width, maxWidth: '100%' }}>{children}</div>;
const One = ({ steps = SHORT, current = 1, width, ...props }) => <Box width={width}><Stepper steps={steps} current={current} {...props} /></Box>;

const Interactive = () => (
  <div style={{ width: 'calc(100% + 48px)', flexShrink: 0, maxWidth: 720, overflowX: 'auto' }}>
    <div style={{ minWidth: 340, padding: '6px 0' }}><Stepper steps={STEPS} current={2} /></div>
  </div>
);

const doc = {
  title: 'Stepper',
  description: 'Muestra en qué paso de un proceso estás, cuáles ya completaste y cuáles faltan.',
  file: 'Stepper/Stepper.jsx',
  Interactive,
  anatomy: {
    sample: <Box width={360}><Stepper steps={STEPS.slice(0, 3)} current={1} /></Box>,
    parts: [
      { name: 'Marcador', selector: 'li:nth-child(1) [class*="_marker_"]' },
      { name: 'Conector', selector: 'li:nth-child(2) [class*="_line_"]' },
      { name: 'Etiqueta', selector: 'li:nth-child(2) [class*="_text_"]', side: 'bottom' },
    ],
  },
  states: [
    { name: 'Completado', node: <One steps={SHORT.slice(0, 1)} current={1} width={120} /> },
    { name: 'Actual', node: <One steps={SHORT.slice(0, 1)} current={0} width={120} /> },
    { name: 'Pendiente', node: <One steps={SHORT.slice(0, 1)} current={-1} width={120} /> },
    { name: 'Con error', node: <One steps={SHORT.slice(0, 1)} current={0} error width={120} /> },
  ],
  variants: [
    { name: 'Horizontal (por defecto)', node: <One /> },
    { name: 'Vertical', node: <Box width={200}><Stepper steps={STEPS.slice(0, 3)} current={1} orientation="vertical" /></Box> },
  ],
  variantsUsage: [
    ['Horizontal', 'En casi todos los casos: hasta 5 pasos con nombres cortos.'],
    ['Vertical', 'Con más pasos o nombres largos, o al costado de un formulario en pantallas anchas.'],
  ],
  measures: {
    zoom: 1.3,
    sample: <div style={{ width: 240 }}><Stepper steps={STEPS.slice(0, 2)} current={1} /></div>,
    build: (w, { rel, box, tag }) => {
      const m = [...w.querySelectorAll('[class*="_marker_"]')].map(rel);
      const l = rel(w.querySelector('[class*="_line_"]'));
      return [
        box(m[0], 'cotaBtn', { borderRadius: '50%' }),
        box(m[1], 'cotaBtn', { borderRadius: '50%' }),
        box(l),
        tag('marcador 28 · borde 3', m[0].x, m[0].y - 34),
        tag('línea 4', l.x + l.w / 2, m[0].y - 60, 'center'),
        tag('halo 4', m[1].x + m[1].w, m[1].y - 34, 'right'),
      ];
    },
  },
  pairs: [
    {
      title: 'Cuándo usarlo',
      good: <One />,
      bad: <Box><Stepper steps={[{ id: 'a', label: 'Datos' }, { id: 'b', label: 'Contactos' }, { id: 'c', label: 'Documentos' }]} current={0} /></Box>,
      goodText: 'Usalo en procesos con un orden: cada paso depende del anterior.',
      badText: 'Si las secciones se recorren en cualquier orden, usá Tabs.',
    },
    {
      title: 'Cantidad de pasos',
      good: <One />,
      bad: <Box width={300}><Stepper steps={[{ id: 'a', label: 'Datos' }, { id: 'b', label: 'Listo' }]} current={0} /></Box>,
      goodText: 'Entre 3 y 5 pasos.',
      badText: 'Con 2 pasos no hace falta.',
    },
  ],
  tokens: [
    ['--color-accent-indigo', 'Completado y actual: marcador y conector', 'color'],
    ['--color-accent-indigo-subtle', 'Halo del paso actual', 'color'],
    ['--color-border-default', 'Marcador y conector pendientes', 'color'],
    ['--color-surface-default', 'Fondo del marcador', 'color'],
    ['--color-text-default', 'Etiqueta', 'color'],
    ['--color-text-disabled', 'Etiqueta y número pendientes', 'color'],
    ['--color-danger-default', 'Paso con error', 'color'],
    ['--radius-full', 'Forma del marcador', 'size'],
    ['--spacing-sm', 'Gap entre marcador y texto', 'size'],
    ['--font-family-base', 'Familia tipográfica', 'family'],
  ],
  code: `import Stepper from '@pharo/design-system/components/Stepper/Stepper.jsx';

<Stepper
  steps={[{ id: 'cart', label: 'Carrito' }, { id: 'ship', label: 'Envío' }]}
  current={1}                 // índice desde 0; los anteriores quedan completos
  error={false}               // marca el paso actual con error
  orientation="horizontal"    // o "vertical"
/>`,
  a11y: {
    guidelines: 'Es una lista ordenada dentro de un nav con nombre. El paso actual lleva aria-current="step" y los completados o con error lo dicen en texto, no solo con color.',
    keyboard: 'No recibe foco: es un indicador, no una navegación. Avanzar o volver es parte de la pantalla, no del Stepper.',
    focusSample: <One />,
    focus: 'No tiene indicador de foco porque no es interactivo.',
    labelling: ['Cambiá aria-label si "Progreso" no alcanza para identificar el proceso.', 'Nombrá cada paso con una o dos palabras.'],
    disabled: 'No tiene estado deshabilitado. Los pasos pendientes se ven atenuados.',
    touch: 'No aplica: no es interactivo.',
    contrast: [
      ['Etiqueta', '#061E30', '#FFFFFF', 16.99, 4.5],
      ['Completado y actual contra el fondo', '#4F46E5', '#FFFFFF', 6.29, 3],
      ['Etiqueta pendiente', '#A3A3A3', '#FFFFFF', 2.52, 4.5],
      ['Marcador y conector pendientes', '#E5E5E5', '#FFFFFF', 1.26, 3],
    ],
    contrastNote: 'Los pasos pendientes se ven muy claros. Siguen la referencia de diseño, pero no llegan al mínimo.',
    pending: ['Oscurecer la etiqueta y el conector de los pasos pendientes.', 'En pantallas angostas no cambia solo a vertical.'],
  },
};

export default function StepperPage() {
  return <SelectionPage doc={doc} />;
}
