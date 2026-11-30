import { useState } from 'react';
import Button from '@kit/components/Button/Button.jsx';
import { Icon } from '@kit/icons/icons.jsx';
import Tabs from '@kit/components/Tabs/Tabs.jsx';
import { MeasureFigure } from '../Button.jsx';
import DocGrid from '../../../lib/DocGrid.jsx';
import TokenValue from './TokenValue.jsx';
import ResourcesGrid from './ResourcesGrid.jsx';
import ButtonA11yTab from './ButtonA11yTab.jsx';
import ButtonBestPractices from './PrimaryBestPractices.jsx';

const TABS = [
  { id: 'spec', label: 'Spec' },
  { id: 'develop', label: 'Develop' },
  { id: 'accessibility', label: 'Accessibility' },
];

// Variantes de un tipo: sin ícono, con ícono y solo ícono.
function VariantsBox({ variant }) {
  const items = [
    { name: 'Sin ícono', node: <Button variant={variant} tabIndex={-1}>Button</Button> },
    { name: 'Con ícono', node: <Button variant={variant} iconStart="icon-plus" tabIndex={-1}>Button</Button> },
    { name: 'Solo ícono', node: <Button variant={variant} iconOnly iconStart="icon-plus" aria-label="Agregar" tabIndex={-1} /> },
  ];
  return (
    <>
      <div className="demo demoHero demoHeroTall">
        {items.map((it, i) => (
          <div key={it.name} className="heroItem">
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

const STATES = [
  ['default', 'Default'],
  ['hover', 'Hover'],
  ['pressed', 'Pressed'],
  ['focus', 'Focus'],
  ['disabled', 'Disabled'],
];
const SIMULATED = { hover: 'sim-hover', pressed: 'sim-pressed', focus: 'sim-focus' };

// Cinco estados de un tipo. Hover, pressed y focus se simulan con estilos de la documentación (no son props).
function StatesBox({ variant }) {
  return (
    <>
      <div className="demo demoHero demoHeroTall">
        {STATES.map(([state], i) => (
          <div key={state} className="heroItem">
            <Button variant={variant} disabled={state === 'disabled'} className={SIMULATED[state]} tabIndex={-1}>Button</Button>
            <span className="numMark">{i + 1}</span>
          </div>
        ))}
      </div>
      <ul className="typeList">
        {STATES.map(([state, label], i) => (
          <li key={state}><span className="numMark numMarkSm">{i + 1}</span>{label}</li>
        ))}
      </ul>
    </>
  );
}

// Marcador numerado con línea guía hacia la parte (arriba o abajo del botón).
function AnatMark({ n, side, left }) {
  return (
    <span className={`anatMk anatMk-${side}`} style={{ left }}>
      <span className="anatNum">{n}</span>
      <span className="anatLine" />
    </span>
  );
}

// Partes de cada tipo: el ícono se menciona una sola vez. Primary tiene contenedor; Secondary suma el borde;
// Tertiary no tiene contenedor (sin fondo ni borde).
const PARTS = {
  primary: ['Contenedor', 'Ícono', 'Label'],
  secondary: ['Contenedor', 'Ícono', 'Label', 'Borde'],
  tertiary: ['Ícono', 'Label'],
};

// Marcadores por tipo: [número, lado, posición horizontal], en el mismo orden que PARTS.
const MARKERS = {
  primary: [[1, 'top', '4%'], [2, 'bottom', '22%'], [3, 'top', '64%']],
  secondary: [[1, 'top', '4%'], [2, 'bottom', '22%'], [3, 'top', '64%'], [4, 'bottom', '82%']],
  tertiary: [[1, 'bottom', '14%'], [2, 'top', '62%']],
};

function AnatomyBox({ variant }) {
  const parts = PARTS[variant];
  return (
    <>
      <div className="demo demoHero anatomyFig">
        <figure className="anatCol">
          <div className="anatStage">
            <Button variant={variant} iconStart="icon-plus" tabIndex={-1}>Label</Button>
            {MARKERS[variant].map(([n, side, left]) => (
              <AnatMark key={n} n={n} side={side} left={left} />
            ))}
          </div>
        </figure>
      </div>
      <ul className="typeList">
        {parts.map((name, i) => (
          <li key={name}><span className="numMark numMarkSm">{i + 1}</span>{name}</li>
        ))}
      </ul>
    </>
  );
}

// Tamaños: hoy solo existe Medium; Small y Large se marcan con una cruz (no disponibles).
function SizeBox({ variant }) {
  const sizes = [
    { name: 'Small', available: false },
    { name: 'Medium', available: true },
    { name: 'Large', available: false },
  ];
  return (
    <>
      <div className="demo demoHero demoHeroTall">
        {sizes.map((sz, i) => (
          <div key={sz.name} className="heroItem">
            {sz.available ? (
              <Button variant={variant} tabIndex={-1}>Button</Button>
            ) : (
              <span className="sizeCross" role="img" aria-label={`${sz.name}: no disponible`}>
                <Icon name="icon-close" size={20} />
              </span>
            )}
            <span className="numMark">{i + 1}</span>
          </div>
        ))}
      </div>
      <ul className="typeList">
        {sizes.map((sz, i) => (
          <li key={sz.name}><span className="numMark numMarkSm">{i + 1}</span>{sz.name}</li>
        ))}
      </ul>
    </>
  );
}

// Medidas del botón (tamaño único, md): solo las figuras de cotas.
function MeasuresBox({ variant }) {
  return (
    <div className="demo demoHero measureBox">
      <MeasureFigure kind="text" variant={variant} />
      <MeasureFigure kind="icon" variant={variant} />
    </div>
  );
}

// Tokens que usa cada tipo: [token, uso, tipo de valor]. Lo común a los tres (tipografía, spacing, foco) va al final.
const COMMON_TOKENS = [
  ['--color-text-disabled', 'Texto e íconos deshabilitados', 'color'],
  ['--color-border-focus', 'Anillo de foco', 'color'],
  ['--border-width-focus', 'Grosor del anillo de foco', 'size'],
  ['--font-family-base', 'Label · familia tipográfica', 'family'],
  ['--font-size-button-label', 'Label · tamaño', 'size'],
  ['--font-weight-button-label', 'Label · peso', 'weight'],
  ['--spacing-padding-button-x', 'Padding horizontal del contenedor', 'size'],
  ['--spacing-padding-button-y', 'Padding vertical; padding total en solo ícono', 'size'],
  ['--spacing-gap-button', 'Gap entre ícono y label', 'size'],
  ['--radius-button', 'Radio del contenedor', 'size'],
  ['--size-icon-sm', 'Ícono', 'size'],
];
const TYPE_TOKENS = {
  primary: [
    ['--surface-action-default', 'Fondo en reposo', 'color'],
    ['--surface-action-hover', 'Fondo en hover', 'color'],
    ['--surface-action-pressed', 'Fondo en pressed', 'color'],
    ['--surface-action-disabled', 'Fondo deshabilitado', 'color'],
    ['--text-on-action', 'Texto e íconos', 'color'],
  ],
  secondary: [
    ['--surface-action-secondary-default', 'Fondo en reposo', 'color'],
    ['--surface-action-secondary-hover', 'Fondo en hover', 'color'],
    ['--surface-action-secondary-pressed', 'Fondo en pressed', 'color'],
    ['--surface-action-secondary-disabled', 'Fondo deshabilitado', 'color'],
    ['--border-action-secondary-default', 'Borde en reposo', 'color'],
    ['--border-action-secondary-hover', 'Borde en hover', 'color'],
    ['--border-action-secondary-pressed', 'Borde en pressed', 'color'],
    ['--border-action-secondary-disabled', 'Borde deshabilitado', 'color'],
    ['--border-action-secondary-width', 'Grosor del borde', 'size'],
    ['--text-action-secondary-default', 'Texto en reposo', 'color'],
    ['--text-action-secondary-hover', 'Texto en hover', 'color'],
    ['--text-action-secondary-pressed', 'Texto en pressed', 'color'],
  ],
  tertiary: [
    ['--surface-action-secondary-hover', 'Fondo en hover', 'color'],
    ['--surface-action-secondary-pressed', 'Fondo en pressed', 'color'],
    ['--text-action-secondary-default', 'Texto en reposo', 'color'],
    ['--text-action-secondary-hover', 'Texto en hover', 'color'],
    ['--text-action-secondary-pressed', 'Texto en pressed', 'color'],
  ],
};

function TokensGrid({ variant }) {
  const rows = [...TYPE_TOKENS[variant], ...COMMON_TOKENS].map(([token, use, kind]) => ({ token, use, kind }));
  return (
    <DocGrid
      columns={[
        { key: 'token', label: 'Token', width: 300, render: (r) => <code className="tokName">{r.token}</code> },
        { key: 'value', label: 'Valor', width: 200, render: (r) => <TokenValue token={r.token} kind={r.kind} /> },
        { key: 'use', label: 'Uso' },
      ]}
      rows={rows}
    />
  );
}

// Descripción de cada tipo (máximo dos líneas).
const DESCRIPTION = {
  primary: 'Acción principal de la vista. Se destaca con un fondo azul sólido y se usa una sola vez por vista o sección.',
  secondary: 'Acción secundaria que acompaña a la principal. Tiene fondo blanco y borde azul, para no competir con el botón sólido.',
  tertiary: 'Acción terciaria o de baja jerarquía. No tiene fondo ni borde en reposo, por lo que no compite con las demás acciones.',
};

const SPEC_SECTIONS = ['Anatomía', 'Estados', 'Size', 'Medidas', 'Buenas prácticas', 'Tokens'];

// Página de un tipo de botón (Primary, Secondary, Tertiary): título + pestañas. Los paneles quedan vacíos por ahora.
export default function ButtonTypePage({ title, variant }) {
  const [tab, setTab] = useState('spec');
  return (
    <section className="tokSection docPage">
      <h1>{title}</h1>
      <Tabs items={TABS} value={tab} onChange={setTab} />
      <div style={{ marginTop: 'var(--spacing-lg)' }} data-panel={tab}>
        {tab === 'spec' && (
          <>
            <div className="tokGroup">
              <h2>Descripción</h2>
              <p className="typeDesc">{DESCRIPTION[variant]}</p>
            </div>
            <div className="tokGroup">
              <h2>Variantes</h2>
              <VariantsBox variant={variant} />
            </div>
            {SPEC_SECTIONS.map((t) => (
              <div key={t} className="tokGroup">
                <h2>{t}</h2>
                {t === 'Anatomía' && <AnatomyBox variant={variant} />}
                {t === 'Estados' && <StatesBox variant={variant} />}
                {t === 'Size' && <SizeBox variant={variant} />}
                {t === 'Medidas' && <MeasuresBox variant={variant} />}
                {t === 'Buenas prácticas' && <ButtonBestPractices variant={variant} />}
                {t === 'Tokens' && <TokensGrid variant={variant} />}
              </div>
            ))}
          </>
        )}
        {tab === 'accessibility' && <ButtonA11yTab variant={variant} />}
        {tab === 'develop' && (
          <div className="tokGroup">
            <h2>Resources</h2>
            <ResourcesGrid />
          </div>
        )}
      </div>
    </section>
  );
}
