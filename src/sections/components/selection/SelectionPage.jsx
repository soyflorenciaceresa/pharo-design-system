import { useState } from 'react';
import Tabs from '@kit/components/Tabs/Tabs.jsx';
import DocGrid from '../../../lib/DocGrid.jsx';
import MeasureStage from '../../../lib/MeasureStage.jsx';
import Pair from '../../../lib/BestPracticePair.jsx';
import ResourcesGrid from '../button/ResourcesGrid.jsx';
import TokenValue from '../button/TokenValue.jsx';
import { useEffect, useRef } from 'react';

// Página de un control de selección, con la misma estructura que la de Checkbox. El contenido llega en `doc`.
const TABS = [
  { id: 'spec', label: 'Spec' },
  { id: 'develop', label: 'Develop' },
  { id: 'accessibility', label: 'Accessibility' },
];

const Section = ({ title, children }) => (
  <div className="tokGroup">
    {title && <h2>{title}</h2>}
    {children}
  </div>
);

function NumberedBox({ items }) {
  return (
    <>
      <div className="demo demoHero demoHeroTall" style={{ flexDirection: 'column', alignItems: 'center' }}>
        {items.map((it, i) => (
          <div key={it.name} className="heroItem" style={{ maxWidth: '100%', minWidth: 0 }}>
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

// `parts`: [{ name, selector, side }]; el marcador se centra sobre el elemento que encuentra `selector`.
function AnatomyBox({ sample, parts }) {
  const stage = useRef(null);
  const [x, setX] = useState(null);
  useEffect(() => {
    const o = stage.current.getBoundingClientRect();
    setX(parts.map((p) => {
      const r = stage.current.querySelector(p.selector).getBoundingClientRect();
      return r.left - o.left + r.width / 2;
    }));
  }, []);
  return (
    <>
      <div className="demo demoHero anatomyFig">
        <figure className="anatCol">
          <div className="anatStage" style={{ margin: '64px 0' }} ref={stage}>
            {sample}
            {x && parts.map((p, i) => (
              <span key={p.name} className={`anatMk anatMk-${p.side ?? 'top'}`} style={{ left: x[i] }}>
                <span className="anatNum">{i + 1}</span>
                <span className="anatLine" />
              </span>
            ))}
          </div>
        </figure>
      </div>
      <ul className="typeList">
        {parts.map((p, i) => (
          <li key={p.name}><span className="numMark numMarkSm">{i + 1}</span>{p.name}</li>
        ))}
      </ul>
    </>
  );
}

const TextList = ({ items }) => <ul className="typeList">{items.map((t) => <li key={t}>{t}</li>)}</ul>;
const A11yText = ({ children }) => <p className="typeDesc a11yText">{children}</p>;

function A11yTab({ a11y }) {
  return (
    <>
      <Section title="Guidelines"><A11yText>{a11y.guidelines}</A11yText></Section>
      <Section title="Interacción con teclado">
        <A11yText>{a11y.keyboard}</A11yText>
        <div className="demo demoHero demoHeroTall">{a11y.focusSample}</div>
      </Section>
      <Section title="Indicador de foco"><A11yText>{a11y.focus}</A11yText></Section>
      <Section title="Etiquetado"><TextList items={a11y.labelling} /></Section>
      <Section title="Estado deshabilitado"><A11yText>{a11y.disabled}</A11yText></Section>
      <Section title="Área táctil"><A11yText>{a11y.touch}</A11yText></Section>
      <Section title="Contraste">
        <A11yText>El texto necesita 4.5:1 (WCAG 1.4.3). Los bordes, el relleno y el foco de un control necesitan 3:1 (WCAG 1.4.11). El estado deshabilitado está exento.</A11yText>
        <DocGrid
          columns={[
            { key: 'part', label: 'Parte' },
            { key: 'a', label: 'Color', width: 110, render: (r) => <code className="tokName">{r.a}</code> },
            { key: 'b', label: 'Fondo', width: 110, render: (r) => <code className="tokName">{r.b}</code> },
            { key: 'ratio', label: 'Contraste', width: 280, render: (r) => <span>{r.ratio}:1 {r.ratio >= r.min ? '✓' : r.exempt ? '(exento: deshabilitado)' : `✗ por debajo de ${r.min}:1`}</span> },
          ]}
          rows={a11y.contrast.map(([part, a, b, ratio, min, exempt]) => ({ token: part, part, a, b, ratio, min, exempt }))}
        />
        {a11y.contrastNote && <A11yText>{a11y.contrastNote}</A11yText>}
      </Section>
      <Section title="Pendientes"><TextList items={a11y.pending} /></Section>
    </>
  );
}

export default function SelectionPage({ doc }) {
  const [tab, setTab] = useState('spec');
  return (
    <section className="tokSection docPage">
      <h1>{doc.title}</h1>
      <p className="homeDesc">{doc.description}</p>
      <Tabs items={TABS} value={tab} onChange={setTab} />
      <div style={{ marginTop: 'var(--spacing-lg)' }} data-panel={tab}>
        {tab === 'spec' && (
          <>
            <Section><div className="demo demoHero demoHeroTall"><doc.Interactive /></div></Section>
            <Section title="Anatomía">
              {doc.anatomy.figure ? (
                <>
                  <div className="demo demoHero demoHeroTall">{doc.anatomy.figure}</div>
                  <ul className="typeList">
                    {doc.anatomy.parts.map((p, i) => <li key={p.name}><span className="numMark numMarkSm">{i + 1}</span>{p.name}</li>)}
                  </ul>
                </>
              ) : <AnatomyBox sample={doc.anatomy.sample} parts={doc.anatomy.parts} />}
            </Section>
            <Section title="Estados"><NumberedBox items={doc.states} /></Section>
            {doc.variants && (
              <Section title="Variantes">
                {doc.variantsIntro && <A11yText>{doc.variantsIntro}</A11yText>}
                <NumberedBox items={doc.variants} />
                {doc.variantsUsage && (
                  <DocGrid
                    columns={[{ key: 'variant', label: 'Variante', width: 180 }, { key: 'when', label: 'Cuándo usarla' }]}
                    rows={doc.variantsUsage.map(([variant, when]) => ({ variant, when }))}
                  />
                )}
              </Section>
            )}
            <Section title="Medidas"><MeasureStage zoom={doc.measures.zoom} build={doc.measures.build}>{doc.measures.sample}</MeasureStage></Section>
            <Section title="Buenas prácticas">
              {doc.pairs.map((p) => <Pair key={p.title} {...p} />)}
            </Section>
            <Section title="Tokens">
              <DocGrid
                columns={[
                  { key: 'token', label: 'Token', width: 300, render: (r) => <code className="tokName">{r.token}</code> },
                  { key: 'value', label: 'Valor', width: 200, render: (r) => <TokenValue token={r.token} kind={r.kind} /> },
                  { key: 'use', label: 'Uso' },
                ]}
                rows={doc.tokens.map(([token, use, kind]) => ({ token, use, kind }))}
              />
            </Section>
          </>
        )}
        {tab === 'accessibility' && <A11yTab a11y={doc.a11y} />}
        {tab === 'develop' && (
          <>
            <Section title="Código"><pre style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}><code>{doc.code}</code></pre></Section>
            <Section title="Resources">
              <ResourcesGrid rows={[{ type: 'Implementación', label: 'Ver en GitHub', href: `https://github.com/soyflorenciaceresa/pharo-design-system/blob/main/lib/components/${doc.file}`, status: 'Disponible' }]} />
            </Section>
          </>
        )}
      </div>
    </section>
  );
}
