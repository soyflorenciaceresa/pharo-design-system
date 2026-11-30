// Catálogo de íconos con dónde se usa cada uno. Se genera en el navegador leyendo el código real del kit
// (app/src): cada ícono se busca por nombre en los archivos y se atribuye a un módulo (carpeta de
// modules/ o config/sidebars/<módulo>.js) o a un componente/template. No hay nada escrito a mano salvo
// el agrupado por función de los compartidos (FUNCTION_GROUPS).
import { BOOTSTRAP_ICON_NAMES, ICONS } from '@kit/icons/icons.jsx';

const sources = import.meta.glob('@kit/**/*.{js,jsx}', { query: '?raw', import: 'default', eager: true });

const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
const pretty = (s) => s.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

// Archivo → a quién se le atribuye el uso. Los que no son pantalla ni componente (App, utils, íconos) se ignoran.
function scopeOf(path) {
  let m = path.match(/\/modules\/([^/]+)\//);
  if (m) return { kind: 'module', key: norm(m[1]), label: m[1] };
  m = path.match(/\/config\/sidebars\/([^/]+)\.js$/);
  if (m) return { kind: 'module', key: norm(m[1]), label: pretty(m[1]) };
  m = path.match(/\/components\/(?:[^/]+\/)?([^/]+)\/[^/]+\.jsx?$/);
  if (m) return { kind: 'component', key: m[1], label: m[1] };
  m = path.match(/\/templates\/([^/]+)\//);
  if (m) return { kind: 'component', key: m[1], label: m[1] };
  return null;
}

const files = Object.entries(sources)
  .filter(([p]) => !p.includes('/icons/'))
  .map(([p, src]) => ({ scope: scopeOf(p), src }))
  .filter((f) => f.scope);

function usageOf(name) {
  const re = new RegExp(`['"\`]${name}['"\`]`);
  const modules = new Map();
  const components = new Map();
  for (const f of files) {
    if (!re.test(f.src)) continue;
    const target = f.scope.kind === 'module' ? modules : components;
    if (!target.has(f.scope.key) || f.scope.kind === 'module' && /^[A-Z]/.test(f.scope.label)) target.set(f.scope.key, f.scope.label);
  }
  return { modules: [...modules.values()], components: [...components.values()] };
}

// Función de cada ícono compartido (para agrupar la pestaña "Compartidos").
export const FUNCTION_GROUPS = [
  ['Acciones', ['bi-eye', 'bi-trash', 'bi-share', 'bi-download', 'bi-upload', 'bi-send', 'bi-paperclip', 'bi-mic', 'bi-pin', 'bi-pin-angle', 'bi-box-arrow-right', 'bi-box-arrow-up-right', 'icon-edit', 'icon-pencil-square', 'icon-plus', 'icon-refresh', 'icon-export', 'icon-check2', 'icon-close']],
  ['Estados', ['icon-alert-info', 'icon-alert-success', 'icon-alert-error', 'icon-alert-warning', 'icon-spinner', 'icon-check2circle', 'bi-star', 'bi-star-fill']],
  ['Navegación', ['bi-chevron-down', 'bi-chevron-left', 'bi-chevron-right', 'bi-search', 'bi-house-door', 'bi-grid-1x2', 'bi-globe']],
  ['Objetos', ['bi-archive', 'bi-bar-chart', 'bi-box-seam', 'bi-building', 'bi-cart', 'bi-chat', 'bi-file-earmark-text', 'bi-inbox', 'bi-lock', 'bi-person-badge', 'bi-receipt', 'bi-calendar3', 'icon-box', 'icon-truckshift', 'icon-history', 'app-window']],
];
const functionOf = (name) => FUNCTION_GROUPS.find(([, list]) => list.includes(name))?.[0] ?? 'Otros';

const ALL_NAMES = [...BOOTSTRAP_ICON_NAMES, ...Object.keys(ICONS)];

export const CATALOG = ALL_NAMES.map((name) => {
  const u = usageOf(name);
  const shared = u.components.length > 0 || u.modules.length >= 2;
  const scope = shared ? 'shared' : u.modules.length === 1 ? 'module' : 'unused';
  return {
    name,
    origin: name.startsWith('bi-') ? 'Bootstrap' : 'Figma',
    scope,
    group: scope === 'shared' || scope === 'unused' ? functionOf(name) : null,
    module: scope === 'module' ? u.modules[0] : null,
    usedIn: [...u.components, ...u.modules],
  };
});
