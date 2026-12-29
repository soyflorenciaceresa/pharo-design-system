import { useState } from 'react';
import TextField from '@kit/components/Input/TextField/TextField.jsx';
import Dropdown from '@kit/components/Input/Dropdown/Dropdown.jsx';
import Buscador from '@kit/components/Input/Buscador/Buscador.jsx';
import Combobox from '@kit/components/Input/Combobox/Combobox.jsx';
import Calendar from '@kit/components/Input/Calendar/Calendar.jsx';
import Textarea from '@kit/components/Input/Textarea/Textarea.jsx';
import PasswordField from '@kit/components/Input/PasswordField/PasswordField.jsx';
import MaskedField from '@kit/components/Input/MaskedField/MaskedField.jsx';
import MultiSelect from '@kit/components/Input/MultiSelect/MultiSelect.jsx';
import Autocomplete from '@kit/components/Input/Autocomplete/Autocomplete.jsx';
import Lookup from '@kit/components/Lookup/Lookup.jsx';
import TimePicker from '@kit/components/Input/TimePicker/TimePicker.jsx';
import DateTimePicker from '@kit/components/Input/DateTimePicker/DateTimePicker.jsx';
import DateRangePicker from '@kit/components/Input/DateRangePicker/DateRangePicker.jsx';
import FileUpload from '@kit/components/FileUpload/FileUpload.jsx';
import NumericField from '@kit/components/Input/NumericField/NumericField.jsx';
import { MonthPicker } from '@kit/components/Input/PeriodPicker/PeriodPicker.jsx';

const OPTIONS = [
  { value: 'norte', label: 'Concesionario Norte' },
  { value: 'sur', label: 'Concesionario Sur' },
  { value: 'este', label: 'Concesionario Este' },
];

// Cada demo lleva su propio estado, así los campos se pueden usar de verdad en la página.
const TextFieldDemo = () => { const [v, setV] = useState(''); return <TextField label="Nombre" placeholder="Escribí un nombre" value={v} onChange={(e) => setV(e.target.value)} />; };
const DropdownDemo = () => { const [v, setV] = useState(''); return <Dropdown label="Concesionario" options={OPTIONS} value={v} onChange={(e) => setV(e.target.value)} />; };
const ComboboxDemo = () => { const [v, setV] = useState(''); return <Combobox label="Concesionario" options={OPTIONS} value={v} onChange={(e) => setV(e.target.value)} />; };
const CalendarDemo = () => { const [v, setV] = useState(''); return <Calendar label="Fecha" value={v} onChange={(e) => setV(e.target.value)} />; };
const TextareaDemo = () => { const [v, setV] = useState(''); return <Textarea label="Observaciones" placeholder="Escribí una observación" rows={3} value={v} onChange={(e) => setV(e.target.value)} />; };

const PRODUCTS = [
  { code: 'TRI', label: 'Trigo' },
  { code: 'MAI', label: 'Maíz' },
  { code: 'SOJ', label: 'Soja' },
];

// Demo con estado propio para los campos que solo necesitan value / onChange.
const Field = ({ as: As, initial = '', ...props }) => { const [v, setV] = useState(initial); return <As {...props} value={v} onChange={(e) => setV(e.target.value)} />; };
const FileDemo = () => { const [f, setF] = useState(null); return <FileUpload label="Certificado" value={f} onChange={(e) => setF(e.target.files[0]?.name ?? null)} />; };

const TYPES = [
  { name: 'Text field', id: 'components/input/text-field', node: <TextFieldDemo /> },
  { name: 'Input group', id: 'components/input-group', node: <Field as={TextField} label="Peso" placeholder="0" suffix="tn" /> },
  { name: 'Password field', id: 'components/password-field', node: <Field as={PasswordField} label="Contraseña" /> },
  { name: 'Numeric field', id: 'components/numeric-field', node: <Field as={NumericField} label="Eslora (m)" decimals={2} /> },
  { name: 'Masked field', id: 'components/masked-field', node: <Field as={MaskedField} label="CUIT" mask="99-99999999-9" /> },
  { name: 'Textarea', id: 'components/input/textarea', node: <TextareaDemo /> },
  { name: 'Dropdown', id: 'components/input/dropdown', node: <DropdownDemo /> },
  { name: 'Combobox', id: 'components/input/combobox', node: <ComboboxDemo /> },
  { name: 'Multi-select', id: 'components/multi-select', node: <Field as={MultiSelect} initial={[]} label="Concesionarios" options={OPTIONS} /> },
  { name: 'Autocomplete', id: 'components/autocomplete', node: <Field as={Autocomplete} label="Destino" suggestions={OPTIONS.map((o) => o.label)} /> },
  { name: 'Lookup', id: 'components/lookup', node: <Field as={Lookup} initial={null} label="Producto" options={PRODUCTS} /> },
  { name: 'Buscador', id: 'components/input/buscador', node: <Buscador /> },
  { name: 'Calendar', id: 'components/input/calendar', node: <CalendarDemo /> },
  { name: 'Time picker', id: 'components/time-picker', node: <Field as={TimePicker} label="Hora de arribo" step={15} /> },
  { name: 'Date time picker', id: 'components/date-time-picker', node: <Field as={DateTimePicker} label="Fecha y hora" /> },
  { name: 'Month & year picker', id: 'components/period-picker', node: <Field as={MonthPicker} label="Período" /> },
  { name: 'Date range picker', id: 'components/date-range-picker', node: <Field as={DateRangePicker} initial={{ start: '', end: '' }} label="Rango de fechas" /> },
  { name: 'File upload', id: 'patterns/file-upload', node: <FileDemo /> },
];

export default function InputOverview() {
  return (
    <section className="tokSection docPage">
      <h1>Overview</h1>
      <p className="homeDesc">Los campos de entrada permiten escribir o elegir los datos de un formulario o de una búsqueda.</p>
      <div className="homeDivider" role="separator" />
      <div className="tokGroup">
        <h2>Tipos</h2>
        <div className="demo demoHero demoHeroTall cardTypes">
          {TYPES.map((t, i) => (
            <div key={t.name} className="heroItem" style={{ width: 300, maxWidth: '100%' }}>
              {t.node}
              <span className="numMark">{i + 1}</span>
            </div>
          ))}
        </div>
        <ul className="typeList">
          {TYPES.map((t, i) => (
            <li key={t.name}><span className="numMark numMarkSm">{i + 1}</span><a href={`#/${t.id}`}>{t.name}</a></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
