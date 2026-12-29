import DropdownMenu from '@kit/components/DropdownMenu/DropdownMenu.jsx';
import menu from '@kit/components/DropdownMenu/DropdownMenu.module.css';
import Button from '@kit/components/Button/Button.jsx';
import Dropdown from '@kit/components/Input/Dropdown/Dropdown.jsx';
import Tooltip from '@kit/components/Tooltip/Tooltip.jsx';
import { Icon } from '@kit/icons/icons.jsx';
import SelectionPage from './selection/SelectionPage.jsx';

const noop = () => {};
const ITEMS = [
  { id: 'edit', label: 'Editar', icon: 'icon-edit' },
  { id: 'export', label: 'Exportar', icon: 'bi-download' },
  { id: 'del', label: 'Eliminar', icon: 'bi-trash', destructive: true, separatorBefore: true },
];

const Trigger = (p) => <Button {...p} variant="tertiary" iconOnly iconStart="bi-three-dots" aria-label="Más acciones" />;
const One = ({ items = ITEMS, ...props }) => (
  <DropdownMenu aria-label="Más acciones" items={items} trigger={(p) => <Tooltip content="Más acciones"><Trigger {...p} /></Tooltip>} {...props} />
);

// Menú abierto y quieto, con los mismos estilos del componente, para mostrar estados sin mover el foco.
export const Open = ({ items = ITEMS, active, mark = {} }) => (
  <div className="ddStatic" inert="">
    <ul role="menu" className={menu.list}>
      {items.map((it, i) => (
        <li key={it.id} role="none" className={it.separatorBefore ? menu.sep : undefined} style={{ position: 'relative' }}>
          <div role="menuitem" className={[menu.item, i === active && menu.active, it.destructive && menu.destructive, it.disabled && menu.disabled].filter(Boolean).join(' ')}>
            {it.icon && <span className={menu.icon} aria-hidden="true"><Icon name={it.icon} size={16} /></span>}
            <span>{it.label}</span>
          </div>
          {mark[it.id]}
        </li>
      ))}
    </ul>
  </div>
);

const Num = ({ n, style }) => <span className="numMark numMarkSm" style={{ position: 'absolute', margin: 0, ...style }}>{n}</span>;
const side = (n, top = 6) => <Num n={n} style={{ left: 'calc(100% + 12px)', top }} />;

function Anatomy() {
  return (
    <div style={{ display: 'grid', gap: 8, justifyItems: 'start', padding: '0 32px' }}>
      <span style={{ position: 'relative', display: 'inline-flex' }}><Trigger tabIndex={-1} />{side(1)}</span>
      <div style={{ position: 'relative' }}>
        <Num n={2} style={{ right: 'calc(100% + 12px)', bottom: 8 }} />
        <Open
          mark={{
            edit: <><Num n={4} style={{ right: 'calc(100% + 12px)', top: 6 }} />{side(3)}</>,
            del: <>{side(5, -6)}{side(6, 18)}</>,
          }}
        />
      </div>
    </div>
  );
}

const doc = {
  title: 'Dropdown menu',
  description: 'Lista de acciones que se abre desde un botón. Para elegir un valor en un formulario, usá Dropdown.',
  file: 'DropdownMenu/DropdownMenu.jsx',
  Interactive: () => <One />,
  anatomy: {
    figure: <Anatomy />,
    parts: [{ name: 'Botón que abre' }, { name: 'Lista' }, { name: 'Acción' }, { name: 'Ícono (opcional)' }, { name: 'Separador' }, { name: 'Acción destructiva' }],
  },
  states: [
    { name: 'Cerrado', node: <One /> },
    { name: 'Focus', node: <div className="sim-focus-dd"><One /></div> },
    { name: 'Abierto', node: <Open /> },
    { name: 'Acción resaltada', node: <Open active={0} /> },
    { name: 'Acción disabled', node: <Open items={[ITEMS[0], { ...ITEMS[1], disabled: true }, ITEMS[2]]} /> },
  ],
  measures: {
    zoom: 1.25,
    sample: <Open />,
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
      title: 'Cuándo usarlo',
      good: <Open />,
      bad: <div style={{ width: 200 }}><Dropdown label="Acciones" options={[{ value: 'edit', label: 'Editar' }]} value="" onChange={noop} /></div>,
      goodText: 'Usalo para ejecutar acciones sobre un elemento.',
      badText: 'No uses un Dropdown para ejecutar acciones: es para elegir un valor.',
    },
    {
      title: 'Pocas acciones',
      good: <div style={{ display: 'flex', gap: 4 }}><Button variant="tertiary" iconOnly iconStart="icon-edit" aria-label="Editar" tabIndex={-1} /><Trigger tabIndex={-1} /></div>,
      bad: <Open items={[ITEMS[0]]} />,
      goodText: 'Dejá a la vista las acciones frecuentes y mandá el resto al menú.',
      badText: 'No abras un menú para una sola acción.',
    },
    {
      title: 'Acción destructiva',
      good: <Open />,
      bad: <Open items={[{ ...ITEMS[2], separatorBefore: false }, ITEMS[0], ITEMS[1]]} />,
      goodText: 'Ponela al final, separada del resto, y pedí confirmación.',
      badText: 'No la mezcles con las demás ni la pongas primera.',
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
    ['--radius-sm', 'Radio de la acción', 'size'],
    ['--spacing-xs', 'Padding de la lista', 'size'],
    ['--spacing-sm', 'Padding vertical de la acción y gap con el ícono', 'size'],
    ['--spacing-md-dense', 'Padding horizontal de la acción', 'size'],
    ['--font-family-base', 'Familia tipográfica', 'family'],
  ],
  code: `import DropdownMenu from '@pharo/design-system/components/DropdownMenu/DropdownMenu.jsx';

<DropdownMenu
  aria-label="Más acciones"
  placement="bottom-end"
  trigger={(props) => (
    <Button {...props} variant="tertiary" iconOnly iconStart="bi-three-dots" aria-label="Más acciones" />
  )}
  items={[
    { id: 'edit', label: 'Editar', icon: 'icon-edit', onSelect: edit },
    { id: 'export', label: 'Exportar', icon: 'bi-download', disabled: true },
    { id: 'del', label: 'Eliminar', icon: 'bi-trash', destructive: true, separatorBefore: true, onSelect: askDelete },
  ]}
/>

// placement: 'bottom-start' (por defecto) | 'bottom-end' | 'top-start' | 'top-end'`,
  a11y: {
    guidelines: 'Sigue el patrón de menú: el botón anuncia que abre un menú y si está abierto; la lista usa role="menu" y cada acción role="menuitem".',
    keyboard: 'Enter o Espacio sobre el botón abren el menú. Flecha arriba y abajo recorren las acciones, Inicio y Fin van a la primera y la última, Enter o Espacio ejecutan. Esc cierra y devuelve el foco al botón; Tab cierra y sigue.',
    focusSample: <div className="sim-focus-dd"><One /></div>,
    focus: 'El botón muestra su anillo de foco. Dentro del menú, la acción activa se marca con un fondo gris.',
    labelling: ['Pasá aria-label al menú y al botón cuando es solo ícono.', 'Nombrá cada acción con un verbo.', 'El ícono es decorativo: el nombre es el texto.'],
    disabled: 'La acción se muestra en gris, se anuncia como no disponible y las flechas la saltean.',
    touch: 'Cada acción mide alrededor de 36 px de alto, por debajo de los 44×44 recomendados en táctil: es un pendiente.',
    contrast: [
      ['Texto de la acción', '#061E30', '#FFFFFF', 16.99, 4.5],
      ['Destructiva', '#DC2626', '#FFFFFF', 4.83, 4.5],
      ['Destructiva resaltada', '#DC2626', '#F5F5F5', 4.43, 4.5],
      ['Fondo de la acción activa', '#F5F5F5', '#FFFFFF', 1.09, 3],
      ['Deshabilitada', '#A3A3A3', '#FFFFFF', 2.52, 4.5, true],
    ],
    contrastNote: 'La acción activa se distingue poco y el texto destructivo resaltado queda apenas por debajo. A resolver con diseño.',
    pending: ['No se reubica si no entra en la pantalla: elegí placement según la posición del botón.', 'No tiene submenús ni apertura con flecha abajo desde el botón.'],
  },
};

export default function DropdownMenuPage() {
  return <SelectionPage doc={doc} />;
}
