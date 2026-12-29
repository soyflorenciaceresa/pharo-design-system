import { useState } from 'react';
import SegmentedControl from '@kit/components/SegmentedControl/SegmentedControl.jsx';
import ButtonGroup from '@kit/components/ButtonGroup/ButtonGroup.jsx';
import Button from '@kit/components/Button/Button.jsx';
import SelectionPage from './SelectionPage.jsx';

const noop = () => {};
const VIEWS = [{ value: 'lista', label: 'Lista' }, { value: 'tarjetas', label: 'Tarjetas' }, { value: 'mapa', label: 'Mapa' }];
const WITH_ICON = [{ value: 'lista', label: 'Lista', icon: 'icon-maestros' }, ...VIEWS.slice(1)];
const One = ({ options = VIEWS, value = 'lista', ...props }) => <SegmentedControl aria-label="Vista" options={options} value={value} onChange={noop} {...props} />;
function Interactive() {
  const [v, setV] = useState('lista');
  return <SegmentedControl aria-label="Vista" options={VIEWS} value={v} onChange={setV} />;
}

const doc = {
  title: 'Segmented control',
  description: 'Cambia la vista o el modo de una pantalla eligiendo una entre pocas opciones cortas.',
  file: 'SegmentedControl/SegmentedControl.jsx',
  Interactive,
  anatomy: {
    sample: <One />,
    parts: [
      { name: 'Segmento elegido', selector: 'label:nth-of-type(1)' },
      { name: 'Segmento sin elegir', selector: 'label:nth-of-type(2)', side: 'bottom' },
      { name: 'Contenedor', selector: 'label:nth-of-type(3)' },
    ],
  },
  states: [
    { name: 'Default', node: <One /> },
    { name: 'Focus', node: <div className="sim-focus-seg"><One /></div> },
    { name: 'Una opción deshabilitada', node: <One options={[VIEWS[0], VIEWS[1], { ...VIEWS[2], disabled: true }]} /> },
    { name: 'Disabled', node: <One disabled /> },
  ],
  variants: [
    { name: 'Solo texto', node: <One /> },
    { name: 'Con ícono', node: <One options={WITH_ICON} /> },
    { name: 'Ancho completo (fullWidth)', node: <div style={{ width: 320, maxWidth: '100%' }}><One fullWidth /></div> },
  ],
  measures: {
    zoom: 1.5,
    sample: <One />,
    build: (w, { rel, box, tag }) => {
      const c = rel(w.querySelector('[role="radiogroup"]'));
      const s = rel(w.querySelector('[class*="_face_"]'));
      return [
        box(c, 'cotaBtn', { borderRadius: 12 }),
        box(s),
        tag(`alto ${Math.round(c.h / 1.5)}`, c.x + c.w / 2, c.y - 34, 'center'),
        tag('margen 4', c.x, c.y + c.h + 12),
        tag('14 · 500', c.x + c.w, c.y + c.h + 12, 'right'),
      ];
    },
  },
  pairs: [
    {
      title: 'Vista o acción',
      good: <One />,
      bad: <ButtonGroup attached aria-label="Vista">{VIEWS.map((v) => <Button key={v.value} variant="secondary" tabIndex={-1}>{v.label}</Button>)}</ButtonGroup>,
      goodText: 'Usalo para elegir una opción que queda marcada.',
      badText: 'Button group es para acciones: no muestra cuál está elegida.',
    },
    {
      title: 'Cantidad',
      good: <One />,
      bad: <div style={{ zoom: 0.75 }}><One options={['Día', 'Semana', 'Quincena', 'Mes', 'Trimestre', 'Año'].map((l) => ({ value: l, label: l }))} value="Día" /></div>,
      goodText: 'Entre dos y cinco opciones.',
      badText: 'Con más opciones usá Dropdown.',
    },
    {
      title: 'Texto',
      good: <One />,
      bad: <One options={[{ value: 'lista', label: 'Ver como lista' }, { value: 'tarjetas', label: 'Ver como tarjetas' }]} />,
      goodText: 'Una o dos palabras por segmento.',
      badText: 'Las frases ensanchan el control y cuesta comparar.',
    },
  ],
  tokens: [
    ['--color-surface-selected', 'Fondo del contenedor', 'color'],
    ['--color-surface-default', 'Fondo del segmento elegido', 'color'],
    ['--color-text-default', 'Texto elegido', 'color'],
    ['--color-text-secondary', 'Texto sin elegir', 'color'],
    ['--color-text-disabled', 'Texto deshabilitado', 'color'],
    ['--color-accent-sidebar', 'Anillo de foco', 'color'],
    ['--radius-md', 'Radio del contenedor', 'size'],
    ['--radius-sm', 'Radio del segmento', 'size'],
    ['--spacing-xs', 'Gap entre ícono y texto', 'size'],
    ['--font-size-body', 'Tamaño del texto', 'size'],
    ['--font-family-base', 'Familia tipográfica', 'family'],
  ],
  code: `import SegmentedControl from '@pharo/design-system/components/SegmentedControl/SegmentedControl.jsx';

<SegmentedControl
  aria-label="Vista"
  value={view}
  onChange={setView}            // recibe el value, no el evento
  options={[{ value: 'lista', label: 'Lista', icon: 'icon-maestros' }, { value: 'mapa', label: 'Mapa' }]}
  fullWidth={false}
/>`,
  a11y: {
    guidelines: 'Por debajo son radios nativos dentro de un contenedor con role="radiogroup": el lector de pantalla anuncia el grupo, la opción y cuál está elegida.',
    keyboard: 'Tab entra en la opción elegida y sale del control. Las flechas cambian de opción.',
    focusSample: <div className="sim-focus-seg"><One /></div>,
    focus: 'Anillo de 2px alrededor del segmento, solo con teclado (:focus-visible).',
    labelling: ['Poné siempre aria-label: el control no tiene título visible.', 'Cada segmento necesita texto. Un segmento solo de ícono no tiene nombre accesible.'],
    disabled: 'Las opciones deshabilitadas se saltean con las flechas.',
    touch: 'Cada segmento es clicable completo, pero mide menos de 44 px de alto: es un pendiente para táctil.',
    contrast: [
      ['Texto elegido', '#061E30', '#FFFFFF', 16.99, 4.5],
      ['Texto sin elegir sobre el contenedor', '#6A7883', '#F5F5F5', 4.16, 4.5],
      ['Segmento elegido contra el contenedor', '#FFFFFF', '#F5F5F5', 1.09, 3],
      ['Deshabilitado: texto', '#A3A3A3', '#F5F5F5', 2.31, 4.5, true],
    ],
    contrastNote: 'El texto sin elegir queda apenas por debajo de 4.5:1 y el segmento elegido se distingue sobre todo por la sombra. Son dos puntos a resolver con diseño.',
    pending: ['Los segmentos solo de ícono no admiten un nombre accesible propio.'],
  },
};

export default function SegmentedControlPage() {
  return <SelectionPage doc={doc} />;
}
