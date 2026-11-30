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
    children: [
      { id: 'components/overview', label: 'Overview', Component: ComponentsOverview },
      {
        id: 'components/button',
        label: 'Button',
        children: [
          { id: 'components/button/overview', label: 'Overview', Component: ButtonDoc },
          { id: 'components/button/primary', label: 'Primary', Component: PrimaryButton },
          { id: 'components/button/secondary', label: 'Secondary', Component: SecondaryButton },
          { id: 'components/button/tertiary', label: 'Tertiary', Component: TertiaryButton },
        ],
      },
      { id: 'components/badge', label: 'Badge', Component: BadgePage },
      { id: 'components/activity-item', label: 'Activity item', Component: ActivityItemPage },
      { id: 'components/accordion', label: 'Accordion', Component: AccordionPage },
      { id: 'components/tabs', label: 'Tabs', Component: TabsPage },
      { id: 'components/form', label: 'Form', Component: FormPage },
      { id: 'components/checkbox-list', label: 'Checkbox list', Component: CheckboxListPage },
      { id: 'components/data-grid', label: 'Data grid', Component: DataGridPage },
      { id: 'components/toggle-button', label: 'Toggle button', Component: ToggleButtonPage },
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
      { id: 'components/top-bar', label: 'Top bar', Component: TopBarPage },
      { id: 'components/sidebar', label: 'Sidebar', Component: SidebarPage },
      { id: 'components/module-icon', label: 'Module icon', Component: ModuleIconPage },
      { id: 'components/child-grid-section', label: 'Child grid section', Component: ChildGridSectionPage },
      { id: 'components/checkbox', label: 'Checkbox', Component: CheckboxPage },
      { id: 'components/breadcrumb', label: 'Breadcrumb', Component: BreadcrumbPage },
      {
        id: 'components/alert',
        label: 'Alert',
        children: [
          { id: 'components/alert/overview', label: 'Overview', Component: AlertOverview },
          { id: 'components/alert/inline', label: 'Inline', Component: InlineAlert },
          { id: 'components/alert/page', label: 'Page', Component: PageAlert },
          { id: 'components/alert/section', label: 'Section', Component: SectionAlert },
        ],
      },
      {
        id: 'components/card',
        label: 'Card',
        children: [
          { id: 'components/card/overview', label: 'Overview', Component: CardOverview },
          { id: 'components/card/module', label: 'Card Module', Component: CardModulePage },
          { id: 'components/card/quick-access', label: 'Card Quick Access', Component: CardQuickAccessPage },
          { id: 'components/card/metric', label: 'Card Metric', Component: CardMetricPage },
        ],
      },
      {
        id: 'components/input',
        label: 'Input',
        children: [
          { id: 'components/input/overview', label: 'Overview', Component: InputOverview },
          { id: 'components/input/text-field', label: 'Text field', Component: TextFieldPage },
          { id: 'components/input/dropdown', label: 'Dropdown', Component: DropdownPage },
          { id: 'components/input/buscador', label: 'Buscador', Component: BuscadorPage },
          { id: 'components/input/combobox', label: 'Combobox', Component: ComboboxPage },
          { id: 'components/input/calendar', label: 'Calendar', Component: CalendarPage },
          { id: 'components/input/textarea', label: 'Textarea', Component: TextareaPage },
        ],
      },
      { id: 'components/dialog', label: 'Dialog', Component: DialogPage },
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

// Los componentes van en orden alfabético (Overview siempre primero); también sus páginas hijas.
const sortKids = (list) => {
  const head = list.filter((c) => c.label === 'Overview');
  const rest = list.filter((c) => c.label !== 'Overview').sort((a, b) => a.label.localeCompare(b.label));
  return [...head, ...rest].map((c) => (c.children ? { ...c, children: sortKids(c.children) } : c));
};
const componentsSection = SECTIONS.find((s) => s.id === 'components');
componentsSection.children = sortKids(componentsSection.children);

// Ícono por defecto de todos los ítems: el isotipo de Pharo (app-window).
const DEFAULT_ICON = 'app-window';

const flatten = (list) => list.flatMap((s) => [s, ...flatten(s.children || [])]);
const ALL = flatten(SECTIONS);

// Rutas viejas que apuntan a páginas que cambiaron de lugar.
const ALIASES = {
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
  'components/input': 'components/input/overview',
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
