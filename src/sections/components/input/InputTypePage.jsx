import { useState } from 'react';
import TextField from '@kit/components/Input/TextField/TextField.jsx';
import Dropdown from '@kit/components/Input/Dropdown/Dropdown.jsx';
import Buscador from '@kit/components/Input/Buscador/Buscador.jsx';
import Combobox from '@kit/components/Input/Combobox/Combobox.jsx';
import Calendar from '@kit/components/Input/Calendar/Calendar.jsx';
import Textarea from '@kit/components/Input/Textarea/Textarea.jsx';
import Tabs from '@kit/components/Tabs/Tabs.jsx';
import DocGrid from '../../../lib/DocGrid.jsx';
import ResourcesGrid from '../button/ResourcesGrid.jsx';
import TokenValue from '../button/TokenValue.jsx';
import Pending from '../../../lib/Pending.jsx';

const TABS = [
  { id: 'spec', label: 'Spec' },
  { id: 'develop', label: 'Develop' },
  { id: 'accessibility', label: 'Accessibility' },
];
const SPEC_SECTIONS = ['Descripción', 'Variantes', 'Anatomía', 'Estados', 'Size', 'Medidas', 'Buenas prácticas', 'Tokens'];
// Secciones que todavía no están documentadas: muestran un aviso en lugar de quedar con el título solo.
const PENDING = ['Anatomía', 'Size', 'Medidas', 'Buenas prácticas'];

const GITHUB = 'https://github.com/soyflorenciaceresa/pharo-design-system/blob/main/lib/components/Input';
const OPTIONS = [
  { value: 'norte', label: 'Concesionario Norte' },
  { value: 'sur', label: 'Concesionario Sur' },
  { value: 'este', label: 'Concesionario Este' },
  { value: 'oeste', label: 'Concesionario Oeste' },
];

// Demos con estado propio: se pueden usar de verdad en la documentación.
function useValue(initial) {
  const [v, setV] = useState(initial);
  return [v, (e) => setV(e?.target ? e.target.value : e)];
}
const TextFieldDemo = (p) => { const [v, set] = useValue(p.initial ?? ''); return <TextField label="Nombre" placeholder="Escribí un nombre" {...p} value={v} onChange={set} />; };
const DropdownDemo = (p) => { const [v, set] = useValue(p.initial ?? ''); return <Dropdown label="Concesionario" options={OPTIONS} {...p} value={v} onChange={set} />; };
const DropdownOtherDemo = () => {
  const [v, set] = useValue('');
  const [o, setO] = useState('');
  return <Dropdown allowOther label="Concesionario" options={OPTIONS} value={v} onChange={set} otherValue={o} onOtherChange={setO} />;
};
const CompactDemo = () => {
  const [v, set] = useValue('ES');
  return <Dropdown variant="compact" icon="bi-globe" aria-label="Idioma" options={[{ value: 'ES', label: 'Español' }, { value: 'EN', label: 'English' }]} value={v} triggerLabel={v} onChange={set} />;
};
const ComboboxDemo = (p) => { const [v, set] = useValue(p.initial ?? ''); return <Combobox label="Concesionario" options={OPTIONS} {...p} value={v} onChange={set} />; };
const CalendarDemo = (p) => { const [v, set] = useValue(p.initial ?? ''); return <Calendar label="Fecha de arribo" {...p} value={v} onChange={set} />; };
const TextareaDemo = (p) => { const [v, set] = useValue(p.initial ?? ''); return <Textarea label="Observaciones" placeholder="Escribí una observación" {...p} value={v} onChange={set} />; };

const BASE_TOKENS = [
  ['--color-surface-default', 'Fondo del campo', 'color'],
  ['--color-border-default', 'Borde', 'color'],
  ['--color-text-default', 'Texto y etiqueta', 'color'],
  ['--text-input-placeholder', 'Placeholder', 'color'],
  ['--color-border-focus', 'Borde con foco', 'color'],
  ['--color-danger-default', 'Borde y texto de ayuda en error', 'color'],
  ['--surface-input-disabled', 'Fondo deshabilitado', 'color'],
  ['--border-input-disabled', 'Borde deshabilitado', 'color'],
  ['--color-text-disabled', 'Texto deshabilitado', 'color'],
  ['--radius-sm', 'Radio del campo', 'size'],
  ['--spacing-sm', 'Padding vertical', 'size'],
  ['--spacing-md-dense', 'Padding horizontal', 'size'],
  ['--spacing-xs', 'Gap entre etiqueta y campo', 'size'],
  ['--font-family-base', 'Familia tipográfica', 'family'],
];
const PANEL_TOKENS = [
  ['--color-text-secondary', 'Ícono y opciones sin seleccionar', 'color'],
  ['--color-surface-hover', 'Opción activa', 'color'],
  ['--color-surface-selected', 'Opción elegida', 'color'],
  ['--radius-md', 'Radio del panel', 'size'],
];

const CONFIG = {
  textfield: {
    description: 'Campo de una línea para escribir texto, con etiqueta, texto de ayuda y estados de error y deshabilitado.',
    variants: [
      { name: 'Con etiqueta', node: <TextFieldDemo /> },
      { name: 'Con valor', node: <TextFieldDemo initial="Del Sur Logística S.A." /> },
      { name: 'Sin etiqueta', node: <TextFieldDemo label={undefined} aria-label="Nombre" /> },
    ],
    states: [
      ['Default', '', <TextFieldDemo key="d" />],
      ['Focus', 'sim-focus-input', <TextFieldDemo key="f" />],
      ['Disabled', '', <TextFieldDemo key="x" disabled />],
      ['Error', '', <TextFieldDemo key="e" error helperText="Campo requerido" />],
    ],
    tokens: BASE_TOKENS,
    github: 'TextField/TextField.jsx',
  },
  dropdown: {
    description: 'Único selector desplegable del sistema: se elige una opción de una lista. Reemplaza al Select, al selector con opción "Otro" y al selector de idioma.',
    variants: [
      { name: 'Campo (field)', node: <DropdownDemo /> },
      { name: 'Con opción "Otro"', node: <DropdownOtherDemo /> },
      { name: 'Compacto (compact)', node: <CompactDemo /> },
    ],
    states: [
      ['Default', '', <DropdownDemo key="d" />],
      ['Focus', 'sim-focus-input', <DropdownDemo key="f" />],
      ['Disabled', '', <DropdownDemo key="x" disabled />],
      ['Error', '', <DropdownDemo key="e" error helperText="Campo requerido" />],
    ],
    tokens: [...BASE_TOKENS, ...PANEL_TOKENS, ['--radius-nav-md', 'Radio de la variante compacta', 'size']],
    github: 'Dropdown/Dropdown.jsx',
  },
  buscador: {
    description: 'Campo de búsqueda con lupa. Al confirmar con Enter avisa la consulta; en la barra superior lleva al asistente de IA.',
    variants: [{ name: 'Default', node: <Buscador /> }],
    states: [
      ['Default', '', <Buscador key="d" />],
      ['Focus', 'sim-focus-buscador', <Buscador key="f" />],
    ],
    tokens: [
      ['--color-surface-default', 'Fondo', 'color'],
      ['--color-border-default', 'Borde', 'color'],
      ['--color-border-focus', 'Borde con foco', 'color'],
      ['--color-text-default', 'Texto', 'color'],
      ['--text-input-placeholder', 'Placeholder', 'color'],
      ['--color-text-secondary', 'Lupa', 'color'],
      ['--radius-md', 'Radio', 'size'],
      ['--spacing-sm', 'Padding vertical y gap', 'size'],
      ['--spacing-md-dense', 'Padding horizontal', 'size'],
      ['--font-family-base', 'Familia tipográfica', 'family'],
    ],
    github: 'Buscador/Buscador.jsx',
  },
  combobox: {
    description: 'Selector con búsqueda: se escribe para filtrar las opciones de una lista larga y se elige una.',
    variants: [
      { name: 'Sin selección', node: <ComboboxDemo /> },
      { name: 'Con selección', node: <ComboboxDemo initial="sur" /> },
    ],
    states: [
      ['Default', '', <ComboboxDemo key="d" />],
      ['Focus', 'sim-focus-input', <ComboboxDemo key="f" />],
      ['Disabled', '', <ComboboxDemo key="x" disabled />],
      ['Error', '', <ComboboxDemo key="e" error helperText="Campo requerido" />],
    ],
    tokens: [...BASE_TOKENS, ...PANEL_TOKENS],
    github: 'Combobox/Combobox.jsx',
  },
  calendar: {
    description: 'Selector de fecha: se escribe dd/mm/aaaa o se elige en un calendario mensual.',
    variants: [
      { name: 'Sin fecha', node: <CalendarDemo /> },
      { name: 'Con fecha', node: <CalendarDemo initial="2026-11-04" /> },
      { name: 'Con rango (min / max)', node: <CalendarDemo min="2026-11-01" max="2026-11-30" /> },
    ],
    states: [
      ['Default', '', <CalendarDemo key="d" />],
      ['Focus', 'sim-focus-input', <CalendarDemo key="f" />],
      ['Disabled', '', <CalendarDemo key="x" disabled />],
      ['Error', '', <CalendarDemo key="e" error helperText="Fecha inválida" />],
    ],
    tokens: [
      ...BASE_TOKENS,
      ...PANEL_TOKENS,
      ['--color-primary-default', 'Día elegido y marca de hoy', 'color'],
      ['--color-text-inverse', 'Texto del día elegido', 'color'],
      ['--radius-full', 'Radio de cada día', 'size'],
      ['--spacing-md', 'Padding del calendario', 'size'],
    ],
    github: 'Calendar/Calendar.jsx',
  },
  textarea: {
    description: 'Campo de varias líneas para texto largo, como observaciones. Se puede agrandar en vertical y admite un contador de caracteres.',
    variants: [
      { name: 'Default', node: <TextareaDemo /> },
      { name: 'Con contador', node: <TextareaDemo maxLength={200} initial="Texto de ejemplo" /> },
    ],
    states: [
      ['Default', '', <TextareaDemo key="d" />],
      ['Focus', 'sim-focus-input', <TextareaDemo key="f" />],
      ['Disabled', '', <TextareaDemo key="x" disabled />],
      ['Error', '', <TextareaDemo key="e" error helperText="Campo requerido" />],
    ],
    tokens: [...BASE_TOKENS, ['--color-text-secondary', 'Contador de caracteres', 'color']],
    github: 'Textarea/Textarea.jsx',
  },
};

function NumberedBox({ items, itemWidth = 280 }) {
  return (
    <>
      <div className="demo demoHero demoHeroTall cardTypes">
        {items.map((it, i) => (
          <div key={it.name} className="heroItem" style={{ width: itemWidth }}>
            {it.node}
            <span className="numMark">{i + 1}</span>
          </div>
        ))}
      </div>
      <ul className="typeList">
        {items.map((it, i) => (
          <li key={it.name}><span className="numMark numMarkSm">{i + 1}</span>{it.name}</li>
        ))}
      </ul>
    </>
  );
}

function TokensGrid({ rows }) {
  return (
    <DocGrid
      columns={[
        { key: 'token', label: 'Token', width: 300, render: (r) => <code className="tokName">{r.token}</code> },
        { key: 'value', label: 'Valor', width: 200, render: (r) => <TokenValue token={r.token} kind={r.kind} /> },
        { key: 'use', label: 'Uso' },
      ]}
      rows={rows.map(([token, use, kind]) => ({ token, use, kind }))}
    />
  );
}

export default function InputTypePage({ title, kind }) {
  const [tab, setTab] = useState('spec');
  const cfg = CONFIG[kind];
  return (
    <section className="tokSection docPage">
      <h1>{title}</h1>
      <p className="homeDesc">{cfg.description}</p>
      <Tabs items={TABS} value={tab} onChange={setTab} />
      <div style={{ marginTop: 'var(--spacing-lg)' }} data-panel={tab}>
        {tab === 'spec' && SPEC_SECTIONS.map((t) => (
          <div key={t} className="tokGroup">
            {t !== 'Descripción' && <h2>{t}</h2>}
            {PENDING.includes(t) && <Pending />}
            {t === 'Descripción' && (
              <>
                <div className="demo demoHero demoHeroTall"><div style={{ width: 320 }}>{cfg.variants[0].node}</div></div>
              </>
            )}
            {t === 'Variantes' && <NumberedBox items={cfg.variants} />}
            {t === 'Estados' && <NumberedBox items={cfg.states.map(([name, cls, node]) => ({ name, node: <div className={cls}>{node}</div> }))} itemWidth={220} />}
            {t === 'Tokens' && <TokensGrid rows={cfg.tokens} />}
          </div>
        ))}
        {tab === 'develop' && (
          <div className="tokGroup">
            <h2>Resources</h2>
            <ResourcesGrid rows={[{ type: 'Implementación', label: 'Ver en GitHub', href: `${GITHUB}/${cfg.github}`, status: 'Disponible' }]} />
          </div>
        )}
      </div>
    </section>
  );
}
