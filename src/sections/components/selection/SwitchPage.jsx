import { useState } from 'react';
import Switch from '@kit/components/Switch/Switch.jsx';
import Checkbox from '@kit/components/Checkbox/Checkbox.jsx';
import Button from '@kit/components/Button/Button.jsx';
import SelectionPage from './SelectionPage.jsx';

const noop = () => {};
const One = ({ label = 'Notificaciones', ...props }) => <Switch label={label} onChange={noop} {...props} />;
function Interactive() {
  const [v, setV] = useState(true);
  return <Switch label="Notificaciones" checked={v} onChange={(e) => setV(e.target.checked)} />;
}

const doc = {
  title: 'Switch',
  description: 'Activa o desactiva algo al instante, sin necesidad de guardar.',
  file: 'Switch/Switch.jsx',
  Interactive,
  anatomy: {
    sample: <One checked />,
    parts: [
      { name: 'Riel', selector: '[class*="_visual_"]' },
      { name: 'Perilla', selector: '[class*="_thumb_"]', side: 'bottom' },
      { name: 'Label', selector: '[class*="_label_"]' },
    ],
  },
  states: [
    { name: 'Apagado', node: <One /> },
    { name: 'Encendido', node: <One checked /> },
    { name: 'Focus', node: <div className="sim-focus-switch"><One /></div> },
    { name: 'Disabled apagado', node: <One disabled /> },
    { name: 'Disabled encendido', node: <One disabled checked /> },
  ],
  measures: {
    zoom: 2,
    sample: <One checked />,
    build: (w, { rel, box, tag }) => {
      const t = rel(w.querySelector('[class*="_visual_"]'));
      const k = rel(w.querySelector('[class*="_thumb_"]'));
      const l = rel(w.querySelector('[class*="_label_"]'));
      return [
        box(t, 'cotaBtn', { borderRadius: 999 }),
        box(k, 'cotaBox', { borderRadius: '50%' }),
        box(l),
        tag('riel 36 × 20', t.x + t.w / 2, t.y - 34, 'center'),
        tag('gap 8', t.x + t.w + (l.x - t.x - t.w) / 2, t.y - 60, 'center'),
        tag('perilla 16 · margen 2', k.x + k.w / 2, t.y + t.h + 12, 'center'),
        tag('14 · 400 · 1.4', l.x + l.w, t.y + t.h + 36, 'right'),
      ];
    },
  },
  pairs: [
    {
      title: 'Efecto inmediato',
      good: <One checked />,
      bad: <div style={{ display: 'grid', gap: 12, justifyItems: 'start' }}><One label="Acepto los términos" /><Button tabIndex={-1}>Guardar</Button></div>,
      goodText: 'Usá el switch cuando el cambio se aplica en el momento.',
      badText: 'Si el cambio se confirma con un botón, usá Checkbox.',
    },
    {
      title: 'Etiqueta',
      good: <One checked />,
      bad: <One label="Desactivar notificaciones" />,
      goodText: 'Nombrá lo que se enciende, en positivo.',
      badText: 'No uses verbos ni negaciones: no se entiende qué significa encendido.',
    },
    {
      title: 'Varias opciones',
      good: <div style={{ display: 'grid', gap: 8 }}><One label="Correo" checked /><One label="SMS" /></div>,
      bad: <div style={{ display: 'grid', gap: 8 }}><Checkbox label="Correo" checked onChange={noop} /><One label="SMS" /></div>,
      goodText: 'En una misma lista de ajustes, usá el mismo control.',
      badText: 'No mezcles checkboxes y switches.',
    },
  ],
  tokens: [
    ['--color-gray-300', 'Riel apagado', 'color'],
    ['--color-gray-400', 'Riel apagado en hover', 'color'],
    ['--color-primary-default', 'Riel encendido', 'color'],
    ['--color-primary-hover', 'Riel encendido en hover', 'color'],
    ['--color-white', 'Perilla', 'color'],
    ['--color-accent-sidebar', 'Anillo de foco', 'color'],
    ['--surface-input-disabled', 'Riel apagado deshabilitado', 'color'],
    ['--color-primary-disabled', 'Riel encendido deshabilitado', 'color'],
    ['--color-text-default', 'Label', 'color'],
    ['--color-text-disabled', 'Label deshabilitado', 'color'],
    ['--radius-full', 'Forma del riel y la perilla', 'size'],
    ['--spacing-sm', 'Gap entre riel y label', 'size'],
    ['--font-family-base', 'Label · familia tipográfica', 'family'],
  ],
  code: `import Switch from '@pharo/design-system/components/Switch/Switch.jsx';

<Switch label="Notificaciones" checked={on} onChange={(e) => setOn(e.target.checked)} />
<Switch label="Deshabilitado" checked disabled />`,
  a11y: {
    guidelines: 'Es un input checkbox nativo con role="switch": el lector de pantalla lo anuncia como interruptor, encendido o apagado.',
    keyboard: 'Cada switch es una parada del orden de Tab. Espacio lo enciende y lo apaga.',
    focusSample: <div className="sim-focus-switch"><One checked /></div>,
    focus: 'Anillo de 2px separado 2px del riel, solo con teclado (:focus-visible).',
    labelling: ['El label está asociado al control: hacer clic en el texto lo cambia.', 'El texto del label no cambia según el estado.', 'Sin label visible, poné aria-label.'],
    disabled: 'Sale del orden de Tab y no se puede cambiar.',
    touch: 'El riel mide 36×20 px y el label también es clicable. No hay un área mínima de 44×44 en táctil: es un pendiente.',
    contrast: [
      ['Texto del label', '#061E30', '#FFFFFF', 16.99, 4.5],
      ['Riel encendido contra el fondo', '#4059FD', '#FFFFFF', 5.17, 3],
      ['Riel apagado contra el fondo', '#D4D4D4', '#FFFFFF', 1.48, 3],
      ['Perilla contra el riel apagado', '#FFFFFF', '#D4D4D4', 1.48, 3],
      ['Deshabilitado: texto', '#A3A3A3', '#FFFFFF', 2.52, 4.5, true],
    ],
    contrastNote: 'El estado apagado casi no se distingue. Es un punto a resolver con diseño, por ejemplo con un riel más oscuro.',
    pending: ['No tiene estado de carga para cambios que tardan en guardarse.'],
  },
};

export default function SwitchPage() {
  return <SelectionPage doc={doc} />;
}
