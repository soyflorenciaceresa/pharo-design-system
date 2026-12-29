import { useState } from 'react';
import Pagination from '@kit/components/Pagination/Pagination.jsx';
import SelectionPage from './selection/SelectionPage.jsx';

const noop = () => {};
const One = ({ page = 2, totalPages = 9, ...props }) => <Pagination page={page} totalPages={totalPages} onPrevious={noop} onNext={noop} {...props} />;
const Full = ({ page = 2 }) => <One page={page} totalPages={9} total={87} pageSize={10} pageSizeOptions={[10, 25, 50]} onPageSizeChange={noop} />;
function Interactive() {
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(10);
  return (
    <Pagination page={page} totalPages={Math.ceil(87 / size)} total={87} pageSize={size} pageSizeOptions={[10, 25, 50]}
      onPageSizeChange={(n) => { setSize(n); setPage(1); }} onPrevious={() => setPage((p) => p - 1)} onNext={() => setPage((p) => p + 1)} />
  );
}

const doc = {
  title: 'Pagination',
  description: 'Divide una lista larga en páginas y permite avanzar o retroceder de a una.',
  file: 'Pagination/Pagination.jsx',
  Interactive,
  anatomy: {
    sample: <One />,
    parts: [
      { name: 'Botón anterior', selector: 'button:first-of-type' },
      { name: 'Página actual y total', selector: 'span[class*="_label_"]', side: 'bottom' },
      { name: 'Botón siguiente', selector: 'button:last-of-type' },
    ],
  },
  states: [
    { name: 'Página intermedia', node: <One /> },
    { name: 'Primera página (anterior deshabilitado)', node: <One page={1} /> },
    { name: 'Última página (siguiente deshabilitado)', node: <One page={9} /> },
    { name: 'Focus', node: <div className="sim-focus-pag"><One /></div> },
  ],
  variants: [
    { name: 'Simple', node: <One /> },
    { name: 'Con rango', node: <One total={87} pageSize={10} /> },
    { name: 'Con filas por página', node: <Full /> },
  ],
  variantsIntro: 'Es siempre la misma paginación, con más o menos información.',
  variantsUsage: [
    ['Simple', 'Cuando no importa cuántos elementos hay, como en una grilla de módulos.'],
    ['Con rango', 'En listados, para saber cuántos resultados hay y cuáles se están viendo.'],
    ['Con filas por página', 'En tablas largas, para poder ver más filas de una vez.'],
  ],
  measures: {
    zoom: 3,
    sample: <One />,
    build: (w, { rel, box, tag }) => {
      const [p, n] = [...w.querySelectorAll('button')].map(rel);
      const l = rel(w.querySelector('span[class*="_label_"]'));
      return [
        box(p, 'cotaBtn', { borderRadius: 0 }),
        box(rel(w.querySelector('button svg'))),
        box(n, 'cotaBtn', { borderRadius: 0 }),
        box(l),
        tag('clic 24 · ícono 16', p.x + p.w / 2, p.y - 34, 'center'),
        tag('gap 8', n.x - (n.x - l.x - l.w) / 2, p.y - 60, 'center'),
        tag('12 · 500', l.x + l.w / 2, p.y + p.h + 12, 'center'),
      ];
    },
  },
  pairs: [
    {
      title: 'Cuándo usarla',
      good: <One total={87} pageSize={10} />,
      bad: <One page={1} totalPages={1} total={6} pageSize={10} />,
      goodText: 'Usala cuando los elementos no entran en una página.',
      badText: 'Con una sola página, no la muestres.',
    },
    {
      title: 'Contexto',
      good: <One total={87} pageSize={10} />,
      bad: <One />,
      goodText: 'En tablas y listados, mostrá el rango y el total.',
      badText: 'Sin el total no se sabe cuánto queda por revisar.',
    },
  ],
  tokens: [
    ['--color-text-secondary', 'Texto e íconos', 'color'],
    ['--color-accent-sidebar', 'Anillo de foco', 'color'],
    ['--color-border-default', 'Borde del selector de filas', 'color'],
    ['--color-surface-default', 'Fondo del selector de filas', 'color'],
    ['--color-text-default', 'Texto del selector de filas', 'color'],
    ['--radius-sm', 'Radio del selector de filas', 'size'],
    ['--spacing-sm', 'Gap entre elementos', 'size'],
    ['--font-family-base', 'Familia tipográfica', 'family'],
  ],
  code: `import Pagination from '@pharo/design-system/components/Pagination/Pagination.jsx';

<Pagination
  page={page}
  totalPages={totalPages}
  onPrevious={() => setPage(page - 1)}
  onNext={() => setPage(page + 1)}
  total={87}                      // opcional: muestra "11–20 de 87"
  pageSize={size}
  pageSizeOptions={[10, 25, 50]}  // opcional: "Filas por página"
  onPageSizeChange={(n) => { setSize(n); setPage(1); }}
/>`,
  a11y: {
    guidelines: 'Los botones son nativos y tienen nombre accesible ("Página anterior" y "Página siguiente"). El rango se anuncia al cambiar de página y el selector de filas es un select nativo con su etiqueta.',
    keyboard: 'Tab recorre el selector de filas, el botón anterior y el siguiente. Enter o Espacio activan el botón.',
    focusSample: <div className="sim-focus-pag"><One /></div>,
    focus: 'Anillo de 2px alrededor del área de clic, solo con teclado (:focus-visible).',
    labelling: ['No cambies el nombre accesible de los botones: el ícono solo no dice qué hacen.', '"Filas por página" está asociado a su selector.'],
    disabled: 'En la primera y en la última página, el botón que no corresponde se deshabilita y sale del orden de Tab.',
    touch: 'Cada botón tiene un área de clic de 24×24 px (ícono de 16), el mínimo de WCAG 2.5.8. No llega a los 44×44 recomendados en táctil.',
    contrast: [
      ['Texto e íconos', '#6A7883', '#FFFFFF', 4.54, 4.5],
      ['Borde del selector contra el fondo', '#E5E5E5', '#FFFFFF', 1.26, 3],
    ],
    pending: ['El contenedor no es un nav con nombre.', 'No permite saltar a una página ni ir a la primera o la última.'],
  },
};

export default function PaginationPage() {
  return <SelectionPage doc={doc} />;
}
