import Button from '../Button/Button.jsx';
import TextField from '../Input/TextField/TextField.jsx';
import Dropdown from '../Input/Dropdown/Dropdown.jsx';
import SegmentedControl from '../SegmentedControl/SegmentedControl.jsx';
import Tooltip from '../Tooltip/Tooltip.jsx';
import styles from './FilterBuilder.module.css';

// Etapa 4 (sin frame de Figma — pendiente de validar con diseño). Filtro avanzado: reglas "campo · operador · valor" que el
// usuario arma, combinadas con "todas" (Y) o "alguna" (O). Para pocos filtros fijos usar FilterBar.
// `fields`: [{ key, label, type: text | number | date | select | boolean, options? }]. Controlado:
// `value` { match: 'all' | 'any', rules: [{ id, field, operator, value }] } / `onChange(nuevo)`. `onApply(value)` / `onClear()`.
// `maxRules` limita las filas. `evaluateRules(row, value, fields)` aplica las reglas a un objeto (útil en la pantalla).
export const OPERATORS = {
  text: [['contains', 'contiene'], ['notContains', 'no contiene'], ['equals', 'es igual a'], ['startsWith', 'empieza con'], ['isEmpty', 'está vacío']],
  number: [['eq', '='], ['neq', '≠'], ['gt', '>'], ['gte', '≥'], ['lt', '<'], ['lte', '≤']],
  date: [['on', 'es el'], ['before', 'es anterior a'], ['after', 'es posterior a']],
  select: [['is', 'es'], ['isNot', 'no es']],
  boolean: [['isTrue', 'es verdadero'], ['isFalse', 'es falso']],
};
const NO_VALUE = new Set(['isEmpty', 'isTrue', 'isFalse']);

function ruleMatches(row, rule, fields) {
  const f = fields.find((x) => x.key === rule.field);
  if (!f) return true;
  const raw = row[rule.field];
  const v = rule.value;
  const s = String(raw ?? '').toLowerCase();
  const q = String(v ?? '').toLowerCase();
  switch (rule.operator) {
    case 'contains': return s.includes(q);
    case 'notContains': return !s.includes(q);
    case 'equals': return s === q;
    case 'startsWith': return s.startsWith(q);
    case 'isEmpty': return s === '';
    case 'eq': return Number(raw) === Number(v);
    case 'neq': return Number(raw) !== Number(v);
    case 'gt': return Number(raw) > Number(v);
    case 'gte': return Number(raw) >= Number(v);
    case 'lt': return Number(raw) < Number(v);
    case 'lte': return Number(raw) <= Number(v);
    case 'on': return String(raw) === String(v);
    case 'before': return String(raw) < String(v);
    case 'after': return String(raw) > String(v);
    case 'is': return String(raw) === String(v);
    case 'isNot': return String(raw) !== String(v);
    case 'isTrue': return Boolean(raw) === true;
    case 'isFalse': return Boolean(raw) === false;
    default: return true;
  }
}

// Una regla sin valor (y que lo necesita) no filtra: así una fila recién agregada no vacía la lista.
const complete = (r) => NO_VALUE.has(r.operator) || (r.value !== undefined && r.value !== '');
export function evaluateRules(row, value, fields) {
  const rules = (value?.rules ?? []).filter(complete);
  if (!rules.length) return true;
  const results = rules.map((r) => ruleMatches(row, r, fields));
  return value.match === 'any' ? results.some(Boolean) : results.every(Boolean);
}

export default function FilterBuilder({ fields, value, onChange, onApply, onClear, maxRules = 6, className }) {
  const { match = 'all', rules = [] } = value;
  const update = (patch) => onChange({ match, rules, ...patch });
  const setRule = (id, patch) => update({ rules: rules.map((r) => (r.id === id ? { ...r, ...patch } : r)) });
  const add = () => {
    const f = fields[0];
    update({ rules: [...rules, { id: `r${Date.now()}${rules.length}`, field: f.key, operator: OPERATORS[f.type][0][0], value: '' }] });
  };

  return (
    <div className={[styles.root, className].filter(Boolean).join(' ')}>
      <div className={styles.match}>
        <span className={styles.matchLabel}>Cumplir</span>
        <SegmentedControl aria-label="Combinar reglas" value={match} onChange={(m) => update({ match: m })} options={[{ value: 'all', label: 'Todas' }, { value: 'any', label: 'Alguna' }]} />
        <span className={styles.matchLabel}>de estas reglas</span>
      </div>

      {rules.length === 0 && <p className={styles.empty}>Todavía no hay reglas. Agregá una para empezar.</p>}
      <ul className={styles.rules}>
        {rules.map((r, i) => {
          const f = fields.find((x) => x.key === r.field) ?? fields[0];
          const ops = OPERATORS[f.type];
          return (
            <li key={r.id} className={styles.rule} aria-label={`Regla ${i + 1}`}>
              <Dropdown label={i === 0 ? 'Campo' : undefined} aria-label={`Campo de la regla ${i + 1}`} options={fields.map((x) => ({ value: x.key, label: x.label }))} value={r.field}
                onChange={(e) => { const nf = fields.find((x) => x.key === e.target.value); setRule(r.id, { field: nf.key, operator: OPERATORS[nf.type][0][0], value: '' }); }} />
              <Dropdown label={i === 0 ? 'Operador' : undefined} aria-label={`Operador de la regla ${i + 1}`} options={ops.map(([v, l]) => ({ value: v, label: l }))} value={r.operator} onChange={(e) => setRule(r.id, { operator: e.target.value })} />
              {!NO_VALUE.has(r.operator) && (
                f.type === 'select'
                  ? <Dropdown label={i === 0 ? 'Valor' : undefined} aria-label={`Valor de la regla ${i + 1}`} placeholder="Elegir…" options={f.options ?? []} value={r.value} onChange={(e) => setRule(r.id, { value: e.target.value })} />
                  : <TextField label={i === 0 ? 'Valor' : undefined} aria-label={`Valor de la regla ${i + 1}`} placeholder="Valor" type={f.type === 'number' ? 'number' : f.type === 'date' ? 'date' : 'text'} value={r.value} onChange={(e) => setRule(r.id, { value: e.target.value })} />
              )}
              <Tooltip content={`Quitar regla ${i + 1}`}><Button variant="tertiary" iconOnly iconStart="bi-trash" aria-label={`Quitar regla ${i + 1}`} size="sm" onClick={() => update({ rules: rules.filter((x) => x.id !== r.id) })} /></Tooltip>
            </li>
          );
        })}
      </ul>

      <div className={styles.footer}>
        <Button variant="secondary" iconStart="bi-plus-lg" onClick={add} disabled={rules.length >= maxRules}>Agregar regla</Button>
        <div className={styles.end}>
          <Button variant="tertiary" onClick={() => { onChange({ match, rules: [] }); onClear?.(); }} disabled={!rules.length}>Limpiar</Button>
          <Button onClick={() => onApply?.(value)} disabled={!rules.length}>Aplicar filtros</Button>
        </div>
      </div>
    </div>
  );
}
