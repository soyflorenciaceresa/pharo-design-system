import ChatMessage from '@kit/components/ChatMessage/ChatMessage.jsx';
import ChatResultCard from '@kit/components/ChatResultCard/ChatResultCard.jsx';
import ChatSuggestionCard from '@kit/components/ChatSuggestionCard/ChatSuggestionCard.jsx';
import ChatInput from '@kit/components/ChatInput/ChatInput.jsx';
import ChatConversationList from '@kit/components/ChatConversationList/ChatConversationList.jsx';

const noop = () => {};
const CONVERSATIONS = [
  { id: 'c1', title: 'Buscar cliente Martín Comparetto', group: 'Hoy' },
  { id: 'c2', title: 'Resumen de cuenta de Caputo', group: 'Ayer' },
];
const gh = (name) => `https://github.com/soyflorenciaceresa/pharo-design-system/blob/main/lib/components/${name}/${name}.jsx`;

// Una entrada por componente del chatbot: de acá salen su página y su card en el Overview.
export const PIECES = [
  {
    id: 'conversation-list', name: 'ChatConversationList', label: 'Conversation list',
    summary: 'Panel con el historial de conversaciones y el botón para empezar una nueva.',
    description: 'Panel "Conversaciones" del chat: botón "Nuevo chat", un buscador que filtra por título y la lista agrupada por `group` (Hoy, Ayer, Última semana) en el orden en que llega. La conversación activa va resaltada.',
    demo: <div style={{ width: 280 }}><ChatConversationList conversations={CONVERSATIONS} activeId="c1" onSelect={noop} onNewChat={noop} /></div>,
    behavior: [
      'El ícono de lupa del encabezado muestra un campo que filtra las conversaciones por título, sin distinguir mayúsculas.',
      'Filtrar solo oculta: no agrupa por fecha real, respeta el orden en que llegan los datos.',
      'Clic en una conversación llama a `onSelect(id)`; "Nuevo chat" llama a `onNewChat`.',
    ],
    props: [
      ['conversations', '{ id, title, group }[]', 'Lista plana; la pantalla manda los datos ya ordenados.'],
      ['activeId', 'string', 'Conversación resaltada (negrita y fondo de selección).'],
      ['onSelect', '(id) => void', 'Se llama al elegir una conversación.'],
      ['onNewChat', '() => void', 'Se llama al pulsar el botón principal.'],
      ['newChatLabel', 'string', 'Texto del botón ("Nuevo chat" por defecto).'],
    ],
    tokens: ['--color-surface-default', '--color-surface-selected', '--color-border-default'],
    related: [['Button', 'components/button/overview', 'el botón "Nuevo chat".'], ['Text field', 'components/input/text-field', 'el buscador de conversaciones.']],
    github: gh('ChatConversationList'),
  },
  {
    id: 'message', name: 'ChatMessage', label: 'Message',
    summary: 'Burbuja de un mensaje del usuario o del asistente, con hora y contenido estructurado opcional.',
    description: 'Un mensaje del chat. Con `role="user"` es una burbuja azul a la derecha con la hora debajo. Con `role="assistant"` es una burbuja blanca a la izquierda, sin ícono ni avatar, con "nombre · hora" debajo.',
    demo: (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, width: '100%' }}>
        <ChatMessage role="user" text="buscar cliente Martín Comparetto" time="12:36 p. m." />
        <ChatMessage role="assistant" text="Cliente encontrado en el sistema." time="12:36 p. m." />
      </div>
    ),
    behavior: [
      'Los `children` son un slot sin restricciones para contenido estructurado, como un ChatResultCard.',
      'La hora es opcional: sin `time` no se dibuja la línea inferior.',
    ],
    props: [
      ['role', '"user" | "assistant"', 'Quién habla. "assistant" por defecto.'],
      ['text', 'string', 'Texto del mensaje.'],
      ['time', 'string', 'Hora, ya formateada.'],
      ['assistantName', 'string', 'Nombre bajo la burbuja del asistente ("Pharo IA" por defecto).'],
      ['children', 'node', 'Contenido estructurado debajo del texto.'],
    ],
    tokens: ['--color-primary-default', '--color-surface-default', '--color-border-default'],
    related: [['Chat result card', 'components/chatbot/result-card', 'contenido típico del slot.']],
    github: gh('ChatMessage'),
  },
  {
    id: 'result-card', name: 'ChatResultCard', label: 'Result card',
    summary: 'Card de resultado estructurado que se incrusta dentro de un mensaje del asistente.',
    description: 'Card de resultado para incrustar en un mensaje del asistente. `rows` es una lista libre de { label, value } (no una tabla) y `actions` son botones en el pie. No depende de ningún dominio: cualquier módulo arma su propia respuesta.',
    demo: (
      <div style={{ width: 360 }}>
        <ChatResultCard
          title="Cliente Martín Comparetto"
          rows={[{ label: 'Nombre', value: 'Martín Comparetto' }, { label: 'CUIT', value: '20-12345678-9' }]}
          actions={[{ label: 'Descargar PDF', icon: 'bi-download', onClick: noop }]}
        />
      </div>
    ),
    behavior: [
      'Sin `rows` ni `actions` solo se ve el título; cada parte aparece únicamente si tiene datos.',
      'Las acciones son botones reales: cada una llama a su propio `onClick`.',
    ],
    props: [
      ['title', 'string', 'Título de la card.'],
      ['rows', '{ label, value }[]', 'Datos en formato lista de definición.'],
      ['actions', '{ label, icon, onClick }[]', 'Botones del pie.'],
    ],
    tokens: ['--color-surface-default', '--color-border-default', '--color-text-secondary'],
    related: [['Chat message', 'components/chatbot/message', 'donde se incrusta.']],
    github: gh('ChatResultCard'),
  },
  {
    id: 'suggestion-card', name: 'ChatSuggestionCard', label: 'Suggestion card',
    summary: 'Tarjeta de sugerencia del estado vacío del chat.',
    description: 'Tarjeta grande del estado vacío del chat, con ícono sobre un fondo de acento, título y descripción. Al hacer clic envía esa consulta. Usa la misma paleta de acentos que CardModule, a mayor escala.',
    demo: <div style={{ width: 320 }}><ChatSuggestionCard icon="bi-bar-chart" accent="violet" title="Obtener resumen de cuenta" description="Consultá el estado financiero de un cliente" onClick={noop} /></div>,
    behavior: ['Es un `<button>`: todo el área es clickeable y llama a `onClick`.'],
    props: [
      ['icon', 'string', 'Ícono del badge ("app-window" por defecto).'],
      ['accent', 'string', 'blue, violet, green, amber, red, cyan, pink, indigo o neutral.'],
      ['title', 'string', 'Título.'],
      ['description', 'string', 'Descripción.'],
      ['onClick', '() => void', 'Se llama al elegir la sugerencia.'],
    ],
    tokens: ['--color-accent-violet', '--color-accent-violet-subtle', '--spacing-lg'],
    related: [['Card module', 'components/card/module', 'mismo patrón a menor escala.']],
    github: gh('ChatSuggestionCard'),
  },
  {
    id: 'input', name: 'ChatInput', label: 'Input',
    summary: 'Campo de texto del chat con adjuntos, micrófono y botón de enviar.',
    description: 'Campo de texto que crece hasta 160 px, con adjuntar archivos, micrófono y botón de enviar. Enter envía y Shift+Enter inserta una línea. Los adjuntos se muestran como chips que se pueden quitar.',
    demo: <div style={{ width: '100%', maxWidth: 640 }}><ChatInput onSend={noop} /></div>,
    behavior: [
      'Enter envía; Shift+Enter inserta una línea nueva.',
      'El botón de enviar queda deshabilitado sin texto ni adjuntos.',
      'El micrófono es solo un interruptor visual: no transcribe nada todavía.',
      'Los adjuntos son objetos File reales; el chat los anexa al mensaje como "[Adjunto: nombre.ext]".',
    ],
    props: [
      ['onSend', '(text, attachments) => void', 'Se llama al enviar.'],
      ['disabled', 'boolean', 'Deshabilita todo mientras el asistente responde.'],
      ['placeholder', 'string', 'Texto de ayuda.'],
    ],
    tokens: ['--color-surface-default', '--color-border-default', '--color-primary-default', '--color-danger-subtle'],
    related: [['Buscador', 'components/input/buscador', 'lleva la consulta al chat.']],
    github: gh('ChatInput'),
  },
];
