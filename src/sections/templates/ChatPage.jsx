import { useState } from 'react';
import Tabs from '@kit/components/Tabs/Tabs.jsx';
import AsistenteIA from '@examples/modules/AsistenteIA/AsistenteIA.jsx';
import ScreenFrame, { pieces } from '../../lib/ScreenFrame.jsx';
import DocGrid from '../../lib/DocGrid.jsx';
import Pending from '../../lib/Pending.jsx';
import ResourcesGrid from '../components/button/ResourcesGrid.jsx';

const TABS = [
  { id: 'spec', label: 'Spec' },
  { id: 'develop', label: 'Develop' },
];

// Pantalla real del asistente (ruta /asistente-ia), a pantalla completa dentro del área de contenido.
const SCREEN = {
  Screen: AsistenteIA,
  pieces: (frame) => {
    const base = pieces(frame);
    const root = base.content.firstElementChild;
    return { ...base, list: root.children[0], panel: root.children[1] };
  },
  zones: [
    ['Sidebar', (p) => p.sidebar],
    ['Top bar', (p) => p.topbar],
    ['Conversaciones', (p) => p.list],
    ['Panel de chat', (p) => p.panel],
  ],
};

const ZONES = [
  ['Sidebar', 'Navegación del módulo desde el que se llegó; el asistente usa el de Main porque no pertenece a ningún módulo.'],
  ['Top bar', 'Buscador y selector de idioma, como en cualquier pantalla.'],
  ['Conversaciones', 'Lista de conversaciones agrupadas (Hoy, Ayer…) con buscador y botón "Nuevo chat".'],
  ['Panel de chat', 'Encabezado con el nombre del asistente y la etiqueta Beta, el área de mensajes o el estado vacío con sugerencias, y el campo de entrada con el aviso al pie.'],
];

const RELATED = [
  ['Conversation list', 'components/chatbot/conversation-list', 'panel izquierdo.'],
  ['Message', 'components/chatbot/message', 'cada mensaje de la conversación.'],
  ['Result card', 'components/chatbot/result-card', 'resultados estructurados dentro de un mensaje del asistente.'],
  ['Suggestion card', 'components/chatbot/suggestion-card', 'sugerencias del estado vacío.'],
  ['Input', 'components/chatbot/input', 'campo de entrada.'],
  ['Top bar', 'components/top-bar', 'buscador que lleva a esta pantalla.'],
];

const PROPS = [
  ['sidebar', 'object', 'Configuración del sidebar (obligatoria).'],
  ['onNavigate, onCompanyChange, onLogout, onToggle', 'function', 'Callbacks del Sidebar.'],
  ['onSearch', '(query) => void', 'Buscador de la barra superior; normalmente el mismo handler que `onSendMessage`.'],
  ['assistantName, assistantTag', 'string', '"Pharo IA" y "Beta" por defecto; con `assistantTag` vacío no se muestra la etiqueta.'],
  ['conversations, activeConversationId', 'array, string', 'Lista plana { id, title, group } y la activa.'],
  ['onSelectConversation, onNewChat', 'function', 'Elegir una conversación y empezar una nueva.'],
  ['messages', '{ id, role, text, time, content }[]', 'Mensajes de la conversación activa; vacío muestra el estado vacío.'],
  ['onSendMessage, isResponding', '(text, attachments) => void, boolean', 'Envío y estado "Escribiendo…" (deshabilita el campo).'],
  ['suggestions', '{ icon, accent, title, description, onClick }[]', 'Tarjetas del estado vacío.'],
  ['emptyTitle, emptySubtitle, disclaimer', 'string', 'Textos con valores por defecto en español.'],
];

const GH = 'https://github.com/soyflorenciaceresa/pharo-design-system/blob/main';

export default function ChatPage() {
  const [tab, setTab] = useState('spec');
  return (
    <section className="tokSection docPage">
      <h1>Chat</h1>
      <Tabs items={TABS} value={tab} onChange={setTab} />
      <div style={{ marginTop: 'var(--spacing-lg)' }} data-panel={tab}>
        {tab === 'spec' && (
          <>
            <div className="tokGroup">
              <h2>Descripción</h2>
              <p className="typeDesc a11yText">Pantalla del asistente de IA (Pharo IA): lista de conversaciones a la izquierda y panel de chat a la derecha. Es el template LayoutChat, que compone LayoutBase en modo borde a borde con los componentes del chatbot. No tiene datos ni respuestas propias: la pantalla que lo usa maneja las conversaciones y decide qué responder.</p>
              <p className="typeDesc a11yText">Sin frame de Figma: armado a partir de una captura de referencia. Pendiente de validar con diseño.</p>
              <ScreenFrame screen={SCREEN} />
              <ul className="typeList">
                {ZONES.map(([n, d], i) => (
                  <li key={n}><span className="numMark numMarkSm">{i + 1}</span><strong>{n}</strong> — {d}</li>
                ))}
              </ul>
            </div>
            <div className="tokGroup">
              <h2>Cuándo usarlo</h2>
              <ul className="typeList">
                <li>Para cualquier pantalla de conversación con el asistente. Hoy solo existe una, a la que se llega desde el buscador de cualquier pantalla.</li>
                <li>Sin mensajes muestra el estado vacío con las sugerencias; con mensajes, la conversación, que se desplaza sola al final.</li>
              </ul>
            </div>
            <div className="tokGroup">
              <h2>Buenas prácticas</h2>
              <Pending />
            </div>
            <div className="tokGroup">
              <h2>Componentes relacionados</h2>
              <ul className="typeList">
                {RELATED.map(([name, to, use]) => (
                  <li key={name}><a className="statusLink" href={`#/${to}`}>{name}</a> — {use}</li>
                ))}
              </ul>
            </div>
          </>
        )}
        {tab === 'develop' && (
          <>
            <div className="tokGroup">
              <h2>Props</h2>
              <DocGrid
                columns={[
                  { key: 'a', label: 'Prop', width: 300, render: (r) => <code className="tokName">{r.a}</code> },
                  { key: 'b', label: 'Tipo', width: 260 },
                  { key: 'c', label: 'Descripción' },
                ]}
                rows={PROPS.map(([a, b, c]) => ({ a, b, c }))}
              />
            </div>
            <div className="tokGroup">
              <h2>Resources</h2>
              <ResourcesGrid rows={[
                { type: 'Figma', label: 'Sin frame de Figma', status: 'Pendiente' },
                { type: 'Implementación', label: 'LayoutChat', href: `${GH}/lib/templates/LayoutChat/LayoutChat.jsx`, status: 'Disponible' },
                { type: 'Implementación', label: 'Pantalla AsistenteIA', href: `${GH}/examples/modules/AsistenteIA/AsistenteIA.jsx`, status: 'Disponible' },
              ]} />
            </div>
          </>
        )}
      </div>
    </section>
  );
}
