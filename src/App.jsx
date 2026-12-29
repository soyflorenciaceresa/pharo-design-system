import { useEffect, useRef, useState } from 'react';
import Sidebar from '@kit/components/Sidebar/Sidebar.jsx';
import Overview from './sections/Overview.jsx';
import Foundations from './sections/Foundations.jsx';
import FoundationsOverview from './sections/foundations/FoundationsOverview.jsx';
import ComponentsOverview from './sections/components/ComponentsOverview.jsx';
import ButtonDoc from './sections/components/Button.jsx';
import BadgePage from './sections/components/BadgePage.jsx';
import AccordionPage from './sections/components/AccordionPage.jsx';
import TabsPage from './sections/components/TabsPage.jsx';
import FormPage from './sections/components/FormPage.jsx';
import CheckboxListPage from './sections/components/CheckboxListPage.jsx';
import DataGridPage from './sections/components/DataGridPage.jsx';
import ToggleButtonPage from './sections/components/ToggleButtonPage.jsx';
import ComponentDemos from './sections/components/ComponentDemos.jsx';

// Cada componente de la Etapa 2 tiene su página de demo (mismo archivo, filtrado por clave).
const demoPage = (only) => function DemoPage() { return <ComponentDemos only={only} />; };
import { ConversationListPage, MessagePage, ResultCardPage, SuggestionCardPage, InputPage } from './sections/components/chatbot/ChatPiecePage.jsx';
import TopBarPage from './sections/components/TopBarPage.jsx';
import SidebarPage from './sections/components/SidebarPage.jsx';
import ModuleIconPage from './sections/components/ModuleIconPage.jsx';
import ChildGridSectionPage from './sections/components/ChildGridSectionPage.jsx';
import FileUploadPage from './sections/patterns/FileUploadPage.jsx';
import CheckboxPage from './sections/components/CheckboxPage.jsx';
import BreadcrumbPage from './sections/components/BreadcrumbPage.jsx';
import InputOverview from './sections/components/input/InputOverview.jsx';
import TextFieldPage from './sections/components/input/TextFieldPage.jsx';
import DropdownPage from './sections/components/input/DropdownPage.jsx';
import BuscadorPage from './sections/components/input/BuscadorPage.jsx';
import ComboboxPage from './sections/components/input/ComboboxPage.jsx';
import CalendarPage from './sections/components/input/CalendarPage.jsx';
import TextareaPage from './sections/components/input/TextareaPage.jsx';
import DialogPage from './sections/components/DialogPage.jsx';
import CardOverview from './sections/components/card/CardOverview.jsx';
import CardModulePage from './sections/components/card/CardModulePage.jsx';
import CardQuickAccessPage from './sections/components/card/CardQuickAccessPage.jsx';
import CardMetricPage from './sections/components/card/CardMetricPage.jsx';
import AlertOverview from './sections/components/alert/AlertOverview.jsx';
import InlineAlert from './sections/components/alert/InlineAlert.jsx';
import PageAlert from './sections/components/alert/PageAlert.jsx';
import SectionAlert from './sections/components/alert/SectionAlert.jsx';
import PrimaryButton from './sections/components/button/PrimaryButton.jsx';
import SecondaryButton from './sections/components/button/SecondaryButton.jsx';
import TertiaryButton from './sections/components/button/TertiaryButton.jsx';
import Color from './sections/foundations/Color.jsx';
import Text from './sections/foundations/Text.jsx';
import Spacing from './sections/foundations/Spacing.jsx';
import IconPage from './sections/foundations/IconPage.jsx';
import Logo from './sections/foundations/Logo.jsx';
import Motion from './sections/foundations/Motion.jsx';
import Writing from './sections/foundations/Writing.jsx';
import Layout from './sections/foundations/Layout.jsx';
import Accessibility from './sections/foundations/Accessibility.jsx';
import TokensOverview from './sections/tokens/Overview.jsx';
import Tokens from './sections/Tokens.jsx';
import Components from './sections/Components.jsx';
import PatternsOverview from './sections/patterns/PatternsOverview.jsx';
import TemplatesOverview from './sections/templates/TemplatesOverview.jsx';
import Patterns from './sections/Patterns.jsx';
import ActivityListPage from './sections/patterns/ActivityListPage.jsx';
import EmptyStatePage from './sections/patterns/EmptyStatePage.jsx';
import ActivityItemPage from './sections/components/ActivityItemPage.jsx';
import Templates from './sections/Templates.jsx';
import HomeTemplatePage from './sections/templates/HomePage.jsx';
import ChatTemplatePage from './sections/templates/ChatPage.jsx';
import MaestrosTemplatePage from './sections/templates/MaestrosPage.jsx';
import Changelog from './sections/Changelog.jsx';
import ContextMenuPage from './sections/components/ContextMenuPage.jsx';
import DropdownMenuPage from './sections/components/DropdownMenuPage.jsx';
import StepperPage from './sections/components/StepperPage.jsx';
import PaginationPage from './sections/components/PaginationPage.jsx';
import SegmentedControlPage from './sections/components/selection/SegmentedControlPage.jsx';
import SwitchPage from './sections/components/selection/SwitchPage.jsx';
import RadioPage from './sections/components/selection/RadioPage.jsx';
import ButtonGroupPage from './sections/components/ButtonGroupPage.jsx';

const SECTIONS = [
  { id: 'overview', label: 'Overview', icon: 'bi-house-door', Component: Overview },
  {
    id: 'foundations',
    label: 'Foundations',
    Component: Foundations,
    children: [
      { id: 'foundations/overview', label: 'Overview', Component: FoundationsOverview },
      { id: 'foundations/color', label: 'Color', description: 'Paleta cromática del sistema y sus aplicaciones.', Component: Color },
      { id: 'foundations/text', label: 'Text', description: 'Estilos tipográficos para una lectura clara y consistente.', Component: Text },
      { id: 'foundations/spacing', label: 'Spacing', description: 'Escala de espaciado que organiza los elementos de la interfaz.', Component: Spacing },
      { id: 'foundations/icon', label: 'Icon', description: 'Criterios de uso de los iconos del sistema.', Component: IconPage },
      { id: 'foundations/logo', label: 'Logo', description: 'Pautas de uso del logotipo de Pharo.', Component: Logo },
      { id: 'foundations/motion', label: 'Motion', description: 'Principios de movimiento y transición de las interacciones.', Component: Motion },
      { id: 'foundations/writing', label: 'Writing', description: 'Principios de comunicación y pautas de redacción.', Component: Writing },
      { id: 'foundations/layout', label: 'Layout', description: 'Criterios de organización y distribución del contenido.', Component: Layout },
      { id: 'foundations/elevation', label: 'Elevation', description: 'Niveles de sombra para superficies elevadas y overlays.', Component: demoPage('elevation') },
      { id: 'foundations/accessibility', label: 'Accesibilidad', description: 'Criterios para crear interfaces inclusivas y utilizables.', Component: Accessibility },
    ],
  },
  {
    id: 'tokens',
    label: 'Tokens',
    children: [
      { id: 'tokens/overview', label: 'Overview', Component: TokensOverview },
      { id: 'tokens/tokens', label: 'Tokens', Component: Tokens },
    ],
  },
  {
    id: 'components',
    label: 'Components',
    Component: Components,
    // Agrupados por función (el Sidebar admite 3 niveles: sección > grupo > página), así que las páginas hijas de un
    // componente (Button: Primary, Alert: Inline…) van como ítems del mismo grupo con prefijo, no anidadas. El orden es el declarado.
    children: [
      { id: 'components/overview', label: 'Overview', Component: ComponentsOverview },
      {
        id: 'components/g-acciones',
        label: 'Acciones',
        children: [
          { id: 'components/button/overview', label: 'Button', Component: ButtonDoc },
          { id: 'components/button/primary', label: 'Button: Primary', Component: PrimaryButton },
          { id: 'components/button/secondary', label: 'Button: Secondary', Component: SecondaryButton },
          { id: 'components/button/tertiary', label: 'Button: Tertiary', Component: TertiaryButton },
          { id: 'components/button-group', label: 'Button group', Component: ButtonGroupPage },
          { id: 'components/toggle-button', label: 'Toggle button', Component: ToggleButtonPage },
        ],
      },
      {
        id: 'components/g-campos',
        label: 'Campos de formulario',
        children: [
          { id: 'components/input/overview', label: 'Overview', Component: InputOverview },
          { id: 'components/input/text-field', label: 'Text field', Component: TextFieldPage },
          { id: 'components/input-group', label: 'Input group', Component: demoPage('input-group') },
          { id: 'components/password-field', label: 'Password field', Component: demoPage('password') },
          { id: 'components/numeric-field', label: 'Numeric field', Component: demoPage('numeric') },
          { id: 'components/masked-field', label: 'Masked field', Component: demoPage('masked') },
          { id: 'components/input/textarea', label: 'Textarea', Component: TextareaPage },
          { id: 'components/input/dropdown', label: 'Dropdown', Component: DropdownPage },
          { id: 'components/input/combobox', label: 'Combobox', Component: ComboboxPage },
          { id: 'components/multi-select', label: 'Multi-select', Component: demoPage('multiselect') },
          { id: 'components/autocomplete', label: 'Autocomplete', Component: demoPage('autocomplete') },
          { id: 'components/lookup', label: 'Lookup', Component: demoPage('lookup') },
          { id: 'components/input/buscador', label: 'Buscador', Component: BuscadorPage },
          { id: 'components/input-states', label: 'Estados: success y read-only', Component: demoPage('input-states') },
          { id: 'components/input/calendar', label: 'Calendar', Component: CalendarPage },
          { id: 'components/time-picker', label: 'Time picker', Component: demoPage('time') },
          { id: 'components/date-time-picker', label: 'Date time picker', Component: demoPage('datetime') },
          { id: 'components/period-picker', label: 'Month & year picker', Component: demoPage('period') },
          { id: 'components/date-range-picker', label: 'Date range picker', Component: demoPage('range') },
        ],
      },
      {
        id: 'components/g-seleccion',
        label: 'Controles de selección',
        children: [
          { id: 'components/checkbox', label: 'Checkbox', Component: CheckboxPage },
          { id: 'components/checkbox-list', label: 'Checkbox list', Component: CheckboxListPage },
          { id: 'components/radio', label: 'Radio', Component: RadioPage },
          { id: 'components/switch', label: 'Switch', Component: SwitchPage },
          { id: 'components/segmented-control', label: 'Segmented control', Component: SegmentedControlPage },
        ],
      },
      {
        id: 'components/g-navegacion',
        label: 'Navegación',
        children: [
          { id: 'components/sidebar', label: 'Sidebar', Component: SidebarPage },
          { id: 'components/top-bar', label: 'Top bar', Component: TopBarPage },
          { id: 'components/breadcrumb', label: 'Breadcrumb', Component: BreadcrumbPage },
          { id: 'components/tabs', label: 'Tabs', Component: TabsPage },
          { id: 'components/pagination', label: 'Pagination', Component: PaginationPage },
          { id: 'components/stepper', label: 'Stepper', Component: StepperPage },
        ],
      },
      {
        id: 'components/g-overlays',
        label: 'Menús y overlays',
        children: [
          { id: 'components/dropdown-menu', label: 'Dropdown menu', Component: DropdownMenuPage },
          { id: 'components/context-menu', label: 'Context menu', Component: ContextMenuPage },
          { id: 'components/tooltip', label: 'Tooltip', Component: demoPage('tooltip') },
          { id: 'components/popover', label: 'Popover', Component: demoPage('popover') },
          { id: 'components/dialog', label: 'Dialog', Component: DialogPage },
          { id: 'components/confirm-dialog', label: 'Confirm dialog', Component: demoPage('confirm') },
          { id: 'components/drawer', label: 'Drawer', Component: demoPage('drawer') },
          { id: 'components/command-menu', label: 'Command menu', Component: demoPage('command') },
        ],
      },
      {
        id: 'components/g-indicadores',
        label: 'Indicadores y estado',
        children: [
          { id: 'components/badge', label: 'Badge', Component: BadgePage },
          { id: 'components/chip', label: 'Chip / Tag', Component: demoPage('chip') },
          { id: 'components/avatar', label: 'Avatar', Component: demoPage('avatar') },
          { id: 'components/progress', label: 'Progress', Component: demoPage('progress') },
          { id: 'components/spinner', label: 'Spinner', Component: demoPage('spinner') },
          { id: 'components/skeleton', label: 'Skeleton', Component: demoPage('skeleton') },
          { id: 'components/module-icon', label: 'Module icon', Component: ModuleIconPage },
        ],
      },
      {
        id: 'components/g-feedback',
        label: 'Feedback',
        children: [
          { id: 'components/alert/overview', label: 'Alert', Component: AlertOverview },
          { id: 'components/alert/inline', label: 'Alert: Inline', Component: InlineAlert },
          { id: 'components/alert/page', label: 'Alert: Page', Component: PageAlert },
          { id: 'components/alert/section', label: 'Alert: Section', Component: SectionAlert },
          { id: 'components/toast', label: 'Toast', Component: demoPage('toast') },
        ],
      },
      {
        id: 'components/g-datos',
        label: 'Datos y tarjetas',
        children: [
          { id: 'components/data-grid', label: 'Data grid', Component: DataGridPage },
          { id: 'components/data-grid-columns', label: 'Data grid: columnas, selección y editores', Component: demoPage('grid-columns') },
          { id: 'components/data-card', label: 'Data card y Trend indicator', Component: demoPage('data-card') },
          { id: 'components/charts', label: 'Charts', Component: demoPage('charts') },
          { id: 'components/data-grid-server', label: 'Data grid: servidor, totales y exportación', Component: demoPage('grid-server') },
          { id: 'components/data-grid-advanced', label: 'Data grid: expandible, filtros y columnas', Component: demoPage('grid-advanced') },
          { id: 'components/description-list', label: 'Description list', Component: demoPage('description-list') },
          { id: 'components/child-grid-section', label: 'Child grid section', Component: ChildGridSectionPage },
          { id: 'components/card/overview', label: 'Card', Component: CardOverview },
          { id: 'components/card/metric', label: 'Card Metric', Component: CardMetricPage },
          { id: 'components/card/module', label: 'Card Module', Component: CardModulePage },
          { id: 'components/card/quick-access', label: 'Card Quick Access', Component: CardQuickAccessPage },
          { id: 'components/activity-item', label: 'Activity item', Component: ActivityItemPage },
        ],
      },
      {
        id: 'components/g-filtros',
        label: 'Filtros y búsqueda',
        children: [
          { id: 'components/search', label: 'Search bar y Search results', Component: demoPage('search') },
          { id: 'components/filter-bar', label: 'Filter bar', Component: demoPage('filter-bar') },
          { id: 'components/filter-builder', label: 'Filter builder', Component: demoPage('filter-builder') },
          { id: 'components/saved-filters', label: 'Saved filters', Component: demoPage('saved-filters') },
        ],
      },
      {
        id: 'components/g-workflow',
        label: 'Workflow y procesos',
        children: [
          { id: 'components/process-status', label: 'Process status, Status tracker y Timeline', Component: demoPage('process-status') },
          { id: 'components/workflow-card', label: 'Workflow card', Component: demoPage('workflow-card') },
          { id: 'components/activity-log', label: 'Activity log', Component: demoPage('activity-log') },
          { id: 'components/task-assignment', label: 'Task assignment', Component: demoPage('task-assignment') },
          { id: 'components/approval-flow', label: 'Approval flow', Component: demoPage('approval-flow') },
        ],
      },
      {
        id: 'components/g-organizacion',
        label: 'Organización de contenido',
        children: [
          { id: 'components/section-header', label: 'Section header, Collapsible, Expandable y Card group', Component: demoPage('section-header') },
          { id: 'components/detail-panel', label: 'Detail panel y Split view', Component: demoPage('detail-panel') },
          { id: 'components/master-detail', label: 'Master detail', Component: demoPage('master-detail') },
        ],
      },
      {
        id: 'components/g-archivos',
        label: 'Archivos y documentos',
        children: [
          { id: 'components/files', label: 'Image upload, Attachment list, Document card y File preview', Component: demoPage('files') },
        ],
      },
      {
        id: 'components/g-estructura',
        label: 'Estructura de formulario',
        children: [
          { id: 'components/form', label: 'Form', Component: FormPage },
          { id: 'components/form-section', label: 'Form section y Form actions', Component: demoPage('form-section') },
          { id: 'components/form-field', label: 'Form field', Component: demoPage('form-field') },
          { id: 'components/dynamic-fields', label: 'Dynamic fields', Component: demoPage('dynamic-fields') },
          { id: 'components/repeater-fields', label: 'Repeater fields', Component: demoPage('repeater') },
          { id: 'components/accordion', label: 'Accordion', Component: AccordionPage },
        ],
      },
      {
        id: 'components/chatbot',
        label: 'Chatbot',
        children: [
          { id: 'components/chatbot/conversation-list', label: 'Conversation list', Component: ConversationListPage },
          { id: 'components/chatbot/message', label: 'Message', Component: MessagePage },
          { id: 'components/chatbot/result-card', label: 'Result card', Component: ResultCardPage },
          { id: 'components/chatbot/suggestion-card', label: 'Suggestion card', Component: SuggestionCardPage },
          { id: 'components/chatbot/input', label: 'Input', Component: InputPage },
        ],
      },
    ],
  },
  {
    id: 'patterns',
    label: 'Patterns',
    Component: Patterns,
    children: [
      { id: 'patterns/overview', label: 'Overview', Component: PatternsOverview },
      { id: 'patterns/activity-list', label: 'Activity list', description: 'Lista de acciones recientes, de la más nueva a la más vieja.', Component: ActivityListPage },
      { id: 'patterns/empty-state', label: 'Empty state', description: 'Mensaje que ocupa el lugar de un contenido sin datos todavía.', Component: EmptyStatePage },
      { id: 'patterns/file-upload', label: 'File upload', description: 'Zona para arrastrar o elegir archivos, con validación y lista.', Component: FileUploadPage },
    ],
  },
  { id: 'templates', label: 'Templates', Component: Templates, children: [
    { id: 'templates/overview', label: 'Overview', Component: TemplatesOverview },
    { id: 'templates/home', label: 'Home', description: 'Pantalla de inicio de Main y de cada módulo.', Component: HomeTemplatePage },
    { id: 'templates/chat', label: 'Chat', description: 'Pantalla del asistente de IA con conversaciones y panel de chat.', Component: ChatTemplatePage },
    { id: 'templates/maestros', label: 'Maestros', description: 'Listado y formularios de los maestros (M-01 a M-04).', Component: MaestrosTemplatePage },
  ] },
  // Bloqueada por ahora: no se puede abrir (sin `Component` el hash no la resuelve y el Sidebar muestra un candado).
  { id: 'developer-guide', label: 'Developer Guide', locked: true },
  { id: 'changelog', label: 'Changelog', icon: 'bi-receipt', Component: Changelog },
];


// Ícono por defecto de todos los ítems: el isotipo de Pharo (app-window).
const DEFAULT_ICON = 'app-window';

const flatten = (list) => list.flatMap((s) => [s, ...flatten(s.children || [])]);
const ALL = flatten(SECTIONS);

// Rutas viejas que apuntan a páginas que cambiaron de lugar.
const ALIASES = {
  'components/tabs-variants': 'components/tabs',
  // Enlace viejo: hoy es el Button tertiary de solo ícono.
  'components/icon-button': 'components/button/tertiary',
  tokens: 'tokens/overview',
  patterns: 'patterns/overview',
  templates: 'templates/overview',
  foundations: 'foundations/overview',
  'tokens/primitives': 'tokens/tokens',
  'tokens/alias': 'tokens/tokens',
  'tokens/maps': 'tokens/tokens',
  'tokens/responsive': 'tokens/tokens',
  'components/file-upload': 'patterns/file-upload',
  'components/toggle-icon': 'components/toggle-button',
  'components/button': 'components/button/overview',
  'components/button/solid': 'components/button/primary',
  'components/button/outline': 'components/button/secondary',
  'components/button/text': 'components/button/tertiary',
  'components/alert': 'components/alert/overview',
  'components/chatbot': 'components/chatbot/conversation-list',
  'components/card': 'components/card/overview',
  'components/input': 'components/input/text-field',
  'components/etapa-2': 'components/overview',
  'components/elevation': 'foundations/elevation',
  'components/feedback-indicators': 'components/progress',
  'components/selection-controls': 'components/radio',
  'components/tooltip-popover-menu': 'components/tooltip',
  'components/overlays': 'components/drawer',
  'components/menu': 'components/dropdown-menu',
  'components/module-user': 'components/sidebar',
  'components/user-profile-menu': 'components/sidebar',
  'components/button/extensions': 'components/button/primary',
};

function sectionFromHash() {
  const raw = window.location.hash.replace(/^#\/?/, '');
  const id = ALIASES[raw] ?? raw;
  return ALL.some((s) => s.Component && s.id === id) ? id : 'overview';
}

// Convierte la jerarquía de SECTIONS al formato de `groups` del Sidebar (hasta tres niveles).
const toItem = (c) =>
  c.children
    ? { label: c.label, icon: DEFAULT_ICON, items: c.children.map(toItem) }
    : { label: c.label, icon: DEFAULT_ICON, href: `/${c.id}` };
const toGroup = (s) =>
  s.locked
    ? { label: s.label, icon: DEFAULT_ICON, href: `/${s.id}`, locked: true }
    : s.children
    ? { label: s.label, icon: DEFAULT_ICON, items: s.children.map(toItem) }
    : { label: s.label, icon: DEFAULT_ICON, href: `/${s.id}` };

export default function App() {
  const [active, setActive] = useState(sectionFromHash);
  // Clicks del propio Sidebar no lo remontan (conserva grupos abiertos y pin); navegación externa sí, para resincronizar el ítem activo.
  const fromSidebar = useRef(false);
  const [syncKey, setSyncKey] = useState(0);

  useEffect(() => {
    const onHash = () => {
      setActive(sectionFromHash());
      if (!fromSidebar.current) setSyncKey((k) => k + 1);
      fromSidebar.current = false;
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const current = ALL.find((s) => s.id === active);
  const go = (id) => {
    if (ALL.find((s) => s.id === id)?.locked) return; // páginas bloqueadas: no se navega
    window.location.hash = `#/${id}`;
  };

  return (
    <div className="shell">
      <Sidebar
        brandLabel="Pharo Design System"
        brandIcon="app-window"
        brandAccent="indigo"
        showItemArrow={false}
        showGroupDividers={false}
        homeHref="/overview"
        groups={SECTIONS.map(toGroup)}
        key={syncKey}
        defaultActiveHref={`/${active}`}
        onNavigate={({ href }) => { fromSidebar.current = true; go(href.slice(1)); }}
      />
      <main className="main">
        <div className="content">
          <current.Component go={go} sections={SECTIONS} />
        </div>
      </main>
    </div>
  );
}
