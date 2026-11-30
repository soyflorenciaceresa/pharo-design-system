import { useState } from 'react';
import Tabs from '@kit/components/Tabs/Tabs.jsx';
import DocGrid from '../../../lib/DocGrid.jsx';
import Pending from '../../../lib/Pending.jsx';
import ResourcesGrid from '../button/ResourcesGrid.jsx';
import TokenValue from '../button/TokenValue.jsx';
import { PIECES } from './chatData.jsx';

const TABS = [
  { id: 'spec', label: 'Spec' },
  { id: 'develop', label: 'Develop' },
  { id: 'accessibility', label: 'Accessibility' },
];

function Piece({ piece }) {
  const [tab, setTab] = useState('spec');
  const resources = [
    { type: 'Figma', label: 'Sin frame de Figma', status: 'Pendiente' },
    { type: 'Implementación', label: 'Ver en GitHub', href: piece.github, status: 'Disponible' },
  ];
  return (
    <section className="tokSection docPage">
      <h1>{piece.label}</h1>
      <Tabs items={TABS} value={tab} onChange={setTab} />
      <div style={{ marginTop: 'var(--spacing-lg)' }} data-panel={tab}>
        {tab === 'spec' && (
          <>
            <div className="tokGroup">
              <h2>Descripción</h2>
              <p className="typeDesc a11yText">{piece.description}</p>
              <p className="typeDesc a11yText">Sin frame de Figma: armado a partir de una captura de referencia. Pendiente de validar con diseño.</p>
              <div className="demo demoHero demoHeroTall">{piece.demo}</div>
            </div>
            <div className="tokGroup">
              <h2>Comportamiento</h2>
              <ul className="typeList">{piece.behavior.map((b) => <li key={b}>{b}</li>)}</ul>
            </div>
            <div className="tokGroup">
              <h2>Buenas prácticas</h2>
              <Pending />
            </div>
            <div className="tokGroup">
              <h2>Tokens</h2>
              <DocGrid
                columns={[
                  { key: 'token', label: 'Token', width: 300, render: (r) => <code className="tokName">{r.token}</code> },
                  { key: 'value', label: 'Valor', render: (r) => <TokenValue token={r.token} kind={r.token.includes('spacing') ? 'size' : 'color'} /> },
                ]}
                rows={piece.tokens.map((token) => ({ token }))}
              />
            </div>
            <div className="tokGroup">
              <h2>Componentes relacionados</h2>
              <ul className="typeList">
                {piece.related.map(([name, to, use]) => (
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
                  { key: 'a', label: 'Prop', width: 180, render: (r) => <code className="tokName">{r.a}</code> },
                  { key: 'b', label: 'Tipo', width: 260 },
                  { key: 'c', label: 'Descripción' },
                ]}
                rows={piece.props.map(([a, b, c]) => ({ a, b, c }))}
              />
            </div>
            <div className="tokGroup">
              <h2>Resources</h2>
              <ResourcesGrid rows={resources} />
            </div>
          </>
        )}
        {tab === 'accessibility' && (
          <div className="tokGroup">
            <h2>Guidelines</h2>
            <Pending />
          </div>
        )}
      </div>
    </section>
  );
}

const make = (id) => () => <Piece piece={PIECES.find((p) => p.id === id)} />;
export const ConversationListPage = make('conversation-list');
export const MessagePage = make('message');
export const ResultCardPage = make('result-card');
export const SuggestionCardPage = make('suggestion-card');
export const InputPage = make('input');
