import { useMemo, useState } from 'react';
import { Icon as KitIcon } from '@kit/icons/icons.jsx';
import Tabs from '@kit/components/Tabs/Tabs.jsx';
import Badge from '@kit/components/Badge/Badge.jsx';
import TextField from '@kit/components/Input/TextField/TextField.jsx';
import ResourcesGrid from '../components/button/ResourcesGrid.jsx';
import { CATALOG, FUNCTION_GROUPS } from '../../data/iconUsage.js';

const DESCRIPTION =
  'Los iconos son pequeños símbolos para identificar fácilmente acciones y categorías.';

// Bootstrap Icons oficiales, siempre en su versión outline (sin fill).
const SAMPLE = ['house-door', 'search', 'eye', 'download', 'trash', 'share', 'lock', 'chat'];

const RESOURCES = [
  { type: 'Bootstrap Icons', label: 'Abrir catálogo', href: 'https://icons.getbootstrap.com/', status: 'Disponible' },
  { type: 'Implementación', label: 'Ver en GitHub', href: 'https://github.com/soyflorenciaceresa/pharo-design-system/blob/main/lib/icons/icons.jsx', status: 'Disponible' },
];

const ACCENTS = ['blue', 'violet', 'green', 'amber', 'red', 'cyan', 'pink', 'indigo'];
const accentStyle = (a) => {
  if (a === 'neutral') return { background: 'var(--color-surface-selected)', color: 'var(--color-text-secondary)' };
  if (a === 'blue' || !ACCENTS.includes(a)) return { background: 'var(--color-primary-disabled)', color: 'var(--color-primary-default)' };
  return { background: `var(--color-accent-${a}-subtle)`, color: `var(--color-accent-${a})` };
};

// Isotipos: cada config de sidebar define el ícono de marca de su módulo y su color de acento.
const sidebarConfigs = import.meta.glob('@examples/config/sidebars/*.js', { eager: true });
const BRANDS = Object.values(sidebarConfigs)
  .flatMap((m) => Object.values(m))
  .filter((v) => v && typeof v === 'object' && v.brandIcon)
  .map((v) => ({ label: v.brandLabel, icon: v.brandIcon, accent: v.brandAccent ?? 'blue' }));

const TABS = [
  { id: 'shared', label: `Compartidos (${CATALOG.filter((i) => i.scope !== 'module').length})` },
  { id: 'module', label: `Por módulo (${CATALOG.filter((i) => i.scope === 'module').length})` },
  { id: 'brand', label: `Isotipos (${BRANDS.length})` },
];

function Tile({ item }) {
  return (
    <div className="iconTile" title={item.name}>
      <KitIcon name={item.name} size={24} aria-hidden="true" />
      <code className="iconName">{item.name}</code>
      <div className="iconTags">
        <Badge type={item.origin === 'Bootstrap' ? 'info' : 'neutral'} showDot={false}>{item.origin}</Badge>
        {item.scope === 'unused'
          ? <Badge type="warning" showDot={false}>Sin uso</Badge>
          : item.usedIn.slice(0, 3).map((u) => <Badge key={u} type="neutral" showDot={false}>{u}</Badge>)}
        {item.usedIn.length > 3 && <Badge type="neutral" showDot={false}>+{item.usedIn.length - 3}</Badge>}
      </div>
    </div>
  );
}

const Group = ({ title, items }) => items.length > 0 && (
  <div className="iconGroup">
    <h3>{title} <span className="tokCount">{items.length}</span></h3>
    <div className="iconGrid">{items.map((i) => <Tile key={i.name} item={i} />)}</div>
  </div>
);

function Catalog() {
  const [tab, setTab] = useState('shared');
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const match = (i) => !q || i.name.toLowerCase().includes(q) || i.usedIn.some((u) => u.toLowerCase().includes(q));

  const shared = useMemo(() => CATALOG.filter((i) => i.scope !== 'module' && match(i)), [q]);
  const modules = useMemo(() => {
    const by = new Map();
    for (const i of CATALOG.filter((x) => x.scope === 'module' && match(x))) {
      if (!by.has(i.module)) by.set(i.module, []);
      by.get(i.module).push(i);
    }
    return [...by.entries()].sort(([a], [b]) => a.localeCompare(b));
  }, [q]);
  const brands = BRANDS.filter((b) => !q || b.label?.toLowerCase().includes(q) || b.icon.includes(q));
  const functionNames = [...FUNCTION_GROUPS.map(([n]) => n), 'Otros'];

  return (
    <>
      <Tabs items={TABS} value={tab} onChange={setTab} />
      <div className="iconSearch">
        <TextField aria-label="Buscar ícono" placeholder="Buscar por nombre o módulo..." value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>
      {tab === 'shared' && (
        <>
          <p className="typeDesc">Íconos que usa más de un módulo o algún componente. Se agrupan por función. «Sin uso» son íconos del catálogo que todavía ninguna pantalla importa.</p>
          {functionNames.map((n) => <Group key={n} title={n} items={shared.filter((i) => i.group === n)} />)}
        </>
      )}
      {tab === 'module' && (
        <>
          <p className="typeDesc">Íconos que identifican una sección de un solo módulo (ítems de su sidebar). Si otro módulo los reutiliza, pasan a Compartidos.</p>
          {modules.map(([m, list]) => <Group key={m} title={m} items={list} />)}
        </>
      )}
      {tab === 'brand' && (
        <>
          <p className="typeDesc">Isotipo de cada módulo: el ícono con su color de acento. Se usa en el sidebar, en las cards de módulo y en el favicon de la pestaña.</p>
          <div className="iconGrid">
            {brands.map((b) => (
              <div key={b.label} className="iconTile">
                <span className="brandBadge" style={accentStyle(b.accent)}><KitIcon name={b.icon} size={20} aria-hidden="true" /></span>
                <strong className="iconBrandName">{b.label}</strong>
                <div className="iconTags">
                  <Badge type="neutral" showDot={false}>{b.accent}</Badge>
                  <code className="iconName">{b.icon}</code>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </>
  );
}

export default function Icon() {
  return (
    <section className="tokSection docPage">
      <h1>Iconos</h1>
      <p className="typeDesc">{DESCRIPTION}</p>
      <div className="demo demoHero demoHeroTall iconHero">
        {SAMPLE.map((n) => (
          <KitIcon key={n} name={`bi-${n}`} size={32} aria-hidden="true" />
        ))}
      </div>
      <div className="tokGroup">
        <h2>Recursos</h2>
        <ResourcesGrid rows={RESOURCES} />
      </div>
      <div className="tokGroup">
        <h2>Catálogo</h2>
        <Catalog />
      </div>
      <div className="tokGroup">
        <h2>Buenas prácticas</h2>
      </div>
    </section>
  );
}
