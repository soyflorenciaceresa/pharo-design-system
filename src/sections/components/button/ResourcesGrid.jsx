import Badge from '@kit/components/Badge/Badge.jsx';
import DocGrid from '../../../lib/DocGrid.jsx';

const RESOURCES = [
  { type: 'Figma', label: 'Abrir en Figma', href: 'https://www.figma.com/design/bFoFYecHLZcuMroxIg8ZJI/Pharo-Design-System?node-id=591-1937', status: 'Disponible' },
  { type: 'Implementación', label: 'Ver en GitHub', href: 'https://github.com/soyflorenciaceresa/pharo-design-system/blob/main/lib/components/Button/Button.jsx', status: 'Disponible' },
];

export default function ResourcesGrid({ rows = RESOURCES }) {
  return (
    <DocGrid
      columns={[
        { key: 'type', label: 'Tipo', width: 220 },
        { key: 'link', label: 'Recurso', render: (r) => <a href={r.href} target="_blank" rel="noopener noreferrer">{r.label}</a> },
        { key: 'status', label: 'Estado', width: 180, render: (r) => <Badge type="success">{r.status}</Badge> },
      ]}
      rows={rows}
    />
  );
}
