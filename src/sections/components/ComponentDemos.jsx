import { useEffect, useState } from 'react';
import Button from '@kit/components/Button/Button.jsx';
import IconButton from '@kit/components/IconButton/IconButton.jsx';
import Spinner from '@kit/components/Spinner/Spinner.jsx';
import RadioGroup from '@kit/components/Radio/Radio.jsx';
import Switch from '@kit/components/Switch/Switch.jsx';
import SegmentedControl from '@kit/components/SegmentedControl/SegmentedControl.jsx';
import Chip from '@kit/components/Chip/Chip.jsx';
import Avatar, { AvatarGroup } from '@kit/components/Avatar/Avatar.jsx';
import Progress from '@kit/components/Progress/Progress.jsx';
import Skeleton from '@kit/components/Skeleton/Skeleton.jsx';
import Tooltip from '@kit/components/Tooltip/Tooltip.jsx';
import Popover from '@kit/components/Popover/Popover.jsx';
import Menu from '@kit/components/Menu/Menu.jsx';
import Stepper from '@kit/components/Stepper/Stepper.jsx';
import Tabs from '@kit/components/Tabs/Tabs.jsx';
import ButtonGroup from '@kit/components/ButtonGroup/ButtonGroup.jsx';
import TextField from '@kit/components/Input/TextField/TextField.jsx';
import PasswordField from '@kit/components/Input/PasswordField/PasswordField.jsx';
import NumericField, { CurrencyField, PercentField, QuantityField } from '@kit/components/Input/NumericField/NumericField.jsx';
import MaskedField from '@kit/components/Input/MaskedField/MaskedField.jsx';
import MultiSelect from '@kit/components/Input/MultiSelect/MultiSelect.jsx';
import Autocomplete from '@kit/components/Input/Autocomplete/Autocomplete.jsx';
import TimePicker from '@kit/components/Input/TimePicker/TimePicker.jsx';
import DateTimePicker from '@kit/components/Input/DateTimePicker/DateTimePicker.jsx';
import { MonthPicker, YearPicker } from '@kit/components/Input/PeriodPicker/PeriodPicker.jsx';
import DateRangePicker from '@kit/components/Input/DateRangePicker/DateRangePicker.jsx';
import Pagination from '@kit/components/Pagination/Pagination.jsx';
import Drawer from '@kit/components/Drawer/Drawer.jsx';
import Lookup from '@kit/components/Lookup/Lookup.jsx';
import { Toast, useToast } from '@kit/components/Toast/Toast.jsx';
import ConfirmDialog from '@kit/components/ConfirmDialog/ConfirmDialog.jsx';
import ContextMenu from '@kit/components/ContextMenu/ContextMenu.jsx';
import CommandMenu, { useCommandShortcut } from '@kit/components/CommandMenu/CommandMenu.jsx';
import ModuleSelector from '@kit/components/ModuleSelector/ModuleSelector.jsx';
import UserProfileMenu from '@kit/components/UserProfileMenu/UserProfileMenu.jsx';
import DataGrid from '@kit/components/DataGrid/DataGrid.jsx';
import Form from '@kit/components/Form/Form.jsx';
import FormRow from '@kit/components/FormRow/FormRow.jsx';
import FormField from '@kit/components/FormField/FormField.jsx';
import FormActions from '@kit/components/FormActions/FormActions.jsx';
import RepeaterFields from '@kit/components/RepeaterFields/RepeaterFields.jsx';
import DescriptionList from '@kit/components/DescriptionList/DescriptionList.jsx';
import EmptyState from '@kit/components/EmptyState/EmptyState.jsx';
import Badge from '@kit/components/Badge/Badge.jsx';
import DataCard from '@kit/components/DataCard/DataCard.jsx';
import TrendIndicator from '@kit/components/TrendIndicator/TrendIndicator.jsx';
import ChartContainer, { BarChart, LineChart, PieChart } from '@kit/components/Charts/Charts.jsx';
import AttachmentList from '@kit/components/AttachmentList/AttachmentList.jsx';
import DocumentCard from '@kit/components/DocumentCard/DocumentCard.jsx';
import ImageUpload from '@kit/components/ImageUpload/ImageUpload.jsx';
import FilePreview from '@kit/components/FilePreview/FilePreview.jsx';
import DynamicFields, { validateFields } from '@kit/components/DynamicFields/DynamicFields.jsx';
import Textarea from '@kit/components/Input/Textarea/Textarea.jsx';
import Dropdown from '@kit/components/Input/Dropdown/Dropdown.jsx';
import SearchBar from '@kit/components/SearchBar/SearchBar.jsx';
import SearchResults from '@kit/components/SearchResults/SearchResults.jsx';
import FilterBar, { countActiveFilters } from '@kit/components/FilterBar/FilterBar.jsx';
import FilterBuilder, { evaluateRules } from '@kit/components/FilterBuilder/FilterBuilder.jsx';
import SavedFilters from '@kit/components/SavedFilters/SavedFilters.jsx';
import ProcessStatus, { PROCESS_STATUS } from '@kit/components/ProcessStatus/ProcessStatus.jsx';
import ProcessTimeline from '@kit/components/ProcessTimeline/ProcessTimeline.jsx';
import StatusTracker from '@kit/components/StatusTracker/StatusTracker.jsx';
import WorkflowCard from '@kit/components/WorkflowCard/WorkflowCard.jsx';
import ActivityLog from '@kit/components/ActivityLog/ActivityLog.jsx';
import TaskAssignment from '@kit/components/TaskAssignment/TaskAssignment.jsx';
import ApprovalFlow from '@kit/components/ApprovalFlow/ApprovalFlow.jsx';
import SectionHeader from '@kit/components/SectionHeader/SectionHeader.jsx';
import CollapsiblePanel from '@kit/components/CollapsiblePanel/CollapsiblePanel.jsx';
import ExpandableDetail from '@kit/components/ExpandableDetail/ExpandableDetail.jsx';
import CardGroup from '@kit/components/CardGroup/CardGroup.jsx';
import DetailPanel from '@kit/components/DetailPanel/DetailPanel.jsx';
import SplitView from '@kit/components/SplitView/SplitView.jsx';
import MasterDetail from '@kit/components/MasterDetail/MasterDetail.jsx';

const row = { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 16 };
const card = { border: '1px solid var(--color-border-default)', borderRadius: 12, padding: 24, margin: '16px 0 32px', background: 'var(--color-surface-default)' };
const note = { color: 'var(--color-text-secondary)', fontSize: 14, margin: '4px 0 0' };

function Block({ title, children, text }) {
  return (
    <section>
      <h2 style={{ marginBottom: 0 }}>{title}</h2>
      {text && <p style={note}>{text}</p>}
      <div style={card}>{children}</div>
    </section>
  );
}

const BUQUES = [
  { id: 1, codigo: 'BQ-001', nombre: 'Estrella del Sur', puerto: 'Rosario', eslora: 189.5, estado: 'Activo', agente: 'Marítima Río' },
  { id: 2, codigo: 'BQ-002', nombre: 'Puerto Norte I', puerto: 'Zárate', eslora: 142, estado: 'Activo', agente: 'Agencia Delta' },
  { id: 3, codigo: 'BQ-003', nombre: 'Andina Cargo', puerto: 'Bahía Blanca', eslora: 210.25, estado: 'Inactivo', agente: 'Marítima Río' },
  { id: 4, codigo: 'BQ-004', nombre: 'Río de la Plata', puerto: 'Rosario', eslora: 98, estado: 'Activo', agente: 'Agencia Delta' },
  { id: 5, codigo: 'BQ-005', nombre: 'Cruz del Atlántico', puerto: 'San Lorenzo', eslora: 175.8, estado: 'Inactivo', agente: 'Norte Agencia' },
];
const MESES = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago'];
const OPS = MESES.map((label, i) => ({ label, descarga: 120 + ((i * 37) % 80), carga: 90 + ((i * 53) % 90), demoras: 20 + ((i * 17) % 25) }));
const CARGA = [{ label: 'Granos', value: 540 }, { label: 'Contenedores', value: 310 }, { label: 'Líquidos', value: 180 }, { label: 'Otros', value: 70 }];
const FIELDS = [
  { name: 'tipo', type: 'select', label: 'Tipo de operación', required: true, options: [{ value: 'carga', label: 'Carga' }, { value: 'descarga', label: 'Descarga' }, { value: 'transbordo', label: 'Transbordo' }] },
  { name: 'buque', type: 'text', label: 'Buque', required: true },
  { name: 'toneladas', type: 'number', label: 'Toneladas', suffix: 'tn', decimals: 1, visibleWhen: (v) => v.tipo === 'carga' || v.tipo === 'descarga', validate: (x) => (Number(x) > 50000 ? 'Supera la capacidad del muelle' : undefined) },
  { name: 'destino', type: 'text', label: 'Puerto de destino', visibleWhen: (v) => v.tipo === 'carga' },
  { name: 'transbordo', type: 'text', label: 'Buque receptor', required: true, visibleWhen: (v) => v.tipo === 'transbordo', helperText: 'Solo para transbordos' },
  { name: 'urgente', type: 'checkbox', label: 'Operación urgente' },
  { name: 'motivo', type: 'textarea', label: 'Motivo de la urgencia', span: 2, required: true, visibleWhen: (v) => v.urgente },
];
const ESTADOS = [{ value: 'Activo', label: 'Activo' }, { value: 'Inactivo', label: 'Inactivo' }];
const PUERTO_OPTS = ['Rosario', 'Zárate', 'Bahía Blanca', 'San Lorenzo'].map((v) => ({ value: v, label: v }));
const FILTERS = [
  { key: 'estado', label: 'Estado', type: 'select', options: ESTADOS },
  { key: 'puerto', label: 'Puerto', type: 'multiselect', options: PUERTO_OPTS },
  { key: 'nombre', label: 'Denominación', type: 'text' },
];
const BUILDER_FIELDS = [
  { key: 'nombre', label: 'Denominación', type: 'text' },
  { key: 'eslora', label: 'Eslora (m)', type: 'number' },
  { key: 'puerto', label: 'Puerto', type: 'select', options: PUERTO_OPTS },
  { key: 'estado', label: 'Estado', type: 'select', options: ESTADOS },
];
const applyFilters = (rows, f) => rows.filter((r) => (!f.estado || r.estado === f.estado) && (!f.puerto?.length || f.puerto.includes(r.puerto)) && (!f.nombre || r.nombre.toLowerCase().includes(f.nombre.toLowerCase())));
const SUGGEST = [{ label: 'Estrella del Sur', description: 'Buque · BQ-001', icon: 'icon-buques' }, { label: 'Estación Zárate', description: 'Puerto', icon: 'bi-box-seam' }, { label: 'Estibadores', description: 'Proveedor', icon: 'bi-person' }];
const RESULTS = [
  { id: 1, type: 'Buques', title: 'Estrella del Sur', description: 'Buque de carga general, bandera argentina', meta: 'BQ-001', icon: 'icon-buques' },
  { id: 2, type: 'Buques', title: 'Estrella Polar', description: 'Buque granelero en el muelle 4', meta: 'BQ-014', icon: 'icon-buques' },
  { id: 3, type: 'Clientes', title: 'Estrella Agro S.A.', description: 'Cliente · CUIT 30-71234567-8', icon: 'icon-clientes' },
  { id: 4, type: 'Operaciones', title: 'Descarga de maíz', description: 'Operación OP-2041 en la estrella del muelle sur', meta: '12/12/2026' },
];
const PEOPLE = [{ id: 'u1', name: 'Carlos Mendez', role: 'Supervisor de muelle' }, { id: 'u2', name: 'Laura Pérez', role: 'Operaciones' }, { id: 'u3', name: 'Ana Gómez', role: 'Administración' }, { id: 'u4', name: 'Diego Ruiz', role: 'Aduana' }];
const STAGES = [{ id: 'sol', label: 'Solicitud' }, { id: 'rev', label: 'Revisión' }, { id: 'apr', label: 'Aprobación' }, { id: 'eje', label: 'Ejecución' }];
const TL = [
  { id: 1, title: 'Solicitud creada', date: '10/12/2026 09:12', user: 'Laura Pérez', status: 'completed', description: 'Se cargó el pedido de giro del buque.' },
  { id: 2, title: 'Revisión documental', date: '10/12/2026 15:40', user: 'Diego Ruiz', status: 'completed' },
  { id: 3, title: 'Aprobación de Prefectura', date: '11/12/2026', user: 'Prefectura', status: 'in-progress', description: 'A la espera de la firma.' },
  { id: 4, title: 'Ejecución del giro', status: 'pending' },
];
const today = new Date(); const iso = (d, h, m) => { const x = new Date(d); x.setHours(h, m, 0, 0); return x.toISOString(); };
const LOG = [
  { id: 1, user: 'Laura Pérez', description: 'cambió el estado de la operación', timestamp: iso(today, 14, 20), icon: 'icon-edit', changes: [{ field: 'Estado', from: 'Borrador', to: 'Enviada' }, { field: 'Muelle', from: '', to: 'Muelle 4' }] },
  { id: 2, user: 'Carlos Mendez', description: 'adjuntó el manifiesto de carga', timestamp: iso(today, 10, 5), icon: 'bi-paperclip' },
  { id: 3, user: 'Ana Gómez', description: 'creó la operación OP-2041', timestamp: iso(new Date(Date.now() - 86400000), 17, 45), icon: 'icon-plus' },
  { id: 4, user: 'Diego Ruiz', description: 'aprobó la liberación aduanera', timestamp: iso(new Date(Date.now() - 4 * 86400000), 9, 30), icon: 'bi-check-lg' },
];
const STEPS0 = [
  { id: 's1', title: 'Supervisor de muelle', mode: 'any', approvers: [{ id: 'u1', name: 'Carlos Mendez', role: 'Supervisor', status: 'approved', date: '11/12 10:02', comment: 'Todo en orden' }, { id: 'u2', name: 'Laura Pérez', status: 'pending' }] },
  { id: 's2', title: 'Administración y Aduana', mode: 'all', approvers: [{ id: 'u3', name: 'Ana Gómez', role: 'Administración', status: 'approved', date: '11/12 12:30' }, { id: 'u4', name: 'Diego Ruiz', role: 'Aduana', status: 'pending' }] },
  { id: 's3', title: 'Gerencia', mode: 'any', approvers: [{ id: 'u5', name: 'Marta Sosa', role: 'Gerente', status: 'pending' }] },
];
const PUERTOS = ['Rosario', 'Buenos Aires', 'Bahía Blanca', 'San Lorenzo', 'Necochea', 'Zárate'].map((l, i) => ({ value: String(i), label: l }));
const MODULES = [
  { id: 'ports', title: 'Ports', icon: 'app-window', accent: 'blue' },
  { id: 'billing', title: 'Billing', icon: 'app-window', accent: 'green' },
  { id: 'grains', title: 'Grains', icon: 'app-window', accent: 'amber' },
];

const STEPS = [
  { id: 'ctx', label: 'Contexto', description: 'Movimiento y carga' },
  { id: 'data', label: 'Datos' },
  { id: 'conf', label: 'Confirmación' },
];

// Una página de demo por componente (el sidebar apunta a `only="<clave>"`). Sin frame de Figma.
function Demo({ title, text, children }) {
  return (
    <section>
      <h1>{title}</h1>
      <p style={note}>{text ? text + ' ' : ''}Sin frame de Figma — propuesta a validar con diseño. API y decisiones en el CLAUDE.md del design system.</p>
      <div style={card}>{children}</div>
    </section>
  );
}


// Operaciones de ejemplo para el DataGrid en modo servidor: un "servidor" falso que filtra, ordena y pagina con demora.
const PUERTOS_OP = ['Rosario', 'Zárate', 'San Lorenzo', 'Bahía Blanca'];
const OPERACIONES = Array.from({ length: 240 }, (_, i) => ({
  id: i + 1, codigo: `OP-${String(i + 1).padStart(4, '0')}`, buque: BUQUES[i % BUQUES.length].nombre,
  puerto: PUERTOS_OP[(i * 7) % 4], toneladas: 800 + ((i * 373) % 4200), estado: i % 5 === 0 ? 'Demorada' : 'En curso',
}));
function fakeServer({ page, pageSize, sort, search, filters }) {
  return new Promise((resolve) => setTimeout(() => {
    let r = OPERACIONES.filter((o) => (!search || `${o.codigo} ${o.buque} ${o.puerto}`.toLowerCase().includes(search.toLowerCase())) && Object.entries(filters).every(([k, v]) => String(o[k]) === v));
    if (sort) r = [...r].sort((a, b) => (typeof a[sort.key] === 'number' ? a[sort.key] - b[sort.key] : String(a[sort.key]).localeCompare(String(b[sort.key]))) * (sort.direction === 'desc' ? -1 : 1));
    resolve({ total: r.length, rows: r.slice((page - 1) * pageSize, page * pageSize), totals: { toneladas: r.reduce((n, o) => n + o.toneladas, 0) } });
  }, 600));
}
const OP_COLUMNS = [
  { key: 'codigo', label: 'Operación', width: 120, sortable: true }, { key: 'buque', label: 'Buque', sortable: true },
  { key: 'puerto', label: 'Puerto', sortable: true, filterable: true, filterOptions: PUERTOS_OP.map((v) => ({ value: v, label: v })) },
  { key: 'toneladas', label: 'Toneladas', align: 'right', sortable: true }, { key: 'estado', label: 'Estado' },
];
function ServerGridDemo() {
  const toast = useToast();
  const [data, setData] = useState({ rows: [], total: 0, totals: {} });
  const [busy, setBusy] = useState(true);
  const [requests, setRequests] = useState(0);
  const load = (q) => { setBusy(true); setRequests((n) => n + 1); fakeServer(q).then((d) => { setData(d); setBusy(false); }); };
  useEffect(() => { load({ page: 1, pageSize: 10, sort: null, search: '', filters: {} }); }, []);
  return (
    <div style={{ display: 'grid', gap: 8, minWidth: 0 }}>
      <div style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>Pedidos al servidor falso: {requests}. Cada cambio de página, orden, filtro, búsqueda o tamaño dispara exactamente uno.</div>
      <DataGrid ariaLabel="Operaciones (servidor)" serverSide rows={data.rows} totalRows={data.total} loading={busy} loadingRows={4}
        columns={OP_COLUMNS} pageSize={10} pageSizeOptions={[10, 25, 50]} onQueryChange={load}
        totals={data.totals} totalsLabel="Total (todas las páginas)" searchPlaceholder="Buscar operación, buque o puerto"
        exportable={{ formats: [{ id: 'csv', label: 'CSV' }, { id: 'xlsx', label: 'Excel (.xlsx)' }], filename: 'operaciones',
          onExport: async (format) => { toast.info(`Preparando ${format.toUpperCase()}…`, { id: 'exp', duration: 0, closable: false }); await new Promise((r) => setTimeout(r, 1200)); toast.success(`Exportación ${format.toUpperCase()} lista (${data.total} filas)`, { id: 'exp' }); } }} />
    </div>
  );
}

const PRODUCTOS = [
  { code: 'SOJ', label: 'Soja', familia: 'Oleaginosas' }, { code: 'MAI', label: 'Maíz', familia: 'Cereales' },
  { code: 'TRI', label: 'Trigo', familia: 'Cereales' }, { code: 'GIR', label: 'Girasol', familia: 'Oleaginosas' },
  { code: 'CEB', label: 'Cebada', familia: 'Cereales' }, { code: 'SOR', label: 'Sorgo', familia: 'Cereales' },
  { code: 'HAR', label: 'Harina de soja', familia: 'Subproductos' }, { code: 'ACE', label: 'Aceite de girasol', familia: 'Subproductos' },
];

export default function ComponentDemos({ only }) {
  const [prod, setProd] = useState('MAI');
  const [prod2, setProd2] = useState(null);
  const toast = useToast();
  const [loading, setLoading] = useState(false);
  const [radio, setRadio] = useState('camion');
  const [on, setOn] = useState(true);
  const [seg, setSeg] = useState('lista');
  const [chip, setChip] = useState(true);
  const [chips, setChips] = useState(['Granos', 'Rosario']);
  const [pop, setPop] = useState(false);
  const [tab, setTab] = useState('a');
  const [tabV, setTabV] = useState('a');
  const [pwd, setPwd] = useState('');
  const [monto, setMonto] = useState(1234.5);
  const [pct, setPct] = useState(21);
  const [qty, setQty] = useState(3);
  const [num, setNum] = useState('');
  const [cuit, setCuit] = useState('');
  const [multi, setMulti] = useState(['0', '3']);
  const [auto, setAuto] = useState('');
  const [time, setTime] = useState('09:30');
  const [dt, setDt] = useState('');
  const [month, setMonth] = useState('2026-03');
  const [year, setYear] = useState('');
  const [range, setRange] = useState({ start: '', end: '' });
  const [pg, setPg] = useState(1);
  const [size, setSize] = useState(10);
  const [drawer, setDrawer] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [busy, setBusy] = useState(false);
  const [cmd, setCmd] = useState(false);
  const [mod, setMod] = useState('ports');
  const [buques, setBuques] = useState(BUQUES);
  const [gridLoading, setGridLoading] = useState(false);
  const [name, setName] = useState('');
  const [tel, setTel] = useState([{ id: 1, tipo: 'Oficina', numero: '+54 341 555 0101' }]);
  const [formOpen, setFormOpen] = useState(true);
  const [gridRows, setGridRows] = useState(BUQUES);
  const [picked, setPicked] = useState([]);
  const [chartState, setChartState] = useState('default');
  const [img, setImg] = useState(null);
  const [files, setFiles] = useState([
    { id: 1, name: 'Manifiesto de carga.pdf', size: 482000, type: 'application/pdf', url: '' },
    { id: 2, name: 'Planilla de pesaje.xlsx', size: 91000 },
    { id: 3, name: 'Foto del casco.jpg', size: 2400000, type: 'image/jpeg' },
    { id: 4, name: 'Certificado.pdf', status: 'uploading', progress: 62 },
    { id: 5, name: 'Informe_final.docx', status: 'error', error: 'El archivo supera los 10 MB.' },
  ]);
  const [preview, setPreview] = useState(null);
  const [dyn, setDyn] = useState({ tipo: 'carga', buque: '', urgente: false });
  const [dynErr, setDynErr] = useState({});
  const [st, setSt] = useState('');
  const [q, setQ] = useState('');
  const [fb, setFb] = useState({});
  const [fbManual, setFbManual] = useState({ estado: 'Activo' });
  const [builder, setBuilder] = useState({ match: 'all', rules: [{ id: 'r1', field: 'eslora', operator: 'gt', value: '100' }] });
  const [applied, setApplied] = useState(builder);
  const [saved, setSaved] = useState([{ id: 'v1', name: 'Activos de Rosario', description: 'Estado: Activo · Puerto: Rosario' }]);
  const [savedMap, setSavedMap] = useState({ v1: { estado: 'Activo', puerto: ['Rosario'] } });
  const [savedActive, setSavedActive] = useState(null);
  const [sf, setSf] = useState({});
  const [assignee, setAssignee] = useState('u1');
  const [team, setTeam] = useState(['u2', 'u3']);
  const [steps, setSteps] = useState(STEPS0);
  const [mdSel, setMdSel] = useState('b1');
  const [side, setSide] = useState(true);
  const [panelOpen, setPanelOpen] = useState(true);
  useCommandShortcut(() => setCmd(true));
  const TAB_ITEMS = [{ id: 'a', label: 'General' }, { id: 'b', label: 'Documentos' }, { id: 'c', label: 'Historial' }, { id: 'd', label: 'Bloqueada', disabled: true }];
  const grid = (min) => ({ display: 'grid', gap: 16, gridTemplateColumns: `repeat(auto-fit, minmax(${min}px, 1fr))` });

  const PAGES = {
    search: () => (
      <Demo title="Search bar y Search results" text="SearchBar con sugerencias (↑ ↓ Enter Esc), spinner y borrar; SearchResults con resaltado, agrupado por tipo, carga y vacío.">
        <div style={{ display: 'grid', gap: 24, gridTemplateColumns: 'minmax(0, 1fr)' }}>
          <SearchBar value={q} onChange={setQ} onSearch={() => {}} suggestionsTitle={q ? undefined : 'Búsquedas recientes'} suggestions={SUGGEST.filter((x) => x.label.toLowerCase().includes(q.toLowerCase()))} placeholder="Buscar buques, clientes u operaciones…" />
          <div style={row}><SearchBar size="sm" placeholder="Tamaño sm" /><SearchBar loading value="rosa" onChange={() => {}} placeholder="Cargando" /><SearchBar disabled placeholder="Deshabilitado" /></div>
          <SearchResults results={q ? RESULTS.filter((r) => `${r.title} ${r.description}`.toLowerCase().includes(q.toLowerCase())) : RESULTS} query={q} groupBy="type" onSelect={() => {}} />
          <SearchResults results={[]} query="xyz" />
          <SearchResults results={[]} loading />
        </div>
      </Demo>
    ),
    'filter-bar': () => (
      <Demo title="Filter bar" text="layout inline | expanded, mode instant | manual (Aplicar / Limpiar), chips de filtros aplicados y contador.">
        <div style={{ display: 'grid', gap: 32, gridTemplateColumns: 'minmax(0, 1fr)' }}>
          <div><p style={note}>Inline + instant, con búsqueda y guardar filtro.</p>
            <FilterBar filters={FILTERS} value={fb} onChange={setFb} startSlot={<SearchBar size="sm" placeholder="Buscar buques…" />} onSave={() => {}} />
            <p style={note}>{applyFilters(BUQUES, fb).length} de {BUQUES.length} buques · {countActiveFilters(fb)} filtros</p></div>
          <div><p style={note}>Expanded + manual (los cambios se aplican con el botón).</p>
            <FilterBar filters={FILTERS} layout="expanded" mode="manual" value={fbManual} onChange={setFbManual} />
            <p style={note}>Aplicado: {JSON.stringify(fbManual)}</p></div>
        </div>
      </Demo>
    ),
    'filter-builder': () => (
      <Demo title="Filter builder" text="Reglas campo · operador · valor combinadas con Todas / Alguna. evaluateRules aplica las reglas a las filas.">
        <div style={{ display: 'grid', gap: 16, gridTemplateColumns: 'minmax(0, 1fr)' }}>
          <FilterBuilder fields={BUILDER_FIELDS} value={builder} onChange={setBuilder} onApply={setApplied} onClear={() => setApplied({ match: 'all', rules: [] })} />
          <DataGrid ariaLabel="Resultado" searchable={false} rows={BUQUES.filter((r) => evaluateRules(r, applied, BUILDER_FIELDS))} columns={[{ key: 'codigo', label: 'Código', width: 110 }, { key: 'nombre', label: 'Denominación' }, { key: 'puerto', label: 'Puerto' }, { key: 'eslora', label: 'Eslora (m)', align: 'right' }, { key: 'estado', label: 'Estado' }]} />
        </div>
      </Demo>
    ),
    'saved-filters': () => (
      <Demo title="Saved filters" text="Guardar el filtro actual con un nombre, aplicarlo con un clic y eliminarlo. Integrado con FilterBar.">
        <div style={{ display: 'grid', gap: 16, gridTemplateColumns: 'minmax(0, 1fr)' }}>
          <div style={row}>
            <SavedFilters filters={saved} activeId={savedActive} canSave={countActiveFilters(sf) > 0}
              onSelect={(id) => { setSavedActive(id); setSf(id ? savedMap[id] : {}); }}
              onSave={(name) => { const id = `v${Date.now()}`; setSaved((l) => [...l, { id, name }]); setSavedMap((m) => ({ ...m, [id]: sf })); setSavedActive(id); }}
              onDelete={(id) => { setSaved((l) => l.filter((x) => x.id !== id)); if (savedActive === id) setSavedActive(null); }} />
          </div>
          <FilterBar filters={FILTERS} value={sf} onChange={(v) => { setSf(v); setSavedActive(null); }} />
          <p style={note}>{applyFilters(BUQUES, sf).map((b) => b.nombre).join(', ') || 'Sin coincidencias'}</p>
        </div>
      </Demo>
    ),
    'process-status': () => (
      <Demo title="Process status, Status tracker y Process timeline" text="Estados pending, in-progress, completed, rejected y cancelled; timeline vertical y horizontal.">
        <div style={{ display: 'grid', gap: 28, gridTemplateColumns: 'minmax(0, 1fr)' }}>
          <div style={row}>{Object.keys(PROCESS_STATUS).map((k) => <ProcessStatus key={k} status={k} />)}</div>
          <StatusTracker stages={STAGES} current="apr" />
          <StatusTracker stages={STAGES} current="rev" status="rejected" />
          <StatusTracker stages={STAGES} current="eje" status="completed" showLabels={false} />
          <ProcessTimeline items={TL} />
          <ProcessTimeline items={TL} orientation="horizontal" />
        </div>
      </Demo>
    ),
    'workflow-card': () => (
      <Demo title="Workflow card" text="Tarjeta de un trámite: referencia, recorrido, responsable, vencimiento y acciones.">
        <CardGroup title="Giros en curso" description="Solicitudes de giro de buque" minCardWidth={320}>
          <WorkflowCard reference="GB-0412" title="Giro MV Estrella del Sur" stages={STAGES} current="apr" assignee={{ name: 'Carlos Mendez' }} dueDate="14/12/2026" onOpen={() => {}} actions={<><Button variant="secondary" size="sm">Reasignar</Button><Button size="sm">Abrir</Button></>} />
          <WorkflowCard reference="GB-0413" title="Giro Andina Cargo" stages={STAGES} current="rev" status="rejected" assignee={{ name: 'Laura Pérez' }} dueDate="09/12/2026" overdue />
          <WorkflowCard reference="GB-0409" title="Giro Río de la Plata" stages={STAGES} current="eje" status="completed" assignee={{ name: 'Diego Ruiz' }} dueDate="05/12/2026" selected />
        </CardGroup>
      </Demo>
    ),
    'activity-log': () => (
      <Demo title="Activity log" text="Agrupado por día, con avatar o con ícono, y modo auditoría (Ver cambios). maxItems + Ver más.">
        <div style={{ display: 'grid', gap: 32, gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))' }}>
          <ActivityLog entries={LOG} />
          <ActivityLog entries={LOG} showIcons maxItems={2} />
          <ActivityLog entries={[]} />
        </div>
      </Demo>
    ),
    'task-assignment': () => (
      <Demo title="Task assignment" text="Selector de responsable: simple (con Quitar), múltiple y solo lectura.">
        <div style={row}>
          <TaskAssignment users={PEOPLE} value={assignee} onChange={setAssignee} />
          <TaskAssignment users={PEOPLE} value={team} onChange={setTeam} multiple label="Equipo" />
          <TaskAssignment users={PEOPLE} value="u3" onChange={() => {}} readOnly label="Solo lectura" />
          <TaskAssignment users={PEOPLE} value={null} onChange={() => {}} disabled label="Deshabilitado" />
        </div>
        <p style={note}>Responsable: {assignee ?? '—'} · Equipo: {team.join(', ') || '—'}</p>
      </Demo>
    ),
    'approval-flow': () => (
      <Demo title="Approval flow y Approval actions" text="Varias etapas; 'any' alcanza con uno, 'all' deben aprobar todos. Actuás como Diego Ruiz (etapa 2).">
        <div style={{ display: 'grid', gap: 24, gridTemplateColumns: 'minmax(0, 1fr)', maxWidth: 720 }}>
          <ApprovalFlow steps={steps} currentUserId="u4"
            onApprove={(step, c) => setSteps((l) => l.map((x) => (x.id === step.id ? { ...x, approvers: x.approvers.map((a) => (a.id === 'u4' ? { ...a, status: 'approved', comment: c || undefined, date: 'ahora' } : a)) } : x)))}
            onReject={(step, c) => setSteps((l) => l.map((x) => (x.id === step.id ? { ...x, approvers: x.approvers.map((a) => (a.id === 'u4' ? { ...a, status: 'rejected', comment: c, date: 'ahora' } : a)) } : x)))} />
          <Button variant="secondary" onClick={() => setSteps(STEPS0)}>Reiniciar circuito</Button>
          <ApprovalFlow readOnly steps={[{ id: 'x', title: 'Aprobación única', mode: 'all', approvers: [{ id: 'a', name: 'Marta Sosa', status: 'approved', date: '10/12' }] }]} />
        </div>
      </Demo>
    ),
    'section-header': () => (
      <Demo title="Section header, Collapsible panel, Expandable detail y Card group" text="Organización del contenido dentro de una pantalla.">
        <div style={{ display: 'grid', gap: 28, gridTemplateColumns: 'minmax(0, 1fr)' }}>
          <SectionHeader title="Buques" description="Maestro de buques del puerto" count={5} divider actions={<Button size="sm" iconStart="bi-plus-lg">Nuevo</Button>} />
          <SectionHeader level={3} size="sm" title="Datos adicionales" />
          <CollapsiblePanel title="Filtros" summary="2 filtros aplicados" actions={<Button variant="tertiary" size="sm">Limpiar</Button>}><FilterBar filters={FILTERS} value={fb} onChange={setFb} /></CollapsiblePanel>
          <CollapsiblePanel variant="plain" title="Más información" defaultOpen><p style={note}>Variante sin borde, abierta al inicio.</p></CollapsiblePanel>
          <div style={{ maxWidth: 420 }}><ExpandableDetail lines={2}>El buque Estrella del Sur arribó a la rada de Rosario el 10 de diciembre con carga general. Hasta el momento no hay observaciones de Prefectura, aunque la inspección documental sigue pendiente y puede demorar el ingreso al muelle 4. Se recomienda confirmar la disponibilidad de amarre antes de programar la descarga y avisar al agente marítimo con anticipación.</ExpandableDetail></div>
          <CardGroup title="Indicadores" minCardWidth={200} collapsible>
            <DataCard title="Buques" value="18" /><DataCard title="Operaciones" value="42" /><DataCard title="Demoras" value="3" />
          </CardGroup>
          <CardGroup title="Vacío" emptyText="No hay tarjetas para mostrar." />
        </div>
      </Demo>
    ),
    'detail-panel': () => (
      <Demo title="Detail panel y Split view" text="Detalle en línea junto a la lista. El divisor se arrastra o se mueve con ← → (Inicio / Fin, Enter colapsa).">
        <div style={{ display: 'grid', gap: 16, gridTemplateColumns: 'minmax(0, 1fr)' }}>
          <div style={row}><Button variant="secondary" onClick={() => setSide((v) => !v)}>{side ? 'Ocultar' : 'Mostrar'} detalle</Button></div>
          <SplitView height={320} secondaryOpen={side}
            primary={<DataGrid ariaLabel="Buques" searchable={false} bordered={false} rows={BUQUES} columns={[{ key: 'codigo', label: 'Código', width: 100 }, { key: 'nombre', label: 'Denominación' }]} />}
            secondary={<DetailPanel title="Estrella del Sur" subtitle="BQ-001" onClose={() => setSide(false)} footer={<><Button variant="tertiary" size="sm">Cerrar</Button><Button size="sm">Editar</Button></>}><DescriptionList columns={1} items={[{ label: 'Puerto', value: 'Rosario' }, { label: 'Eslora', value: '189,5 m' }, { label: 'Estado', value: <Badge type="success">Activo</Badge> }]} /></DetailPanel>} />
          <SplitView orientation="vertical" height={260} defaultSize={50} primary={<p style={{ ...note, padding: 12 }}>Panel superior</p>} secondary={<p style={{ ...note, padding: 12 }}>Panel inferior</p>} />
        </div>
      </Demo>
    ),
    'master-detail': () => (
      <Demo title="Master detail" text="Lista + detalle. Con menos de 640 px de ancho muestra una sola vista a la vez, con Volver a la lista.">
        <MasterDetail listTitle="Buques" height={380} selectedId={mdSel} onSelect={setMdSel}
          items={BUQUES.map((b) => ({ id: `b${b.id}`, title: b.nombre, subtitle: b.codigo, status: <Badge type={b.estado === 'Activo' ? 'success' : 'neutral'}>{b.estado}</Badge> }))}
          renderDetail={(it) => { const b = BUQUES.find((x) => `b${x.id}` === it.id); return <DetailPanel title={b.nombre} subtitle={b.codigo}><DescriptionList columns={2} items={[{ label: 'Puerto', value: b.puerto }, { label: 'Agente', value: b.agente }, { label: 'Eslora', value: `${b.eslora} m` }, { label: 'Estado', value: b.estado }]} /></DetailPanel>; }} />
      </Demo>
    ),
    'grid-columns': () => (
      <Demo title="Data grid: columnas fijas, redimensionables, selección única y editores" text="col.fixed ('left' | 'right'), col.resizable, selectionMode='single', col.filterable y col.editor (text | number | date | select | checkbox).">
        <div style={{ display: 'grid', gap: 16, gridTemplateColumns: 'minmax(0, 1fr)' }}>
          <DataGrid
            ariaLabel="Buques con columnas fijas"
            rows={gridRows}
            rowLabel={(r) => r.nombre}
            selectable
            selectionMode="single"
            onSelectionChange={setPicked}
            searchable={false}
            actions={[{ key: 'v', icon: 'bi-eye', label: 'Visualizar', onClick: () => {} }]}
            columns={[
              { key: 'codigo', label: 'Código', width: 110, fixed: 'left' },
              { key: 'nombre', label: 'Denominación', width: 220, fixed: 'left', resizable: true, editable: true },
              { key: 'puerto', label: 'Puerto', width: 200, filterable: true, editable: true, editor: 'select', options: ['Rosario', 'Zárate', 'Bahía Blanca', 'San Lorenzo'].map((v) => ({ value: v, label: v })) },
              { key: 'eslora', label: 'Eslora (m)', width: 160, align: 'right', resizable: true, editable: true, editor: 'number' },
              { key: 'agente', label: 'Agente', width: 220, filterable: true },
              { key: 'arribo', label: 'Arribo', width: 180, editable: true, editor: 'date' },
              { key: 'activo', label: 'Activo', width: 120, fixed: 'right', editable: true, editor: 'checkbox' },
            ]}
            onCellEdit={(r, key, v) => setGridRows((l) => l.map((b) => (b.id === r.id ? { ...b, [key]: v } : b)))}
          />
          <p style={note}>Seleccionado: {picked.length ? gridRows.find((b) => b.id === picked[0])?.nombre : '—'}. Arrastrá el borde de "Denominación" o enfocalo y usá ← →.</p>
        </div>
      </Demo>
    ),
    'input-states': () => (
      <Demo title="Estados success y read-only" text="TextField (y NumericField, PasswordField, MaskedField), Textarea y Dropdown: success, readOnly, error y disabled.">
        <div style={grid(240)}>
          <TextField label="Éxito" success helperText="Código disponible" value="OP-2041" onChange={() => {}} />
          <TextField label="Solo lectura" readOnly value="Estrella del Sur" onChange={() => {}} />
          <TextField label="Error" error helperText="Campo requerido" value="" onChange={() => {}} />
          <TextField label="Deshabilitado" disabled value="No editable" onChange={() => {}} />
          <Dropdown label="Éxito" success helperText="Puerto confirmado" options={PUERTOS} value="0" onChange={() => {}} />
          <Dropdown label="Solo lectura" readOnly options={PUERTOS} value="1" onChange={() => {}} />
          <Textarea label="Éxito" success helperText="Guardado" value="Sin observaciones" onChange={() => {}} rows={2} />
          <Textarea label="Solo lectura" readOnly value="Texto que se puede seleccionar pero no editar." onChange={() => {}} rows={2} />
        </div>
      </Demo>
    ),
    'data-card': () => (
      <Demo title="Data card y Trend indicator" text="Tipos statistic, kpi, summary, information y comparison; layout vertical u horizontal; estados hover, selected y disabled.">
        <div style={{ display: 'grid', gap: 16, ...{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' } }}>
          <DataCard type="statistic" title="Buques en puerto" icon="icon-buques" value="18" trend={{ direction: 'up', value: '+3', label: 'vs. ayer' }} />
          <DataCard type="kpi" title="Toneladas operadas" description="Mes en curso" value="42.800" progress={71} target={{ label: 'Objetivo', value: '60.000 tn' }} trend={{ direction: 'up', value: '+8,1 %' }} />
          <DataCard type="comparison" title="Demora promedio" value="6,4 h" trend={{ direction: 'down', sentiment: 'positive', value: '-12 %' }} previous={{ label: 'Mes anterior', value: '7,3 h' }} />
          <DataCard type="summary" title="Resumen del turno" items={[{ label: 'Camiones atendidos', value: '214' }, { label: 'En espera', value: '12' }, { label: 'Tiempo medio', value: '38 min' }]} footer={<a href="#/components/data-card">Ver detalle</a>} />
          <DataCard type="information" title="Muelle 4" description="Operativo hasta las 22:00" icon="bi-box-seam" meta="Actualizado hace 5 min" action={<Badge type="success">Activo</Badge>} />
          <DataCard type="statistic" title="Seleccionable" value="7" onClick={() => setSt(st ? '' : 'x')} selected={Boolean(st)} />
          <DataCard type="statistic" title="Deshabilitada" value="—" disabled onClick={() => {}} />
          <DataCard layout="horizontal" type="statistic" title="Horizontal" icon="bi-clock" value="3,2 h" trend={{ direction: 'flat', value: '0 %' }} />
        </div>
        <div style={{ ...row, marginTop: 16 }}>
          <TrendIndicator direction="up" value="+4,2 %" />
          <TrendIndicator direction="down" value="-1,8 %" />
          <TrendIndicator direction="down" sentiment="positive" value="-12 % demoras" />
          <TrendIndicator direction="flat" value="0 %" label="sin cambios" />
        </div>
      </Demo>
    ),
    charts: () => (
      <Demo title="Charts" text="Bar (vertical, horizontal, apilado), Line, Area y Pie / Donut. Comparten contenedor, leyenda, tooltip y estados loading / empty.">
        <div style={{ display: 'grid', gap: 16 }}>
          <div style={row}>
            {['default', 'loading', 'empty'].map((x) => <Button key={x} size="sm" variant={chartState === x ? 'primary' : 'secondary'} onClick={() => setChartState(x)}>{x}</Button>)}
          </div>
          <div style={{ display: 'grid', gap: 16, gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))' }}>
            <BarChart title="Toneladas por mes" description="Carga y descarga" state={chartState} data={OPS} series={[{ key: 'descarga', label: 'Descarga' }, { key: 'carga', label: 'Carga' }]} showTable />
            <BarChart title="Apilado" state={chartState} stacked data={OPS} series={[{ key: 'descarga', label: 'Descarga' }, { key: 'carga', label: 'Carga' }]} />
            <BarChart title="Demoras por mes (h)" orientation="horizontal" state={chartState} showLabels data={OPS.slice(0, 5)} series={[{ key: 'demoras', label: 'Demoras' }]} height={240} />
            <LineChart title="Evolución" state={chartState} data={OPS} series={[{ key: 'descarga', label: 'Descarga' }, { key: 'carga', label: 'Carga' }]} smooth showTable />
            <LineChart title="Area chart (apilada)" area stacked state={chartState} data={OPS} series={[{ key: 'descarga', label: 'Descarga' }, { key: 'carga', label: 'Carga' }]} />
            <PieChart title="Carga por tipo" state={chartState} data={CARGA} showTable />
            <PieChart title="Donut" donut centerValue="1.100" centerLabel="toneladas" state={chartState} data={CARGA} />
          </div>
        </div>
      </Demo>
    ),
    files: () => (
      <Demo title="Archivos y documentos" text="ImageUpload, AttachmentList (subido / subiendo / error), DocumentCard y FilePreview. Para varios archivos con zona de arrastre, ver FileUpload.">
        <div style={{ display: 'grid', gap: 24 }}>
          <div style={row}>
            <ImageUpload label="Logo de la empresa" helperText="PNG o JPG, hasta 2 MB." value={img} onChange={(f, url) => setImg(url)} onRemove={() => setImg(null)} />
            <ImageUpload label="Foto (círculo)" shape="circle" size={96} />
            <ImageUpload label="Solo lectura" readOnly value={null} size={96} />
          </div>
          <AttachmentList items={files} onPreview={setPreview} onDownload={() => {}} onRemove={(it) => setFiles((l) => l.filter((f) => f.id !== it.id))} />
          <div style={{ display: 'grid', gap: 12, gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))' }}>
            <DocumentCard title="Manifiesto de carga" file={{ name: 'manifiesto.pdf' }} description="Buque Estrella del Sur" meta="PDF · 482 KB · 12/12/2026" status={<Badge type="success">Aprobado</Badge>} onOpen={() => setPreview(files[0])} actions={[{ label: 'Descargar manifiesto', icon: 'bi-download', onClick: () => {} }]} />
            <DocumentCard title="Planilla de pesaje" file={{ name: 'pesaje.xlsx' }} meta="XLSX · 91 KB" status={<Badge type="warning">Pendiente</Badge>} selected />
          </div>
          <FilePreview open={Boolean(preview)} file={preview} onClose={() => setPreview(null)} onDownload={() => {}} />
        </div>
      </Demo>
    ),
    'dynamic-fields': () => (
      <Demo title="Dynamic fields" text="Campos dirigidos por configuración: visibleWhen, disabledWhen, validate y span. validateFields solo valida los visibles.">
        <div style={{ display: 'grid', gap: 16, maxWidth: 760 }}>
          <DynamicFields fields={FIELDS} values={dyn} onChange={(v) => { setDyn(v); setDynErr({}); }} errors={dynErr} columns={2} />
          <div style={row}>
            <Button onClick={() => setDynErr(validateFields(FIELDS, dyn))}>Validar</Button>
            <span style={note}>Cambiá "Tipo de operación" o tildá "urgente": aparecen y desaparecen campos.</span>
          </div>
        </div>
      </Demo>
    ),
    'grid-advanced': () => (
      <Demo title="Data grid: filas expandibles, filtros y columnas" text="Extiende el DataGrid con renderExpanded, filters, columnsMenu, rowMenu, onCellEdit y emptyState. Todo opcional.">
        <div style={{ display: 'grid', gap: 24, gridTemplateColumns: 'minmax(0, 1fr)' }}>
          <DataGrid
            ariaLabel="Buques"
            rows={buques}
            rowLabel={(r) => r.nombre}
            selectable
            pageSize={4}
            columnsMenu
            filters={[{ key: 'estado', label: 'Estado', options: [{ value: 'Activo', label: 'Activo' }, { value: 'Inactivo', label: 'Inactivo' }] }, { key: 'puerto', label: 'Puerto', options: ['Rosario', 'Zárate', 'Bahía Blanca', 'San Lorenzo'].map((v) => ({ value: v, label: v })) }]}
            bulkActions={[{ key: 'exp', icon: 'bi-download', label: 'Exportar', onClick: () => {} }]}
            columns={[
              { key: 'codigo', label: 'Código', width: 110, sortable: true },
              { key: 'nombre', label: 'Denominación', sortable: true, editable: true },
              { key: 'puerto', label: 'Puerto' },
              { key: 'eslora', label: 'Eslora (m)', align: 'right', width: 120, sortable: true },
              { key: 'estado', label: 'Estado', render: (r) => <Badge type={r.estado === 'Activo' ? 'success' : 'neutral'}>{r.estado}</Badge> },
            ]}
            renderExpanded={(r) => <DescriptionList columns={3} items={[{ label: 'Agente marítimo', value: r.agente }, { label: 'Puerto de operación', value: r.puerto }, { label: 'Eslora', value: `${r.eslora} m` }]} />}
            rowMenu={(r) => [{ id: 'v', label: 'Visualizar', icon: 'bi-eye' }, { id: 'e', label: 'Editar', icon: 'icon-edit' }, { id: 'd', label: 'Eliminar', icon: 'icon-close', destructive: true, separatorBefore: true, onSelect: () => setBuques((l) => l.filter((b) => b.id !== r.id)) }]}
            onCellEdit={(r, key, v) => setBuques((l) => l.map((b) => (b.id === r.id ? { ...b, [key]: v } : b)))}
            emptyState={<EmptyState icon="bi-search" title="Sin resultados" description="Probá con otros filtros o limpiá la búsqueda." variant="inline" />}
          />
          <p style={note}>Doble clic en una denominación para editarla (Enter confirma, Esc cancela). El menú ⋯ de cada fila tiene Eliminar.</p>
          <div style={row}>
            <Button variant="secondary" onClick={() => { setGridLoading(true); setTimeout(() => setGridLoading(false), 1500); }}>Simular carga</Button>
            <Button variant="secondary" onClick={() => setBuques(BUQUES)}>Restaurar datos</Button>
          </div>
          <DataGrid ariaLabel="Buques cargando" columns={[{ key: 'codigo', label: 'Código' }, { key: 'nombre', label: 'Denominación' }]} rows={BUQUES} loading={gridLoading} searchable={false} density="compact" maxHeight={220} />
          <DataGrid ariaLabel="Sin datos" columns={[{ key: 'codigo', label: 'Código' }, { key: 'nombre', label: 'Denominación' }]} rows={[]} searchable={false} emptyState={<EmptyState title="Todavía no hay buques" description="Cuando cargues el primero, lo vas a ver acá." action={{ label: 'Crear buque', iconStart: 'bi-plus-lg' }} />} />
        </div>
      </Demo>
    ),
    'form-field': () => (
      <Demo title="Form field" text="Etiqueta, indicador de obligatorio, ayuda y error/éxito para controles sin label propio.">
        <div style={{ display: 'grid', gap: 20, maxWidth: 560 }}>
          <FormField label="Modo de transporte" required helperText="Elegí uno.">
            {(p) => <RadioGroup legend="Modo" value={radio} onChange={setRadio} options={[{ value: 'camion', label: 'Camión' }, { value: 'tren', label: 'Tren' }]} {...p} />}
          </FormField>
          <FormField label="Código de operación" required error={name ? undefined : 'Campo requerido'} success={name ? 'Código disponible' : undefined}>
            {(p) => <TextField label="" placeholder="OP-0000" value={name} onChange={(e) => setName(e.target.value)} {...p} />}
          </FormField>
          <FormField label="Responsable" layout="horizontal" helperText="Layout horizontal para formularios de configuración."><TextField label="" placeholder="Nombre" value="" onChange={() => {}} /></FormField>
          <FormField label="Deshabilitado" disabled><TextField label="" placeholder="No editable" disabled value="" onChange={() => {}} /></FormField>
        </div>
      </Demo>
    ),
    'form-section': () => (
      <Demo title="Form section y Form actions" text="Form con description, actions y collapsible; FormActions como pie (también sticky).">
        <div style={{ display: 'grid', gap: 16 }}>
          <Form title="Datos del buque" description="Información básica para identificar el buque en el sistema." actions={<Badge type="warning">Borrador</Badge>} collapsible defaultExpanded={formOpen}>
            <FormRow><TextField label="Código" value="" onChange={() => {}} /><TextField label="Denominación" value="" onChange={() => {}} /><TextField label="Eslora" suffix="m" value="" onChange={() => {}} /></FormRow>
          </Form>
          <Form title="Sección plegada" description="Arranca contraída." collapsible defaultExpanded={false}>
            <FormRow><TextField label="Campo" value="" onChange={() => {}} /></FormRow>
          </Form>
          <div style={{ border: '1px solid var(--color-border-default)', borderRadius: 8, overflow: 'hidden' }}>
            <FormActions hint="Cambios sin guardar"><Button variant="tertiary">Cancelar</Button><Button variant="secondary">Guardar borrador</Button><Button>Enviar</Button></FormActions>
          </div>
        </div>
      </Demo>
    ),
    repeater: () => (
      <Demo title="Repeater fields" text="Ítems repetibles con agregar, quitar y reordenar. Modo solo lectura abajo.">
        <div style={{ display: 'grid', gap: 24, maxWidth: 640 }}>
          <RepeaterFields items={tel} onChange={setTel} itemLabel="Teléfono" addLabel="Agregar teléfono" reorderable min={1} max={4}
            createItem={() => ({ id: Date.now(), tipo: '', numero: '' })}
            renderItem={(it, i, update) => (
              <FormRow columns={2}>
                <TextField label="Tipo" placeholder="Oficina, móvil…" value={it.tipo} onChange={(e) => update({ tipo: e.target.value })} />
                <TextField label="Número" placeholder="+54 …" value={it.numero} onChange={(e) => update({ numero: e.target.value })} />
              </FormRow>
            )} />
          <RepeaterFields readOnly items={[{ id: 1, tipo: 'Móvil', numero: '+54 9 341 555 0199' }]} onChange={() => {}} createItem={() => ({})} itemLabel="Teléfono"
            renderItem={(it) => <DescriptionList columns={2} items={[{ label: 'Tipo', value: it.tipo }, { label: 'Número', value: it.numero }]} />} />
          <RepeaterFields items={[]} onChange={() => {}} createItem={() => ({ id: 1 })} renderItem={() => null} emptyText="Sin contactos cargados." addLabel="Agregar contacto" />
        </div>
      </Demo>
    ),
    'description-list': () => (
      <Demo title="Description list" text="Pares etiqueta / valor para detalle y solo lectura (key-value, metadata).">
        <div style={{ display: 'grid', gap: 24 }}>
          <DescriptionList columns={3} items={[{ label: 'Código', value: 'BQ-001' }, { label: 'Denominación', value: 'Estrella del Sur' }, { label: 'Estado', value: <Badge type="success">Activo</Badge> }, { label: 'Eslora', value: '189,5 m' }, { label: 'Observaciones', value: '' }, { label: 'Agente', value: 'Marítima Río' }]} />
          <DescriptionList layout="inline" items={[{ label: 'Creado por', value: 'Carlos Mendez' }, { label: 'Última modificación', value: '12/12/2026 14:30' }]} />
        </div>
      </Demo>
    ),
    elevation: () => (
      <Demo title="Elevation" text="--elevation-1 (cards, headers sticky) · --elevation-2 (Tooltip, Popover, Menu, Dropdown) · --elevation-3 (Dialog, Drawer) + --color-overlay-scrim.">
        <div style={{ ...row, background: 'var(--color-surface-hover)', padding: 24, borderRadius: 12 }}>
          {[1, 2, 3].map((n) => (
            <div key={n} style={{ width: 120, height: 72, borderRadius: 12, background: 'var(--color-surface-default)', boxShadow: `var(--elevation-${n})`, display: 'grid', placeItems: 'center', fontSize: 14 }}>Nivel {n}</div>
          ))}
        </div>
      </Demo>
    ),
    'button-ext': () => (
      <Demo title="Button: tamaños, destructive y loading" text="Extiende el Button existente: size sm | md (default) | lg, variant destructive y prop loading.">
        <div style={row}>
          <Button size="sm">Pequeño</Button>
          <Button>Mediano</Button>
          <Button size="lg">Grande</Button>
          <Button variant="destructive" iconStart="icon-close">Eliminar</Button>
          <Button variant="secondary" size="sm">Secundario sm</Button>
          <Button loading={loading} onClick={() => { setLoading(true); setTimeout(() => setLoading(false), 2000); }}>Guardar (2 s)</Button>
          <Button variant="destructive" loading>Eliminando</Button>
        </div>
      </Demo>
    ),
    'icon-button': () => (
      <Demo title="Icon button" text="Composición de Button iconOnly; label obligatorio (aria-label + tooltip nativo).">
        <div style={row}>
          <IconButton icon="icon-edit" label="Editar" />
          <IconButton icon="icon-plus" label="Agregar" variant="primary" />
          <IconButton icon="icon-refresh" label="Recargar" variant="secondary" size="sm" />
          <IconButton icon="icon-close" label="Eliminar" variant="destructive" />
        </div>
      </Demo>
    ),
    'button-group': () => (
      <Demo title="Button group">
        <div style={{ display: 'grid', gap: 16 }}>
          <ButtonGroup><Button>Guardar</Button><Button variant="secondary">Cancelar</Button></ButtonGroup>
          <ButtonGroup attached aria-label="Vista"><Button variant="secondary">Día</Button><Button variant="secondary">Semana</Button><Button variant="secondary">Mes</Button></ButtonGroup>
        </div>
      </Demo>
    ),
    radio: () => (
      <Demo title="Radio">
        <RadioGroup legend="Modo de transporte" value={radio} onChange={setRadio} options={[{ value: 'camion', label: 'Camión' }, { value: 'tren', label: 'Tren' }, { value: 'barcaza', label: 'Barcaza', disabled: true }]} />
      </Demo>
    ),
    switch: () => (
      <Demo title="Switch">
        <div style={{ display: 'grid', gap: 12 }}>
          <Switch label="Notificaciones" checked={on} onChange={(e) => setOn(e.target.checked)} />
          <Switch label="Deshabilitado" checked disabled />
        </div>
      </Demo>
    ),
    segmented: () => (
      <Demo title="Segmented control">
        <SegmentedControl aria-label="Vista" value={seg} onChange={setSeg} options={[{ value: 'lista', label: 'Lista', icon: 'icon-maestros' }, { value: 'tarjetas', label: 'Tarjetas' }, { value: 'mapa', label: 'Mapa' }]} />
      </Demo>
    ),
    chip: () => (
      <Demo title="Chip / Tag" text="Tag (informativo), selection chip (filtro) y chip removible.">
        <div style={row}>
          <Chip>Tag informativo</Chip>
          <Chip selected={chip} onClick={() => setChip((v) => !v)}>Activos</Chip>
          {chips.map((c) => <Chip key={c} onRemove={() => setChips((l) => l.filter((x) => x !== c))}>{c}</Chip>)}
          <Chip disabled>Deshabilitado</Chip>
        </div>
      </Demo>
    ),
    avatar: () => (
      <Demo title="Avatar">
        <div style={row}>
          <Avatar name="Carlos Mendez" size="sm" />
          <Avatar name="Laura Pérez" />
          <Avatar name="Ana Gómez" size="lg" />
          <Avatar name="Sin foto válida" src="/no-existe.png" />
          <AvatarGroup max={3} people={[{ name: 'Carlos Mendez' }, { name: 'Laura Pérez' }, { name: 'Ana Gómez' }, { name: 'Diego Ruiz' }, { name: 'Marta Sosa' }]} />
        </div>
      </Demo>
    ),
    progress: () => (
      <Demo title="Progress">
        <div style={{ display: 'grid', gap: 20, maxWidth: 420 }}>
          <Progress label="Carga del buque" value={64} showValue />
          <Progress label="Descarga completa" value={100} variant="success" showValue />
          <Progress label="Procesando…" />
        </div>
      </Demo>
    ),
    spinner: () => (
      <Demo title="Spinner"><div style={row}><Spinner size="sm" /><Spinner /><Spinner size="lg" /></div></Demo>
    ),
    skeleton: () => (
      <Demo title="Skeleton">
        <div aria-busy="true" style={{ display: 'grid', gap: 12, maxWidth: 420 }}>
          <div style={row}><Skeleton shape="circle" width={40} /><div style={{ flex: 1 }}><Skeleton width="50%" /></div></div>
          <Skeleton lines={3} width="100%" />
          <Skeleton shape="rect" height={64} />
        </div>
      </Demo>
    ),
    tooltip: () => (
      <Demo title="Tooltip"><div style={{ ...row, minHeight: 120, alignItems: 'flex-start' }}><Tooltip content="Exportar a Excel"><Button variant="secondary">Pasá el mouse</Button></Tooltip></div></Demo>
    ),
    popover: () => (
      <Demo title="Popover">
        <div style={{ ...row, minHeight: 200, alignItems: 'flex-start' }}>
          <Popover open={pop} onOpenChange={setPop} label="Filtros" trigger={(p) => <Button variant="secondary" iconEnd="icon-gear" {...p}>Filtros</Button>}>
            <strong>Filtrar por estado</strong>
            <p style={note}>Contenido libre: formularios cortos, detalle, ayudas largas.</p>
            <Button size="sm" onClick={() => setPop(false)}>Aplicar</Button>
          </Popover>
        </div>
      </Demo>
    ),
    menu: () => (
      <Demo title="Menu">
        <div style={{ ...row, minHeight: 220, alignItems: 'flex-start' }}>
          <Menu aria-label="Acciones" trigger={(p) => <IconButton icon="icon-gear" label="Más acciones" {...p} />} items={[
            { id: 'edit', label: 'Editar', icon: 'icon-edit' },
            { id: 'dup', label: 'Duplicar' },
            { id: 'arch', label: 'Archivar', disabled: true },
            { id: 'del', label: 'Eliminar', icon: 'icon-close', destructive: true, separatorBefore: true },
          ]} />
        </div>
      </Demo>
    ),
    stepper: () => (
      <Demo title="Stepper">
        <div style={{ display: 'grid', gap: 24 }}>
          <Stepper steps={STEPS} current={1} />
          <Stepper steps={STEPS} current={1} error />
          <Stepper steps={STEPS} current={2} orientation="vertical" />
        </div>
      </Demo>
    ),
    tabs: () => (
      <Demo title="Tabs: boxed y vertical" text="variant='boxed' | 'underline' (default) y orientation='vertical'. Flechas, Inicio y Fin navegan.">
        <div style={{ display: 'grid', gap: 24 }}>
          <Tabs items={TAB_ITEMS} value={tab} onChange={setTab} aria-label="Detalle" />
          <Tabs variant="boxed" items={TAB_ITEMS} value={tab} onChange={setTab} aria-label="Detalle boxed" />
          <Tabs orientation="vertical" items={TAB_ITEMS} value={tabV} onChange={setTabV} aria-label="Detalle vertical" />
        </div>
      </Demo>
    ),
    'input-group': () => (
      <Demo title="Input group" text="TextField con prefix / suffix dentro del mismo borde.">
        <div style={grid(220)}>
          <TextField label="Peso" placeholder="0" suffix="tn" />
          <TextField label="Sitio web" placeholder="ejemplo.com" prefix="https://" />
          <TextField label="Con error" error helperText="Campo requerido" suffix="tn" value="" onChange={() => {}} />
          <TextField label="Deshabilitado" disabled suffix="tn" value="12" onChange={() => {}} />
        </div>
      </Demo>
    ),
    password: () => (
      <Demo title="Password field"><div style={{ maxWidth: 280 }}><PasswordField label="Contraseña" value={pwd} onChange={(e) => setPwd(e.target.value)} /></div></Demo>
    ),
    numeric: () => (
      <Demo title="Numeric field" text="Number, Currency, Percentage y Quantity: formato es-AR; al salir del campo formatea y aplica min / max.">
        <div style={grid(220)}>
          <NumericField label="Eslora (m)" decimals={2} value={num} onChange={(e) => setNum(e.target.value)} />
          <CurrencyField label="Importe" value={monto} onChange={(e) => setMonto(e.target.value)} />
          <PercentField label="Alícuota IVA" value={pct} onChange={(e) => setPct(e.target.value)} />
          <QuantityField label="Cantidad de bultos" value={qty} onChange={(e) => setQty(e.target.value)} />
        </div>
        <p style={note}>Valores: eslora = {String(num) || '—'} · monto = {String(monto)} · % = {String(pct)} · cantidad = {String(qty)}</p>
      </Demo>
    ),
    masked: () => (
      <Demo title="Masked field"><div style={{ maxWidth: 280 }}><MaskedField label="CUIT" mask="99-99999999-9" value={cuit} onChange={(e) => setCuit(e.target.value)} /></div><p style={note}>Valor: {cuit || '—'}</p></Demo>
    ),
    multiselect: () => (
      <Demo title="Multi-select"><div style={{ maxWidth: 420 }}><MultiSelect label="Puertos" options={PUERTOS} value={multi} onChange={(e) => setMulti(e.target.value)} /></div></Demo>
    ),
    autocomplete: () => (
      <Demo title="Autocomplete" text="Texto libre con sugerencias."><div style={{ maxWidth: 420 }}><Autocomplete label="Destino" suggestions={PUERTOS.map((p) => p.label)} value={auto} onChange={(e) => setAuto(e.target.value)} /></div></Demo>
    ),
    time: () => (
      <Demo title="Time picker"><div style={{ maxWidth: 240 }}><TimePicker label="Hora de arribo" value={time} onChange={(e) => setTime(e.target.value)} step={15} /></div><p style={note}>Valor: {time || '—'}</p></Demo>
    ),
    datetime: () => (
      <Demo title="Date time picker"><div style={{ maxWidth: 440 }}><DateTimePicker label="Fecha y hora de zarpada" value={dt} onChange={(e) => setDt(e.target.value)} /></div><p style={note}>Valor: {dt || '—'}</p></Demo>
    ),
    period: () => (
      <Demo title="Period picker (mes y año)">
        <div style={grid(240)}>
          <MonthPicker label="Período" value={month} onChange={(e) => setMonth(e.target.value)} />
          <YearPicker label="Año fiscal" value={year} onChange={(e) => setYear(e.target.value)} />
        </div>
        <p style={note}>Valores: mes = {month || '—'} · año = {year || '—'}</p>
      </Demo>
    ),
    range: () => (
      <Demo title="Date range picker"><div style={{ maxWidth: 300 }}><DateRangePicker label="Rango de fechas" value={range} onChange={(e) => setRange(e.target.value)} /></div><p style={note}>Valor: {range.start || '—'} → {range.end || '—'}</p></Demo>
    ),
    pagination: () => (
      <Demo title="Pagination" text="Con tamaño de página y rango.">
        <Pagination page={pg} totalPages={Math.ceil(87 / size)} total={87} pageSize={size} pageSizeOptions={[10, 25, 50]} onPageSizeChange={(n) => { setSize(n); setPg(1); }} onPrevious={() => setPg((p) => p - 1)} onNext={() => setPg((p) => p + 1)} />
      </Demo>
    ),
    drawer: () => (
      <Demo title="Drawer">
        <Button variant="secondary" onClick={() => setDrawer(true)}>Abrir drawer</Button>
        <Drawer open={drawer} title="Detalle del buque" onClose={() => setDrawer(false)} footer={<><Button variant="secondary" onClick={() => setDrawer(false)}>Cerrar</Button><Button onClick={() => setDrawer(false)}>Guardar</Button></>}>
          <TextField label="Denominación" value="MV Paraná Star" onChange={() => {}} />
          <div style={{ height: 16 }} />
          <TextField label="IMO" value="9876543" onChange={() => {}} />
        </Drawer>
      </Demo>
    ),
    lookup: () => (
      <Demo title="Lookup" text="Selector de catálogo con búsqueda: se escribe el código y se resuelve la denominación, o se abre el catálogo con la lupa (↓ o F4 en el campo). Reemplaza al par de TextField / Dropdown usado en Producto, Envase, Ciudad, Tipo y Bandera.">
        <div style={{ display: 'grid', gap: 24, gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
          <Lookup label="Producto" required options={PRODUCTOS} value={prod} onChange={(e) => setProd(e.target.value)} columns={[{ key: 'code', label: 'Código', width: 100 }, { key: 'label', label: 'Denominación' }, { key: 'familia', label: 'Familia' }]} helperText={`Valor: ${prod ?? 'sin selección'}`} />
          <Lookup label="Envase" options={PRODUCTOS} value={prod2} onChange={(e) => setProd2(e.target.value)} placeholder="Código" />
          <Lookup label="Con error" options={PRODUCTOS} value={null} error helperText="Campo requerido" />
          <Lookup label="Deshabilitado" options={PRODUCTOS} value="TRI" disabled />
        </div>
      </Demo>
    ),
    'grid-server': () => (
      <Demo title="Data grid: servidor, totales y exportación" text="Tres ampliaciones opcionales del DataGrid. 1) serverSide: la grilla no filtra, ordena ni pagina; avisa cada cambio por onQueryChange y muestra totalRows. 2) Fila de totales: col.summary calcula en la grilla, totals trae los valores del servidor. 3) exportable: CSV integrado con todas las filas filtradas, o onExport para otros formatos.">
        <div style={{ display: 'grid', gap: 32, gridTemplateColumns: 'minmax(0, 1fr)' }}>
          <ServerGridDemo />
          <div>
            <div style={{ fontSize: 12, color: 'var(--color-text-secondary)', marginBottom: 8 }}>Modo cliente con totales calculados y exportación CSV integrada (exporta todas las filas filtradas, no solo la página).</div>
            <DataGrid ariaLabel="Buques con totales" rows={BUQUES} pageSize={3} pageSizeOptions={[3, 5]} exportable={{ filename: 'buques' }}
              columns={[{ key: 'codigo', label: 'Código', width: 110 }, { key: 'nombre', label: 'Denominación' }, { key: 'puerto', label: 'Puerto' }, { key: 'eslora', label: 'Eslora (m)', align: 'right', summary: 'sum' }]} />
          </div>
        </div>
      </Demo>
    ),
    toast: () => (
      <Demo title="Toast" text="Confirmación efímera que no bloquea el trabajo. Se monta un <ToastProvider> en la raíz y se dispara con useToast(). Éxito e info se cierran solas; advertencia a los 8 s; error queda hasta que se cierra. Se pausan al pasar el mouse o con foco.">
        <div style={{ display: 'grid', gap: 24, gridTemplateColumns: 'minmax(0, 1fr)' }}>
          <div style={row}>
            <Button onClick={() => toast.success('Buque guardado correctamente.')}>Éxito</Button>
            <Button variant="secondary" onClick={() => toast.info('Se actualizó el listado.', { title: 'Datos al día' })}>Info</Button>
            <Button variant="secondary" onClick={() => toast.warning('El certificado vence en 5 días.', { title: 'Documento por vencer' })}>Advertencia</Button>
            <Button variant="destructive" onClick={() => toast.error('No se pudo guardar. Revisá la conexión e intentá de nuevo.', { title: 'Error al guardar', action: { label: 'Reintentar', onClick: () => toast.success('Guardado.') } })}>Error con acción</Button>
          </div>
          <div style={row}>
            <Button variant="secondary" onClick={() => { const id = toast.info('Exportando 1.240 filas…', { id: 'export', duration: 0, closable: false }); setTimeout(() => toast.success('Exportación lista: buques.xlsx', { id }), 1800); }}>Proceso: exportar (mismo id se reemplaza)</Button>
            <Button variant="secondary" onClick={() => toast.clear()}>Cerrar todas</Button>
          </div>
          <div style={{ display: 'grid', gap: 12, maxWidth: 420 }}>
            <Toast type="success" title="Presentación estática">Pieza visual suelta, para documentar.</Toast>
            <Toast type="error" action={{ label: 'Ver detalle' }}>Falló la importación de 3 filas.</Toast>
          </div>
        </div>
      </Demo>
    ),
    confirm: () => (
      <Demo title="Confirm dialog">
        <Button variant="destructive" onClick={() => setConfirm(true)}>Eliminar buque…</Button>
        <ConfirmDialog open={confirm} destructive loading={busy} title="Eliminar buque" message="Se eliminará MV Paraná Star y sus operaciones asociadas. Esta acción no se puede deshacer." confirmLabel="Eliminar buque"
          onCancel={() => setConfirm(false)} onConfirm={() => { setBusy(true); setTimeout(() => { setBusy(false); setConfirm(false); }, 1500); }} />
      </Demo>
    ),
    context: () => (
      <Demo title="Context menu" text="Atajo, nunca el único camino a una acción.">
        <ContextMenu aria-label="Acciones de la fila" items={[{ id: 'v', label: 'Visualizar', icon: 'bi-eye' }, { id: 'e', label: 'Editar', icon: 'icon-edit' }, { id: 'd', label: 'Eliminar', icon: 'icon-close', destructive: true, separatorBefore: true }]}
          style={{ padding: '24px 20px', border: '1px dashed var(--color-border-default)', borderRadius: 8, fontSize: 14 }}>
          Clic derecho acá (fila de ejemplo)
        </ContextMenu>
      </Demo>
    ),
    command: () => (
      <Demo title="Command menu" text="Atajo Ctrl/⌘ + K en esta página.">
        <Button variant="secondary" onClick={() => setCmd(true)}>Paleta de comandos</Button>
        <CommandMenu open={cmd} onClose={() => setCmd(false)} commands={[
          { id: 'b', label: 'Ir a Buques', group: 'Pantallas', icon: 'icon-buques', keywords: ['maestro', 'barco'] },
          { id: 'c', label: 'Ir a Clientes', group: 'Pantallas', icon: 'icon-clientes' },
          { id: 'n', label: 'Nueva operación', group: 'Acciones', icon: 'icon-plus', shortcut: 'N' },
          { id: 'r', label: 'Recargar datos', group: 'Acciones', icon: 'icon-refresh' },
        ]} />
      </Demo>
    ),
    'module-selector': () => (
      <Demo title="Module selector"><div style={{ minHeight: 200 }}><ModuleSelector modules={MODULES} currentId={mod} onSelect={(m) => setMod(m.id)} /></div></Demo>
    ),
    'user-menu': () => (
      <Demo title="User profile menu">
        <div style={{ ...row, minHeight: 200, alignItems: 'flex-start' }}>
          <UserProfileMenu user={{ name: 'Carlos Mendez', email: 'carlos@puertonorte.com' }} items={[{ id: 'p', label: 'Mi perfil', icon: 'bi-person' }, { id: 'c', label: 'Preferencias', icon: 'icon-gear' }]} onSignOut={() => {}} />
          <UserProfileMenu compact user={{ name: 'Laura Pérez' }} onSignOut={() => {}} />
        </div>
      </Demo>
    ),
  };
  const Page = PAGES[only];
  return Page ? Page() : null; // se invoca (no <Page />) para no remontar la demo en cada render y conservar estado y foco
}
