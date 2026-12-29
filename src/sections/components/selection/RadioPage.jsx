import { useState } from 'react';
import RadioGroup, { Radio } from '@kit/components/Radio/Radio.jsx';
import Checkbox from '@kit/components/Checkbox/Checkbox.jsx';
import Dropdown from '@kit/components/Input/Dropdown/Dropdown.jsx';
import SelectionPage from './SelectionPage.jsx';

const noop = () => {};
const MODES = [{ value: 'camion', label: 'Camión' }, { value: 'tren', label: 'Tren' }, { value: 'barcaza', label: 'Barcaza' }];
const Group = ({ value = 'camion', ...props }) => <RadioGroup legend="Modo de transporte" options={MODES} value={value} onChange={noop} {...props} />;
const One = (props) => <Radio label="Camión" onChange={noop} {...props} />;
function Interactive() {
  const [v, setV] = useState('camion');
  return <RadioGroup legend="Modo de transporte" options={MODES} value={v} onChange={setV} />;
}

const doc = {
  title: 'Radio',
  description: 'Permite elegir una sola opción de un grupo. Todas las opciones quedan a la vista, una debajo de la otra.',
  file: 'Radio/Radio.jsx',
  Interactive,
  anatomy: {
    sample: <One checked />,
    parts: [
      { name: 'Círculo', selector: '[class*="_visual_"]' },
      { name: 'Label', selector: '[class*="_label_"]' },
    ],
  },
  states: [
    { name: 'Sin marcar', node: <One /> },
    { name: 'Marcado', node: <One checked /> },
    { name: 'Focus', node: <div className="sim-focus-radio"><One /></div> },
    { name: 'Disabled', node: <One disabled /> },
    { name: 'Disabled marcado', node: <One disabled checked /> },
    { name: 'Error (del grupo)', node: <Group value="" error="Elegí una opción" /> },
  ],
  variants: [
    { name: 'Vertical (por defecto)', node: <Group /> },
    { name: 'Horizontal, solo para dos o tres opciones cortas', node: <Group orientation="horizontal" /> },
  ],
  measures: {
    zoom: 3,
    sample: <One checked />,
    build: (w, { rel, box, tag }) => {
      const c = rel(w.querySelector('[class*="_visual_"]'));
      const l = rel(w.querySelector('[class*="_label_"]'));
      return [
        box(c, 'cotaBtn', { borderRadius: '50%' }),
        box(l),
        tag('círculo 20', c.x + c.w / 2, c.y - 34, 'center'),
        tag('gap 8', c.x + c.w + (l.x - c.x - c.w) / 2, c.y - 60, 'center'),
        tag('punto 8', c.x + c.w / 2, c.y + c.h + 12, 'center'),
        tag('14 · 400 · 1.4', l.x + l.w, c.y + c.h + 36, 'right'),
      ];
    },
  },
  pairs: [
    {
      title: 'Selección',
      good: <Group />,
      bad: <div style={{ display: 'grid', gap: 8 }}>{MODES.map((m, i) => <Checkbox key={m.value} label={m.label} checked={i === 0} onChange={noop} />)}</div>,
      goodText: 'Usá radios cuando se elige una sola opción.',
      badText: 'No uses checkboxes: sugieren que se puede marcar más de una.',
    },
    {
      title: 'Valor inicial',
      good: <Group />,
      bad: <Group value="" />,
      goodText: 'Dejá marcada la opción más común.',
      badText: 'No dejes el grupo sin marcar, salvo que elegir tenga que ser una decisión explícita.',
    },
    {
      title: 'Cantidad',
      good: <Group />,
      bad: <RadioGroup legend="Puerto" options={['Rosario', 'San Lorenzo', 'Bahía Blanca', 'Quequén', 'Zárate', 'Campana', 'Ramallo'].map((p) => ({ value: p, label: p }))} value="Rosario" onChange={noop} />,
      goodText: 'Hasta cinco opciones, con radios.',
      badText: 'Con muchas opciones usá Dropdown o Combobox.',
    },
    {
      title: 'Orientación',
      good: <Group />,
      bad: <Dropdown label="Modo de transporte" options={MODES} value="camion" onChange={noop} />,
      goodText: 'Con pocas opciones, mostralas todas.',
      badText: 'Un Dropdown esconde opciones que se podrían comparar de un vistazo.',
    },
  ],
  tokens: [
    ['--color-primary-default', 'Fondo y borde del círculo marcado', 'color'],
    ['--color-white', 'Punto interior', 'color'],
    ['--surface-input-default', 'Fondo sin marcar', 'color'],
    ['--color-border-default', 'Borde sin marcar', 'color'],
    ['--color-text-default', 'Label', 'color'],
    ['--color-accent-sidebar', 'Anillo de foco', 'color'],
    ['--surface-input-disabled', 'Fondo deshabilitado', 'color'],
    ['--color-text-disabled', 'Label deshabilitado', 'color'],
    ['--color-danger-default', 'Mensaje de error', 'color'],
    ['--radius-full', 'Forma del círculo', 'size'],
    ['--spacing-sm', 'Gap entre círculo y label, y entre opciones', 'size'],
    ['--font-family-base', 'Label · familia tipográfica', 'family'],
  ],
  code: `import RadioGroup from '@pharo/design-system/components/Radio/Radio.jsx';

<RadioGroup
  legend="Modo de transporte"
  value={mode}
  onChange={setMode}            // recibe el value, no el evento
  options={[{ value: 'camion', label: 'Camión' }, { value: 'tren', label: 'Tren' }]}
  orientation="vertical"        // o "horizontal"
  error={error}
/>`,
  a11y: {
    guidelines: 'Cada opción es un radio nativo, y el grupo es un fieldset con su legend, así que el lector de pantalla anuncia el nombre del grupo, la opción y si está marcada.',
    keyboard: 'Tab entra al grupo en la opción marcada y sale de él. Las flechas pasan de una opción a otra y la marcan. Espacio marca la opción con foco.',
    focusSample: <div className="sim-focus-radio"><One checked /></div>,
    focus: 'Anillo de 2px separado 2px del círculo, solo con teclado (:focus-visible).',
    labelling: ['Usá siempre legend: nombra la pregunta que responden las opciones.', 'El label está asociado al radio: hacer clic en el texto lo marca.'],
    disabled: 'Una opción deshabilitada no recibe foco ni se puede marcar. Con disabled en el grupo, se deshabilitan todas.',
    touch: 'El círculo mide 20×20 px y el label también es clicable. No hay un área mínima de 44×44 en táctil: es un pendiente.',
    contrast: [
      ['Texto del label', '#061E30', '#FFFFFF', 16.99, 4.5],
      ['Círculo marcado contra el fondo', '#4059FD', '#FFFFFF', 5.17, 3],
      ['Punto contra el relleno', '#FFFFFF', '#4059FD', 5.17, 3],
      ['Borde sin marcar contra el fondo', '#E5E5E5', '#FFFFFF', 1.26, 3],
      ['Deshabilitado: texto', '#A3A3A3', '#FFFFFF', 2.52, 4.5, true],
    ],
    contrastNote: 'El borde del radio sin marcar casi no se distingue del fondo blanco. Es el mismo punto pendiente de Checkbox.',
    pending: ['El mensaje de error no está vinculado al grupo con aria-describedby, así que el lector no lo anuncia.'],
  },
};

export default function RadioPage() {
  return <SelectionPage doc={doc} />;
}
