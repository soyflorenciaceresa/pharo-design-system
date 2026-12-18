import Badge from '@kit/components/Badge/Badge.jsx';
import DocGrid from '../../lib/DocGrid.jsx';

// El estado sale de los archivos reales del kit: cada componente vive en components/<Nombre>/ con su
// <Nombre>.jsx (code) y su <Nombre>.module.css (css). Si falta uno, la celda lo marca como pendiente.
// La columna Code, además, solo figura disponible si el componente está en CODE_READY (ver abajo).
const jsxFiles = Object.keys(import.meta.glob(['@kit/components/*/*.jsx', '@kit/components/*/*/*.jsx']));
const cssFiles = Object.keys(import.meta.glob(['@kit/components/*/*.module.css', '@kit/components/*/*/*.module.css']));

const folderOf = (path) => path.split('/').slice(-2, -1)[0];
// Componentes del catálogo, agrupados igual que el menú lateral. `folder` es la carpeta del kit (components/<folder>/),
// `to` la página de la web (null = todavía sin página). Todos los folders de lib/components deben figurar acá;
// FloatingPanel es un helper interno de Input. Button y Alert son un solo componente con varias páginas de tipos.
const GROUPS = [
  ['Acciones', [
    ['Button', 'Button', 'components/button/overview'], ['Icon button', 'IconButton', 'components/icon-button'],
    ['Button group', 'ButtonGroup', 'components/button-group'], ['Toggle button', 'ToggleButton', 'components/toggle-button'],
  ]],
  ['Campos de formulario', [
    ['Text field (con Input group)', 'TextField', 'components/input/text-field'], ['Password field', 'PasswordField', 'components/password-field'],
    ['Numeric field (moneda, %, cantidad)', 'NumericField', 'components/numeric-field'], ['Masked field', 'MaskedField', 'components/masked-field'],
    ['Textarea', 'Textarea', 'components/input/textarea'], ['Dropdown', 'Dropdown', 'components/input/dropdown'],
    ['Combobox', 'Combobox', 'components/input/combobox'], ['Multi-select', 'MultiSelect', 'components/multi-select'],
    ['Autocomplete', 'Autocomplete', 'components/autocomplete'], ['Lookup', 'Lookup', 'components/lookup'], ['Buscador', 'Buscador', 'components/input/buscador'],
    ['Calendar', 'Calendar', 'components/input/calendar'], ['Time picker', 'TimePicker', 'components/time-picker'],
    ['Date time picker', 'DateTimePicker', 'components/date-time-picker'], ['Month & year picker', 'PeriodPicker', 'components/period-picker'],
    ['Date range picker', 'DateRangePicker', 'components/date-range-picker'], ['File upload', 'FileUpload', 'patterns/file-upload'],
    ['Floating panel (interno)', 'FloatingPanel', null],
  ]],
  ['Controles de selección', [
    ['Checkbox', 'Checkbox', 'components/checkbox'], ['Checkbox list', 'CheckboxList', 'components/checkbox-list'],
    ['Radio', 'Radio', 'components/radio'], ['Switch', 'Switch', 'components/switch'], ['Segmented control', 'SegmentedControl', 'components/segmented-control'],
  ]],
  ['Navegación', [
    ['Sidebar', 'Sidebar', 'components/sidebar'], ['Top bar', 'TopBar', 'components/top-bar'], ['Page header', 'PageHeader', null],
    ['Tabs', 'Tabs', 'components/tabs'], ['Pagination', 'Pagination', 'components/pagination'], ['Stepper', 'Stepper', 'components/stepper'],
    ['Module selector', 'ModuleSelector', 'components/module-selector'], ['User profile menu', 'UserProfileMenu', 'components/user-profile-menu'],
    ['Horizontal scroller', 'HorizontalScroller', null],
  ]],
  ['Menús y overlays', [
    ['Menu', 'Menu', 'components/menu'], ['Context menu', 'ContextMenu', 'components/context-menu'], ['Tooltip', 'Tooltip', 'components/tooltip'],
    ['Popover', 'Popover', 'components/popover'], ['Dialog', 'Dialog', 'components/dialog'], ['Confirm dialog', 'ConfirmDialog', 'components/confirm-dialog'],
    ['Drawer', 'Drawer', 'components/drawer'], ['Command menu', 'CommandMenu', 'components/command-menu'], ['Tour popup', 'TourPopup', null],
  ]],
  ['Indicadores y estado', [
    ['Badge', 'Badge', 'components/badge'], ['Chip / Tag', 'Chip', 'components/chip'], ['Avatar', 'Avatar', 'components/avatar'],
    ['Progress', 'Progress', 'components/progress'], ['Spinner', 'Spinner', 'components/spinner'], ['Skeleton', 'Skeleton', 'components/skeleton'],
    ['Module icon', 'ModuleIcon', 'components/module-icon'],
  ]],
  ['Feedback', [
    ['Alert', 'Alert', 'components/alert/overview'], ['Toast', 'Toast', 'components/toast'], ['Empty state', 'EmptyState', 'patterns/empty-state'],
  ]],
  ['Datos y tarjetas', [
    ['Data grid', 'DataGrid', 'components/data-grid'], ['Child grid section', 'ChildGridSection', 'components/child-grid-section'],
    ['Card Metric', 'CardMetric', 'components/card/metric'], ['Card Module', 'CardModule', 'components/card/module'],
    ['Card Quick Access', 'CardQuickAccess', 'components/card/quick-access'], ['Activity item', 'ActivityItem', 'components/activity-item'],
    ['Activity list', 'ActivityList', 'patterns/activity-list'], ['Description list', 'DescriptionList', 'components/description-list'], ['Data card', 'DataCard', 'components/data-card'], ['Trend indicator', 'TrendIndicator', 'components/data-card'], ['Charts (bar, line, area, pie, donut)', 'Charts', 'components/charts'],
  ]],
  ['Estructura de formulario', [
    ['Form (section)', 'Form', 'components/form'], ['Dynamic fields', 'DynamicFields', 'components/dynamic-fields'], ['Form field', 'FormField', 'components/form-field'], ['Form actions', 'FormActions', 'components/form-section'], ['Repeater fields', 'RepeaterFields', 'components/repeater-fields'], ['Form row', 'FormRow', null], ['Accordion', 'Accordion', 'components/accordion'],
  ]],
  ['Filtros y búsqueda', [
    ['Search bar', 'SearchBar', 'components/search'], ['Search results', 'SearchResults', 'components/search'], ['Filter bar (con filter chips)', 'FilterBar', 'components/filter-bar'],
    ['Filter builder (filtro avanzado)', 'FilterBuilder', 'components/filter-builder'], ['Saved filters', 'SavedFilters', 'components/saved-filters'],
  ]],
  ['Workflow y procesos', [
    ['Process status', 'ProcessStatus', 'components/process-status'], ['Process timeline', 'ProcessTimeline', 'components/process-status'], ['Status tracker', 'StatusTracker', 'components/process-status'],
    ['Workflow card', 'WorkflowCard', 'components/workflow-card'], ['Activity log (audit history)', 'ActivityLog', 'components/activity-log'], ['Task assignment', 'TaskAssignment', 'components/task-assignment'],
    ['Approval flow (con approval actions)', 'ApprovalFlow', 'components/approval-flow'],
  ]],
  ['Organización de contenido', [
    ['Section header', 'SectionHeader', 'components/section-header'], ['Collapsible panel', 'CollapsiblePanel', 'components/section-header'], ['Expandable detail', 'ExpandableDetail', 'components/section-header'],
    ['Card group', 'CardGroup', 'components/section-header'], ['Detail panel', 'DetailPanel', 'components/detail-panel'], ['Split view', 'SplitView', 'components/detail-panel'], ['Master detail', 'MasterDetail', 'components/master-detail'],
  ]],
  ['Archivos y documentos', [
    ['File upload (varios archivos)', 'FileUpload', 'patterns/file-upload'], ['Image upload', 'ImageUpload', 'components/files'], ['Attachment list', 'AttachmentList', 'components/files'],
    ['Document card', 'DocumentCard', 'components/files'], ['File preview', 'FilePreview', 'components/files'],
  ]],
  ['Chatbot', [
    ['Conversation list', 'ChatConversationList', 'components/chatbot/conversation-list'], ['Message', 'ChatMessage', 'components/chatbot/message'],
    ['Result card', 'ChatResultCard', 'components/chatbot/result-card'], ['Suggestion card', 'ChatSuggestionCard', 'components/chatbot/suggestion-card'],
    ['Input', 'ChatInput', 'components/chatbot/input'],
  ]],
];
// Componentes cuyo código está terminado y validado. Los archivos existen en el kit, pero hasta que se den por
// hechos la columna Code figura como pendiente; para marcar uno como disponible, agregar su nombre acá.
const CODE_READY = [];
// Componentes que no tienen CSS propio porque componen otro (IconButton = Button, ConfirmDialog = Dialog…): su columna CSS figura como disponible.
const COMPOSED = ['IconButton', 'PasswordField', 'NumericField', 'MaskedField', 'ConfirmDialog'];
const has = (files, name, ext) => files.some((f) => f.endsWith(`/${name}/${name}${ext}`));

const exists = (folder) => [...jsxFiles, ...cssFiles].some((f) => folderOf(f) === folder);
const TABLES = GROUPS.map(([group, list]) => ({
  group,
  rows: list.filter(([, folder]) => exists(folder)).map(([name, folder, to]) => ({
    name,
    to,
    docs: !!to,
    css: COMPOSED.includes(folder) || has(cssFiles, folder, '.module.css'),
    code: CODE_READY.includes(folder) && has(jsxFiles, folder, '.jsx'),
  })),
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
      {TABLES.map(({ group, rows }) => (
        <div className="tokGroup" key={group}>
          <h2>{group}</h2>
          <div className="statusGrid">
            <DocGrid
              columns={[
                { key: 'name', label: 'Component', render: (r) => (r.to ? <a className="statusLink" href={`#/${r.to}`}>{r.name}</a> : r.name) },
                { key: 'docs', label: 'Documentación', width: 220, render: (r) => <Status ok={r.docs} /> },
                { key: 'css', label: 'CSS', width: 220, render: (r) => <Status ok={r.css} /> },
                { key: 'code', label: 'Code', width: 220, render: (r) => <Status ok={r.code} /> },
              ]}
              rows={rows}
            />
          </div>
        </div>
      ))}
    </section>
  );
}
