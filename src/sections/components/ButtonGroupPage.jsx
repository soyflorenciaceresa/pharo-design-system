import { useState } from 'react';
import Button from '@kit/components/Button/Button.jsx';
import ButtonGroup from '@kit/components/ButtonGroup/ButtonGroup.jsx';
import Tabs from '@kit/components/Tabs/Tabs.jsx';
import SegmentedControl from '@kit/components/SegmentedControl/SegmentedControl.jsx';
import DocGrid from '../../lib/DocGrid.jsx';
import Pair from '../../lib/BestPracticePair.jsx';
import { A11yTab, AnatomyBox, DestructiveBox, MeasuresBox, SizeBox, StatesBox, TokensGrid } from './ButtonGroupSections.jsx';
import ResourcesGrid from './button/ResourcesGrid.jsx';

const TABS = [
  { id: 'spec', label: 'Spec' },
  { id: 'develop', label: 'Develop' },
  { id: 'accessibility', label: 'Accessibility' },
];

const Separated = (props) => (
  <ButtonGroup aria-label="Acciones del formulario" {...props}>
    <Button tabIndex={-1}>Guardar</Button>
    <Button variant="secondary" tabIndex={-1}>Cancelar</Button>
  </ButtonGroup>
);
const Attached = (props) => (
  <ButtonGroup attached aria-label="Navegar fechas" {...props}>
    <Button variant="secondary" tabIndex={-1}>Anterior</Button>
    <Button variant="secondary" tabIndex={-1}>Hoy</Button>
    <Button variant="secondary" tabIndex={-1}>Siguiente</Button>
  </ButtonGroup>
);

const PROPS = [
  ['children', 'Button', '—', 'Botones del grupo.'],
  ['attached', 'boolean', 'false', 'Une los botones en un solo bloque.'],
  ['align', "'start' | 'end'", "'start'", 'Alineación dentro del contenedor.'],
  ['aria-label', 'string', '—', 'Nombre del grupo para lectores de pantalla.'],
  ['className', 'string', '—', 'Clase extra del contenedor.'],
];

const RESOURCES = [
  { type: 'Implementación', label: 'Ver en GitHub', href: 'https://github.com/soyflorenciaceresa/pharo-design-system/blob/main/lib/components/ButtonGroup/ButtonGroup.jsx', status: 'Disponible' },
];

const CODE = `import ButtonGroup from '@pharo/design-system/components/ButtonGroup/ButtonGroup.jsx';

<ButtonGroup aria-label="Acciones del formulario">
  <Button onClick={save}>Guardar</Button>
  <Button variant="secondary" onClick={cancel}>Cancelar</Button>
</ButtonGroup>

<ButtonGroup attached aria-label="Navegar fechas">
  <Button variant="secondary">Anterior</Button>
  <Button variant="secondary">Hoy</Button>
  <Button variant="secondary">Siguiente</Button>
</ButtonGroup>`;

// Ejemplos numerados, con el mismo formato que las páginas de Button.
function Numbered({ items }) {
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
          <li key={it.name}><span className="numMark numMarkSm">{i + 1}</span><span>{it.name}</span></li>
        ))}
      </ul>
    </>
  );
}

const Group = ({ title, children }) => (
  <div className="tokGroup">
    <h2>{title}</h2>
    {children}
  </div>
);

// Pares correcto / incorrecto, con el mismo formato que las Buenas prácticas de Button.
const group = (children, props) => <ButtonGroup aria-label="Ejemplo" {...props}>{children}</ButtonGroup>;
const b = (label, variant = 'primary') => <Button key={label} variant={variant} tabIndex={-1}>{label}</Button>;

function BestPractices() {
  const views = [{ value: 'dia', label: 'Día' }, { value: 'semana', label: 'Semana' }, { value: 'mes', label: 'Mes' }];
  return (
    <>
      <Pair
        title="Acciones relacionadas"
        good={group([b('Guardar'), b('Cancelar', 'secondary')])}
        bad={group([b('Guardar'), b('Exportar', 'secondary')])}
        goodText="Agrupá acciones que actúan sobre lo mismo, como Guardar y Cancelar de un formulario."
        badText="No agrupes acciones sin relación. Exportar va como botón suelto."
      />
      <Pair
        title="Grupo unido"
        good={group([b('Anterior', 'secondary'), b('Hoy', 'secondary'), b('Siguiente', 'secondary')], { attached: true })}
        bad={group([b('Guardar'), b('Cancelar', 'secondary')], { attached: true })}
        goodText="Uní acciones del mismo peso, todas secondary."
        badText="No unas acciones de distinta importancia: van separadas."
      />
      <Pair
        title="Elegir una opción"
        good={<SegmentedControl aria-label="Vista" value="semana" onChange={() => {}} options={views} />}
        bad={group(views.map((v) => b(v.label, 'secondary')), { attached: true })}
        goodText="Para elegir una opción que queda marcada usá Segmented control."
        badText="Button group no muestra cuál está elegida."
      />
      <Pair
        title="Jerarquía"
        good={group([b('Guardar'), b('Cancelar', 'secondary')])}
        bad={group([b('Guardar'), b('Publicar')])}
        goodText="Un solo botón primary por grupo."
        badText="Dos primary no dejan claro cuál es la acción principal."
      />
      <Pair
        title="Orden"
        good={group([b('Guardar'), b('Cancelar', 'secondary')])}
        bad={group([b('Cancelar', 'secondary'), b('Guardar')])}
        goodText="El botón primary va siempre a la izquierda."
        badText="No pongas el primary después de los secundarios."
      />
      <Pair
        title="Cantidad"
        good={group([b('Guardar'), b('Cancelar', 'secondary')])}
        bad={group([b('Guardar'), b('Duplicar', 'secondary'), b('Imprimir', 'secondary'), b('Archivar', 'secondary'), b('Cancelar', 'secondary')])}
        goodText="Hasta tres o cuatro botones; el resto va en un menú."
        badText="Demasiados botones juntos compiten entre sí y cuesta elegir."
      />
      <Pair
        title="Texto"
        good={group([b('Guardar'), b('Cancelar', 'secondary')])}
        bad={group([b('Guardar todos los cambios'), b('No quiero guardar', 'secondary')])}
        goodText="Textos cortos, que nombren la acción."
        badText="Evitá frases largas: dificultan comparar las opciones."
      />
    </>
  );
}

export default function ButtonGroupPage() {
  const [tab, setTab] = useState('spec');
  return (
    <section className="tokSection docPage">
      <h1>Button group</h1>
      <p className="homeDesc">Agrupa botones de acciones relacionadas, separados o unidos.</p>
      <Tabs items={TABS} value={tab} onChange={setTab} />
      <div style={{ marginTop: 'var(--spacing-lg)' }} data-panel={tab}>
        {tab === 'spec' && (
          <>
            <Group title="Variantes">
              <Numbered items={[
                { name: 'Separados: para acciones de distinta importancia.', node: <Separated /> },
                { name: 'Unidos: para acciones del mismo peso.', node: <Attached /> },
              ]} />
            </Group>
            <Group title="Anatomía"><AnatomyBox /></Group>
            <Group title="Estados"><StatesBox /></Group>
            <Group title="Size"><SizeBox /></Group>
            <Group title="Destructive"><DestructiveBox /></Group>
            <Group title="Medidas"><MeasuresBox /></Group>
            <Group title="Buenas prácticas">
              <p className="typeDesc">Usalo cuando dos o más botones van juntos porque actúan sobre lo mismo.</p>
              <BestPractices />
            </Group>
            <Group title="Tokens"><TokensGrid /></Group>
          </>
        )}
        {tab === 'develop' && (
          <>
            <Group title="Código">
              <pre style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}><code>{CODE}</code></pre>
            </Group>
            <Group title="Propiedades">
              <DocGrid
                columns={[
                  { key: 'name', label: 'Prop', width: 140, render: (r) => <code className="tokName">{r.name}</code> },
                  { key: 'type', label: 'Tipo', width: 160 },
                  { key: 'def', label: 'Default', width: 100 },
                  { key: 'desc', label: 'Descripción' },
                ]}
                rows={PROPS.map(([name, type, def, desc]) => ({ token: name, name, type, def, desc }))}
              />
            </Group>
            <Group title="Resources">
              <ResourcesGrid rows={RESOURCES} />
            </Group>
          </>
        )}
        {tab === 'accessibility' && <A11yTab />}
      </div>
    </section>
  );
}
