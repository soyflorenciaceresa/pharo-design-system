import Badge from '@kit/components/Badge/Badge.jsx';
import DocGrid from '../../lib/DocGrid.jsx';

// El estado sale de los archivos reales del kit: cada componente vive en components/<Nombre>/ con su
// <Nombre>.jsx (code) y su <Nombre>.module.css (css). Si falta uno, la celda lo marca como pendiente.
// La columna Code, además, solo figura disponible si el componente está en CODE_READY (ver abajo).
const jsxFiles = Object.keys(import.meta.glob(['@kit/components/*/*.jsx', '@kit/components/*/*/*.jsx']));
const cssFiles = Object.keys(import.meta.glob(['@kit/components/*/*.module.css', '@kit/components/*/*/*.module.css']));

const folderOf = (path) => path.split('/').slice(-2, -1)[0];
// Componentes con página de documentación, en el orden del sidebar. `folder` es la carpeta del kit
// (components/<folder>/), `to` la página de la web. Los que viven dentro de un grupo del sidebar (Input, Card, Chatbot)
// se listan como "Grupo: Componente". Breadcrumb se documenta pero no tiene carpeta propia (vive dentro de
// PageHeader), así que no aparece. Button y Alert son un solo componente con varias páginas de tipos.
const DOCUMENTED = [
  { label: 'Button', folder: 'Button', to: 'components/button/overview' },
  { label: 'Badge', folder: 'Badge', to: 'components/badge' },
  { label: 'Accordion', folder: 'Accordion', to: 'components/accordion' },
  { label: 'Activity item', folder: 'ActivityItem', to: 'components/activity-item' },
  { label: 'Activity list', folder: 'ActivityList', to: 'patterns/activity-list' },
  { label: 'Empty state', folder: 'EmptyState', to: 'patterns/empty-state' },
  { label: 'Module icon', folder: 'ModuleIcon', to: 'components/module-icon' },
  { label: 'Sidebar', folder: 'Sidebar', to: 'components/sidebar' },
  { label: 'Tabs', folder: 'Tabs', to: 'components/tabs' },
  { label: 'Toggle button', folder: 'ToggleButton', to: 'components/toggle-button' },
  { label: 'Top bar', folder: 'TopBar', to: 'components/top-bar' },
  { label: 'Checkbox', folder: 'Checkbox', to: 'components/checkbox' },
  { label: 'Checkbox list', folder: 'CheckboxList', to: 'components/checkbox-list' },
  { label: 'Alert', folder: 'Alert', to: 'components/alert/overview' },
  { label: 'Card: Card Module', folder: 'CardModule', to: 'components/card/module' },
  { label: 'Card: Card Quick Access', folder: 'CardQuickAccess', to: 'components/card/quick-access' },
  { label: 'Card: Card Metric', folder: 'CardMetric', to: 'components/card/metric' },
  { label: 'Input: Text field', folder: 'TextField', to: 'components/input/text-field' },
  { label: 'Input: Dropdown', folder: 'Dropdown', to: 'components/input/dropdown' },
  { label: 'Input: Buscador', folder: 'Buscador', to: 'components/input/buscador' },
  { label: 'Input: Combobox', folder: 'Combobox', to: 'components/input/combobox' },
  { label: 'Input: Calendar', folder: 'Calendar', to: 'components/input/calendar' },
  { label: 'Input: Textarea', folder: 'Textarea', to: 'components/input/textarea' },
  { label: 'Chatbot: Conversation list', folder: 'ChatConversationList', to: 'components/chatbot/conversation-list' },
  { label: 'Chatbot: Message', folder: 'ChatMessage', to: 'components/chatbot/message' },
  { label: 'Chatbot: Result card', folder: 'ChatResultCard', to: 'components/chatbot/result-card' },
  { label: 'Chatbot: Suggestion card', folder: 'ChatSuggestionCard', to: 'components/chatbot/suggestion-card' },
  { label: 'Chatbot: Input', folder: 'ChatInput', to: 'components/chatbot/input' },
  { label: 'Child grid section', folder: 'ChildGridSection', to: 'components/child-grid-section' },
  { label: 'Data grid', folder: 'DataGrid', to: 'components/data-grid' },
  { label: 'Dialog', folder: 'Dialog', to: 'components/dialog' },
  { label: 'File upload', folder: 'FileUpload', to: 'patterns/file-upload' },
  { label: 'Form', folder: 'Form', to: 'components/form' },
];
// Componentes del kit que todavía no tienen página en la web (sin `to`). Todos los folders de
// lib/components deben figurar en una de las dos listas. FloatingPanel es un helper interno de Input.
const PENDING_DOCS = [
  ['Horizontal scroller', 'HorizontalScroller'], ['Input: Floating panel (interno)', 'FloatingPanel'],
  ['Page header', 'PageHeader'],
  ['Pagination', 'Pagination'],
  ['Tour popup', 'TourPopup'],
].map(([label, folder]) => ({ label, folder, to: null }));
const documented = [...DOCUMENTED, ...PENDING_DOCS].sort((a, b) => a.label.localeCompare(b.label)).filter((d) => [...jsxFiles, ...cssFiles].some((f) => folderOf(f) === d.folder));
// Componentes cuyo código está terminado y validado. Los archivos existen en el kit, pero hasta que se den por
// hechos la columna Code figura como pendiente; para marcar uno como disponible, agregar su nombre acá.
const CODE_READY = [];
const has = (files, name, ext) => files.some((f) => f.endsWith(`/${name}/${name}${ext}`));

const ROWS = documented.map((d) => ({
  name: d.label,
  to: d.to,
  docs: !!d.to,
  css: has(cssFiles, d.folder, '.module.css'),
  code: CODE_READY.includes(d.folder) && has(jsxFiles, d.folder, '.jsx'),
}));

const Status = ({ ok }) => (ok ? <Badge type="success">Disponible</Badge> : <Badge type="warning">Pendiente</Badge>);

export default function ComponentsOverview() {
  return (
    <section className="tokSection docPage">
      <h1>Overview</h1>
      <p className="homeDesc">
        El catálogo de componentes reúne los elementos reutilizables del sistema y permite consultar su documentación y estado de implementación. Cada componente cuenta con información sobre sus especificaciones, uso y disponibilidad, facilitando su consulta y seguimiento entre diseño y desarrollo.
      </p>
      <div className="homeDivider" role="separator" />
      <div className="tokGroup">
        <h2>Status</h2>
        <div className="statusGrid">
        <DocGrid
          columns={[
            { key: 'name', label: 'Component', render: (r) => (r.to ? <a className="statusLink" href={`#/${r.to}`}>{r.name}</a> : r.name) },
            { key: 'docs', label: 'Documentación', width: 220, render: (r) => <Status ok={r.docs} /> },
            { key: 'css', label: 'CSS', width: 220, render: (r) => <Status ok={r.css} /> },
            { key: 'code', label: 'Code', width: 220, render: (r) => <Status ok={r.code} /> },
          ]}
          rows={ROWS}
        />
        </div>
      </div>
    </section>
  );
}
