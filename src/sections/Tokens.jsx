import { useState } from 'react';
import Tabs from '@kit/components/Tabs/Tabs.jsx';
import TokensCollection from './tokens/TokensCollection.jsx';

const TABS = [
  { id: 'primitives', label: 'Primitives' },
  { id: 'alias', label: 'Alias' },
  { id: 'maps', label: 'Maps' },
  { id: 'responsive', label: 'Responsive' },
];

const COLLECTION = { primitives: 'Primitives', alias: 'Alias', maps: 'Maps', responsive: 'Responsive' };

// Todos los tokens en una sola pantalla, con una pestaña por colección de Figma.
export default function Tokens() {
  const [tab, setTab] = useState('primitives');
  return (
    <section className="tokSection docPage">
      <h1>Tokens</h1>
      <Tabs items={TABS} value={tab} onChange={setTab} />
      <div style={{ marginTop: 'var(--spacing-lg)' }} data-panel={tab}>
        <TokensCollection name={COLLECTION[tab]} />
      </div>
    </section>
  );
}
