import { useState } from 'react';
import ContextMenu from '@kit/components/ContextMenu/ContextMenu.jsx';
import Button from '@kit/components/Button/Button.jsx';
import SelectionPage from './selection/SelectionPage.jsx';
import { Open } from './DropdownMenuPage.jsx';

const ITEMS = [
  { id: 'view', label: 'Visualizar', icon: 'bi-eye' },
  { id: 'edit', label: 'Editar', icon: 'icon-edit' },
  { id: 'del', label: 'Eliminar', icon: 'bi-trash', destructive: true, separatorBefore: true },
];

const AREA = {
  padding: 'var(--spacing-md) var(--spacing-lg)', background: 'var(--color-surface-default)',
  border: 'var(--border-width-default) solid var(--color-border-default)', borderRadius: 'var(--radius-md)',
  fontSize: 'var(--font-size-body)', whiteSpace: 'nowrap',
};
const Row = ({ children = 'Buque Santa Rosa', style, ...props }) => <div style={{ ...AREA, ...style }} {...props}>{children}</div>;
const FOCUS = { outline: '2px solid var(--color-accent-sidebar)', outlineOffset: 2 };

function Interactive() {
  const [last, setLast] = useState('');
  return (
    <div style={{ display: 'grid', gap: 'var(--spacing-sm)', justifyItems: 'center' }}>
      <ContextMenu aria-label="Acciones de Santa Rosa" tabIndex={0} style={AREA} items={ITEMS.map((i) => ({ ...i, onSelect: () => setLast(i.label) }))}>
        Clic derecho: Santa Rosa
      </ContextMenu>
      <span aria-live="polite" style={{ fontSize: 'var(--font-size-label)', color: 'var(--color-text-secondary)' }}>{last && `Elegiste ${last}`}</span>
    </div>
  );
}

const Num = ({ n, style }) => <span className="numMark numMarkSm" style={{ position: 'absolute', margin: 0, ...style }}>{n}</span>;
const side = (n, top = 6) => <Num n={n} style={{ left: 'calc(100% + 12px)', top }} />;

function Anatomy() {
  return (
    <div style={{ display: 'grid', gap: 8, justifyItems: 'start', padding: '0 32px' }}>
      <span style={{ position: 'relative' }}><Row />{side(1, 12)}</span>
      <div style={{ position: 'relative', marginLeft: 24 }}>
        <Num n={2} style={{ right: 'calc(100% + 12px)', bottom: 8 }} />
        <Open items={ITEMS} mark={{ view: side(3), del: <>{side(4, -6)}{side(5, 18)}</> }} />
      </div>
    </div>
  );
}

const doc = {
  title: 'Context menu',
  description: 'Menú de acciones que se abre con clic derecho sobre un elemento. Es un atajo: las mismas acciones tienen que estar también a la vista.',
  file: 'ContextMenu/ContextMenu.jsx',
  Interactive,
  anatomy: {
    figure: <Anatomy />,
    parts: [{ name: 'Área que responde al clic derecho' }, { name: 'Lista' }, { name: 'Acción' }, { name: 'Separador' }, { name: 'Acción destructiva' }],
  },
  states: [
    { name: 'Cerrado', node: <Row /> },
    { name: 'Área con focus', node: <Row style={FOCUS} /> },
    { name: 'Abierto', node: <Open items={ITEMS} /> },
    { name: 'Acción resaltada', node: <Open items={ITEMS} active={0} /> },
    { name: 'Acción disabled', node: <Open items={[ITEMS[0], { ...ITEMS[1], disabled: true }, ITEMS[2]]} /> },
  ],
  measures: {
    zoom: 1.25,
    sample: <Open items={ITEMS} />,
    build: (w, { rel, box, tag }) => {
      const list = rel(w.querySelector('[role="menu"]'));
      const item = rel(w.querySelector('[role="menuitem"]'));
      return [
        box(list, 'cotaBtn', { borderRadius: 4 }),
        box(item, 'cotaBox'),
        tag('mín. 180 · padding 4 · radio 4', list.x + list.w / 2, list.y - 34, 'center'),
        tag('acción 36 · padding 8 / 12', list.x + list.w / 2, list.y + list.h + 12, 'center'),
      ];
    },
  },
  pairs: [
    {
      title: 'Nunca el único camino',
      good: <Row style={{ display: 'flex', alignItems: 'center', gap: 16 }}>Santa Rosa <Button variant="tertiary" size="sm" iconOnly iconStart="bi-three-dots" aria-label="Más acciones" tabIndex={-1} /></Row>,
      bad: <Row>Santa Rosa</Row>,
      goodText: 'Ofrecé las acciones también en un botón visible.',
      badText: 'No escondas acciones solo en el clic derecho: no se descubren y en táctil no hay clic derecho.',
    },
    {
      title: 'Mismas acciones',
      good: <Open items={ITEMS} />,
      bad: <Open items={[{ id: 'x', label: 'Duplicar' }]} />,
      goodText: 'Mostrá las mismas acciones, en el mismo orden, que en el botón visible.',
      badText: 'No agregues acciones que solo existan en este menú.',
    },
  ],
  tokens: [
    ['--color-surface-default', 'Fondo de la lista', 'color'],
    ['--color-border-default', 'Borde y separador', 'color'],
    ['--color-surface-selected', 'Acción resaltada', 'color'],
    ['--color-text-default', 'Texto de la acción', 'color'],
    ['--color-icon-default', 'Ícono', 'color'],
    ['--color-danger-default', 'Acción destructiva', 'color'],
    ['--color-text-disabled', 'Acción deshabilitada', 'color'],
    ['--radius-md', 'Radio de la lista (sombra --elevation-2)', 'size'],
    ['--spacing-xs', 'Padding de la lista', 'size'],
    ['--spacing-sm', 'Padding vertical de la acción', 'size'],
    ['--spacing-md-dense', 'Padding horizontal de la acción', 'size'],
    ['--font-family-base', 'Familia tipográfica', 'family'],
  ],
  code: `import ContextMenu from '@pharo/design-system/components/ContextMenu/ContextMenu.jsx';

<ContextMenu
  aria-label="Acciones de la fila"
  tabIndex={0}          // para abrirlo también con el teclado
  onOpen={() => select(row)}
  items={[
    { id: 'view', label: 'Visualizar', icon: 'bi-eye', onSelect: view },
    { id: 'del', label: 'Eliminar', icon: 'bi-trash', destructive: true, separatorBefore: true, onSelect: askDelete },
  ]}
>
  {row.name}
</ContextMenu>

// as: elemento que envuelve el área ('div' por defecto). items: los mismos de DropdownMenu.`,
  a11y: {
    guidelines: 'La lista usa role="menu" y cada acción role="menuitem". El área no anuncia que tiene un menú, por eso las acciones tienen que existir también en un control visible.',
    keyboard: 'Con el foco en el área, la tecla Menú o Mayús+F10 abren el menú. Flecha arriba y abajo recorren las acciones, Inicio y Fin van a la primera y la última, Enter o Espacio ejecutan, Esc cierra y devuelve el foco.',
    focusSample: <Row style={FOCUS} />,
    focus: 'El área usa el foco del elemento que la contiene. La acción activa se marca con un fondo gris.',
    labelling: ['Pasá aria-label con el nombre del elemento sobre el que actúa.', 'Nombrá cada acción con un verbo.', 'Sumá tabIndex={0} al área si no contiene nada enfocable.'],
    disabled: 'La acción se muestra en gris, se anuncia como no disponible y las flechas la saltean.',
    touch: 'En pantallas táctiles no hay clic derecho y la pulsación larga no está garantizada: las acciones tienen que estar en un botón visible.',
    contrast: [
      ['Texto de la acción', '#061E30', '#FFFFFF', 16.99, 4.5],
      ['Destructiva', '#DC2626', '#FFFFFF', 4.83, 4.5],
      ['Destructiva resaltada', '#DC2626', '#F5F5F5', 4.43, 4.5],
      ['Fondo de la acción activa', '#F5F5F5', '#FFFFFF', 1.09, 3],
      ['Deshabilitada', '#A3A3A3', '#FFFFFF', 2.52, 4.5, true],
    ],
    contrastNote: 'Comparte los colores de Dropdown menu y sus mismos puntos a resolver con diseño.',
    pending: ['La posición dentro de la pantalla se calcula con un tamaño estimado.', 'No tiene submenús.'],
  },
};

export default function ContextMenuPage() {
  return <SelectionPage doc={doc} />;
}
