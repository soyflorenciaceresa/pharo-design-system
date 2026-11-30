import { useState } from 'react';
import TextField from '@kit/components/Input/TextField/TextField.jsx';
import Dropdown from '@kit/components/Input/Dropdown/Dropdown.jsx';
import Buscador from '@kit/components/Input/Buscador/Buscador.jsx';
import Combobox from '@kit/components/Input/Combobox/Combobox.jsx';
import Calendar from '@kit/components/Input/Calendar/Calendar.jsx';
import Textarea from '@kit/components/Input/Textarea/Textarea.jsx';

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

const TYPES = [
  { name: 'Text field', node: <TextFieldDemo /> },
  { name: 'Dropdown', node: <DropdownDemo /> },
  { name: 'Buscador', node: <Buscador /> },
  { name: 'Combobox', node: <ComboboxDemo /> },
  { name: 'Calendar', node: <CalendarDemo /> },
  { name: 'Textarea', node: <TextareaDemo /> },
];

export default function InputOverview() {
  return (
    <section className="tokSection docPage">
      <h1>Overview</h1>
      <div className="tokGroup">
        <h2>Tipos</h2>
        <div className="demo demoHero demoHeroTall cardTypes">
          {TYPES.map((t, i) => (
            <div key={t.name} className="heroItem" style={{ width: 260 }}>
              {t.node}
              <span className="numMark">{i + 1}</span>
            </div>
          ))}
        </div>
        <ul className="typeList">
          {TYPES.map((t, i) => (
            <li key={t.name}><span className="numMark numMarkSm">{i + 1}</span>{t.name}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
