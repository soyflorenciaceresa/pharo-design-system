import { useEffect, useRef, useState } from 'react';
import Tabs from '@kit/components/Tabs/Tabs.jsx';
import FileUpload from '@kit/components/FileUpload/FileUpload.jsx';
import DocGrid from '../../lib/DocGrid.jsx';
import AnatMark from '../../lib/AnatMark.jsx';
import ResourcesGrid from '../components/button/ResourcesGrid.jsx';
import TokenValue from '../components/button/TokenValue.jsx';
import Pending from '../../lib/Pending.jsx';

const TABS = [
  { id: 'spec', label: 'Spec' },
  { id: 'develop', label: 'Develop' },
  { id: 'accessibility', label: 'Accessibility' },
];

const DESCRIPTION =
  'Campo para subir uno o varios archivos: una zona donde se arrastran y sueltan o se eligen desde el dispositivo, con la indicación de qué se acepta, y debajo la lista de archivos elegidos con su estado de carga. Valida el tipo y el tamaño antes de aceptar un archivo.';

const noop = () => {};
const Field = (props) => (
  <div className="fuStage">
    <FileUpload onChange={noop} {...props} />
  </div>
);

const ONE = [{ id: 'a', name: 'logo-empresa.png', status: 'done' }];

// En la documentación, la carga se simula: los archivos pasan de "subiendo" a "listo" a los 1,5 segundos.
function Interactive() {
  const [files, setFiles] = useState([]);
  function add(e) {
    const next = [...e.target.files].map((f) => ({ id: `${f.name}-${Date.now()}`, name: f.name, status: 'uploading' }));
    setFiles((prev) => [...prev, ...next]);
    setTimeout(() => setFiles((prev) => prev.map((f) => (next.some((n) => n.id === f.id) ? { ...f, status: 'done' } : f))), 1500);
  }
  return (
    <div className="fuStage">
      <FileUpload multiple accept="image/*,.pdf" maxSize={10 * 1024 * 1024} files={files} onChange={add} onRemove={(f) => setFiles((prev) => prev.filter((x) => x.id !== f.id))} />
    </div>
  );
}

const STATES = [
  { name: 'Vacío', node: <Field /> },
  { name: 'Arrastrando un archivo sobre la zona', node: <div className="simDragFile"><Field /></div> },
  { name: 'Foco', node: <div className="simFocusFile"><Field /></div> },
  { name: 'Subiendo', node: <Field files={[{ id: 'a', name: 'logo-empresa.png', status: 'uploading' }]} onRemove={noop} multiple /> },
  { name: 'Con archivo (límite alcanzado: la zona se oculta)', node: <Field files={ONE} onRemove={noop} /> },
  { name: 'Con error de carga', node: <Field files={[{ id: 'a', name: 'logo-empresa.png', status: 'error', error: 'No se pudo subir el archivo.' }]} onRemove={noop} multiple /> },
  { name: 'Deshabilitado', node: <Field disabled /> },
];

function NumberedBox({ items }) {
  return (
    <>
      <div className="demo demoHero demoHeroTall accItems fuItems">
        {items.map((it, i) => (
          <div key={it.name} className="heroItem accItem">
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

const ZONE_PARTS = ['Título', 'Descripción de lo que se acepta', 'Zona para elegir o soltar archivos', 'Enlace "Elegir archivos"'];
const ITEM_PARTS = ['Nombre del archivo', 'Contenedor del archivo', 'Indicador de carga', 'Botón de quitar o cancelar (Button)'];

function useGeometry(selectors) {
  const stage = useRef(null);
  const [g, setG] = useState(null);
  useEffect(() => {
    const st = stage.current;
    const o = st.getBoundingClientRect();
    const out = {};
    Object.entries(selectors).forEach(([k, sel]) => {
      const r = st.querySelector(sel).getBoundingClientRect();
      out[k] = { x: r.left - o.left, y: r.top - o.top, w: r.width, h: r.height };
    });
    setG(out);
  }, []);
  return [stage, g];
}

function Parts({ parts }) {
  return (
    <ul className="typeList">
      {parts.map((name, i) => (
        <li key={name}><span className="numMark numMarkSm">{i + 1}</span>{name}</li>
      ))}
    </ul>
  );
}

function ZoneAnatomy() {
  const [stage, g] = useGeometry({ heading: '[class*="_zoneHeading_"]', desc: '[class*="_zoneDescription_"]', zone: 'label[class*="_zone_"]', link: '[class*="_zoneLink_"]' });
  return (
    <>
      <div className="demo demoHero anatomyFig">
        <figure className="anatCol">
          <div className="anatStage fuAnat" ref={stage}>
            <Field />
            {g && (
              <>
                <AnatMark n={1} side="top" left={g.heading.x + 40} top={g.zone.y - 36} line={g.heading.y - g.zone.y + 36 - 2} />
                <AnatMark n={2} side="right" top={g.desc.y + g.desc.h / 2} left={g.desc.x + g.desc.w + 6} line={g.zone.x + g.zone.w - (g.desc.x + g.desc.w) + 10} />
                <AnatMark n={3} side="right" top={g.zone.y + g.zone.h / 2 - 20} left={g.zone.x + g.zone.w + 6} line={20} />
                <AnatMark n={4} side="bottom" left={g.link.x + g.link.w / 2} top={g.link.y + g.link.h} line={g.zone.y + g.zone.h - (g.link.y + g.link.h) + 20} />
              </>
            )}
          </div>
        </figure>
      </div>
      <Parts parts={ZONE_PARTS} />
    </>
  );
}

function ItemAnatomy() {
  const [stage, g] = useGeometry({ name: '[class*="_itemName_"]', item: '[class*="_item_"]', spinner: '[class*="_spinnerWrap_"]', remove: 'li button' });
  return (
    <>
      <div className="demo demoHero anatomyFig">
        <figure className="anatCol">
          <div className="anatStage fuAnat" ref={stage}>
            <Field files={[{ id: 'a', name: 'logo-empresa.png', status: 'uploading' }]} onRemove={noop} multiple maxFiles={1} />
            {g && (
              <>
                <AnatMark n={1} side="bottom" left={g.name.x + 40} top={g.item.y + g.item.h} line={20} />
                <AnatMark n={2} side="top" left={g.item.x + g.item.w / 2} top={g.item.y - 36} line={20} />
                <AnatMark n={3} side="bottom" left={g.spinner.x + g.spinner.w / 2} top={g.item.y + g.item.h} line={20} />
                <AnatMark n={4} side="bottom" left={g.remove.x + g.remove.w / 2} top={g.item.y + g.item.h} line={20} />
              </>
            )}
          </div>
        </figure>
      </div>
      <Parts parts={ITEM_PARTS} />
    </>
  );
}

const files3 = [
  { id: 'a', name: 'logo-empresa.png', status: 'uploading' },
  { id: 'b', name: 'certificado.pdf', status: 'done' },
  { id: 'c', name: 'firma.png', status: 'error', error: 'No se pudo subir el archivo.' },
];

const BEHAVIOR = [
  {
    title: 'Validación',
    text: 'El formato (`accept`) y el tamaño máximo por archivo (`maxSize`) se comprueban al elegir y al soltar. Los archivos que no cumplen no se agregan y el motivo se muestra arriba de la zona, en un Alert de error. Los demás archivos de la misma selección sí se aceptan.',
    demos: [{ node: <Field multiple accept="image/*,.pdf" maxSize={10 * 1024 * 1024} error helperText="logo.gif: el formato no está permitido." />, caption: 'Un archivo rechazado' }],
  },
  {
    title: 'Límite de archivos',
    text: 'Sin `multiple` se elige un solo archivo; `maxFiles` fija el total. Al llegar al límite la zona se oculta y solo queda la lista; vuelve a aparecer cuando se quita un archivo.',
    demos: [
      { node: <Field multiple maxFiles={2} files={[{ id: 'a', name: 'logo-empresa.png', status: 'done' }]} onRemove={noop} />, caption: 'Hay lugar: la zona sigue visible' },
      { node: <Field multiple maxFiles={2} files={[{ id: 'a', name: 'logo-empresa.png', status: 'done' }, { id: 'b', name: 'certificado.pdf', status: 'done' }]} onRemove={noop} />, caption: 'Límite alcanzado: solo la lista' },
    ],
  },
  {
    title: 'Estado de carga',
    text: 'Cada archivo de la lista tiene un estado: subiendo (indicador giratorio), listo o con error (fondo rojo y mensaje debajo del nombre). El kit no sube nada: la pantalla controla el estado. Con `onRemove`, cada archivo se puede quitar, o cancelar si está subiendo.',
    demos: [{ node: <Field multiple maxFiles={3} files={files3} onRemove={noop} />, caption: 'Subiendo, listo y con error' }],
  },
];

const TOKENS = [
  ['--color-surface-hover', 'Fondo de la zona y de cada archivo de la lista', 'color'],
  ['--color-border-default', 'Borde punteado de la zona', 'color'],
  ['--color-primary-default', 'Borde de la zona al arrastrar y indicador de carga', 'color'],
  ['--color-info-subtle', 'Fondo de la zona al arrastrar', 'color'],
  ['--color-surface-default', 'Círculo del ícono', 'color'],
  ['--color-danger-default', 'Mensaje del archivo con error de carga', 'color'],
  ['--color-danger-subtle', 'Fondo del archivo con error de carga', 'color'],
  ['--color-text-default', 'Título, enlace y nombre del archivo', 'color'],
  ['--color-text-secondary', 'Descripción de la zona', 'color'],
  ['--color-border-focus', 'Anillo de foco', 'color'],
  ['--surface-input-disabled', 'Fondo de la zona deshabilitada', 'color'],
  ['--border-input-disabled', 'Borde de la zona deshabilitada', 'color'],
  ['--radius-5', 'Esquinas de la zona', 'size'],
  ['--radius-md', 'Esquinas de cada archivo', 'size'],
  ['--spacing-lg', 'Padding de la zona y espacio entre el ícono y el texto', 'size'],
  ['--spacing-sm', 'Espacio entre bloques del campo', 'size'],
];

function TokensGrid() {
  return (
    <DocGrid
      columns={[
        { key: 'token', label: 'Token', width: 300, render: (r) => <code className="tokName">{r.token}</code> },
        { key: 'value', label: 'Valor', width: 200, render: (r) => <TokenValue token={r.token} kind={r.kind} /> },
        { key: 'use', label: 'Uso' },
      ]}
      rows={TOKENS.map(([token, use, kind]) => ({ token, use, kind }))}
    />
  );
}

const PROPS = [
  ['label', 'string', 'Etiqueta opcional sobre el campo.'],
  ['files', 'Array de { id, name, status, error? }', 'Archivos elegidos. `status`: "uploading", "done" o "error".'],
  ['value', 'string', 'Atajo para un solo archivo: el nombre del archivo ya elegido.'],
  ['onChange', '({ target: { files } }) => void', 'Recibe solo los archivos válidos, tanto al elegir como al soltar.'],
  ['onRemove', '(file) => void', 'Agrega el botón de quitar o cancelar en cada archivo.'],
  ['accept', 'string', 'Tipos permitidos (por ejemplo `image/*,.pdf`); se valida al elegir y al soltar.'],
  ['maxSize', 'number (bytes)', 'Tamaño máximo por archivo.'],
  ['multiple / maxFiles', 'boolean / number', 'Permite varios archivos; `maxFiles` fija el total (1 sin `multiple`).'],
  ['heading / description / browseLabel', 'string', 'Textos de la zona; por defecto se arman con `accept` y `maxSize`.'],
  ['error / helperText', 'boolean / string', 'Muestra un mensaje de error propio de la pantalla sobre la zona.'],
  ['disabled', 'boolean', 'Deshabilita la zona y el botón de quitar.'],
  ['id / className', 'string', 'Id del input y clase extra para el contenedor.'],
];

const RESOURCES = [
  { type: 'Referencia', label: 'File upload — eBay Playbook', href: 'https://playbook.ebay.com/design-system/patterns/file-upload', status: 'Disponible' },
  { type: 'Implementación', label: 'Ver en GitHub', href: 'https://github.com/soyflorenciaceresa/pharo-design-system/blob/main/lib/components/FileUpload/FileUpload.jsx', status: 'Disponible' },
];

// Las secciones sin información (buenas prácticas) quedan solo con el título.
const SPEC_SECTIONS = ['Anatomía', 'Estados', 'Comportamiento', 'Buenas prácticas', 'Tokens', 'Componentes relacionados'];
// Secciones que todavía no están documentadas: muestran un aviso en lugar de quedar con el título solo.
const PENDING = ['Buenas prácticas'];

function A11yTab() {
  return (
    <>
      <div className="tokGroup">
        <h2>Guidelines</h2>
        <p className="typeDesc a11yText">El campo usa un <code>&lt;input type="file"&gt;</code> real, oculto a la vista pero accesible, y la zona visible es su etiqueta. Por eso funciona con teclado y con lector de pantalla como cualquier selector de archivos nativo. Arrastrar y soltar es solo una comodidad: todo se puede hacer también con el enlace "Elegir archivos".</p>
        <Interactive />
      </div>
      <div className="tokGroup">
        <h2>Interacción con teclado</h2>
        <DocGrid
          columns={[
            { key: 'a', label: 'Tecla', width: 200 },
            { key: 'b', label: 'Acción' },
          ]}
          rows={[
            { a: 'Tab', b: 'Lleva el foco a la zona (el anillo de foco la rodea) y luego al botón de quitar de cada archivo' },
            { a: 'Enter / Espacio en la zona', b: 'Abre el selector de archivos del sistema' },
            { a: 'Enter / Espacio en quitar', b: 'Quita el archivo o cancela su carga; si no queda ninguno, el foco vuelve a la zona' },
          ]}
        />
      </div>
      <div className="tokGroup">
        <h2>Etiquetado y avisos</h2>
        <ul className="typeList">
          <li>Los errores de validación se muestran en un Alert de error arriba de la zona, que se anuncia de inmediato (<code>role="alert"</code>) y queda asociado al input.</li>
          <li>Cada archivo es un elemento de una lista con nombre ("Archivos elegidos").</li>
          <li>El botón de quitar es un Button de solo ícono con nombre accesible que incluye el archivo ("Quitar logo.png") o "Cancelar la carga de" si está subiendo.</li>
          <li>El indicador de carga tiene un texto oculto ("Subiendo logo.png") y no se anuncia como región en vivo, para no saturar cuando hay varios archivos.</li>
        </ul>
      </div>
      <div className="tokGroup">
        <h2>Pendientes</h2>
        <ul className="typeList">
          <li>Anunciar en voz baja cuántos archivos se agregaron al elegirlos o soltarlos.</li>
          <li>Si se agrega más de una acción por archivo (por ejemplo quitar y renombrar), usar un menú con teclado, como en la referencia de eBay.</li>
        </ul>
      </div>
    </>
  );
}

export default function FileUploadPage() {
  const [tab, setTab] = useState('spec');
  return (
    <section className="tokSection docPage">
      <h1>File upload</h1>
      <Tabs items={TABS} value={tab} onChange={setTab} />
      <div style={{ marginTop: 'var(--spacing-lg)' }} data-panel={tab}>
        {tab === 'spec' && (
          <>
            <div className="tokGroup">
              <h2>Descripción</h2>
              <p className="typeDesc a11yText">{DESCRIPTION}</p>
              <div className="demo demoHero demoHeroTall"><Interactive /></div>
            </div>
            {SPEC_SECTIONS.map((t) => (
              <div key={t} className="tokGroup">
                <h2>{t}</h2>
                {PENDING.includes(t) && <Pending />}
                {t === 'Anatomía' && (
                  <>
                    <h3 className="bpTitle bpTitleNext">Zona para elegir o soltar</h3>
                    <ZoneAnatomy />
                    <h3 className="bpTitle bpTitleNext">Archivo de la lista</h3>
                    <ItemAnatomy />
                  </>
                )}
                {t === 'Estados' && <NumberedBox items={STATES} />}
                {t === 'Comportamiento' && (
                  <>
                    {BEHAVIOR.map((b) => (
                      <div key={b.title}>
                        <h3 className="bpTitle bpTitleNext">{b.title}</h3>
                        <p className="typeDesc a11yText">{b.text}</p>
                        <div className={b.demos.length > 1 ? 'fuPair' : undefined}>
                          {b.demos.map((d) => (
                            <div key={d.caption}>
                              <div className="demo demoHero demoHeroTall">{d.node}</div>
                              <p className="fuCaption">{d.caption}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </>
                )}
                {t === 'Tokens' && <TokensGrid />}
                {t === 'Componentes relacionados' && (
                  <ul className="typeList">
                    <li><a className="statusLink" href="#/components/alert/overview">Alert</a> — muestra los errores de validación sobre la zona (tipo error, sin botón de cerrar).</li>
                    <li><a className="statusLink" href="#/components/button/overview">Button</a> — el botón de quitar o cancelar cada archivo (terciario, solo ícono).</li>
                  </ul>
                )}
              </div>
            ))}
          </>
        )}
        {tab === 'accessibility' && <A11yTab />}
        {tab === 'develop' && (
          <>
            <div className="tokGroup">
              <h2>Props</h2>
              <DocGrid
                columns={[
                  { key: 'a', label: 'Prop', width: 280, render: (r) => <code className="tokName">{r.a}</code> },
                  { key: 'b', label: 'Tipo', width: 280 },
                  { key: 'c', label: 'Descripción' },
                ]}
                rows={PROPS.map(([a, b, c]) => ({ a, b, c }))}
              />
            </div>
            <div className="tokGroup">
              <h2>Textos por defecto</h2>
              <p className="typeDesc a11yText">El título, la descripción y el enlace de la zona se arman con `accept` y `maxSize` (por ejemplo "Arrastrá y soltá un archivo", "Hasta 10 MB por archivo. Admite imágenes o PDF." y "Elegir archivo"). Se reemplazan con `heading`, `description` y `browseLabel`.</p>
            </div>
            <div className="tokGroup">
              <h2>Todavía no existe</h2>
              <p className="typeDesc a11yText">Vista previa de los archivos, subida real y un botón de agregar en formato compacto para pantallas muy angostas.</p>
            </div>
            <div className="tokGroup">
              <h2>Resources</h2>
              <ResourcesGrid rows={RESOURCES} />
            </div>
          </>
        )}
      </div>
    </section>
  );
}
