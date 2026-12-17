import TextField from '../Input/TextField/TextField.jsx';
import Textarea from '../Input/Textarea/Textarea.jsx';
import Dropdown from '../Input/Dropdown/Dropdown.jsx';
import Checkbox from '../Checkbox/Checkbox.jsx';
import NumericField from '../Input/NumericField/NumericField.jsx';
import styles from './DynamicFields.module.css';

// Etapa 3 (sin frame de Figma — pendiente de validar con diseño). Campos dirigidos por configuración: un formulario (o
// parte de uno) que cambia según los valores, sin escribir un componente por caso. Para formularios fijos seguir usando
// Form + FormRow + los campos de Input/.
//
// `fields`: [{ name, type, label, options?, required?, helperText?, placeholder?, prefix?, suffix?, span? (1–3), min?, max?,
//   decimals?, visibleWhen?(values), disabledWhen?(values), validate?(value, values) => string | undefined }]
// `type`: text | password | number | date | textarea | select | checkbox.
// Controlado: `values` (objeto) / `onChange(nuevoObjeto)`; `errors` (objeto name → mensaje, p. ej. de `validateFields`).
// Los campos con `visibleWhen` falso no se dibujan ni se validan, pero su valor se conserva en `values`.
// `columns` 1 | 2 | 3 (1 columna ≤640px); `readOnly` deshabilita todo.
export function isVisible(field, values) {
  return field.visibleWhen ? Boolean(field.visibleWhen(values)) : true;
}

// Valida solo los campos visibles: obligatorio (vacío, o checkbox sin tildar) y luego `validate`. Devuelve { name: mensaje }.
export function validateFields(fields, values) {
  const errors = {};
  fields.forEach((f) => {
    if (!isVisible(f, values)) return;
    const v = values[f.name];
    const empty = f.type === 'checkbox' ? !v : v === undefined || v === null || String(v).trim() === '';
    if (f.required && empty) errors[f.name] = 'Campo requerido';
    else if (f.validate) {
      const msg = f.validate(v, values);
      if (msg) errors[f.name] = msg;
    }
  });
  return errors;
}

export default function DynamicFields({ fields, values, onChange, errors = {}, columns = 2, readOnly = false, className }) {
  const set = (name, v) => onChange({ ...values, [name]: v });

  return (
    <div className={[styles.grid, className].filter(Boolean).join(' ')} style={{ '--df-columns': columns }}>
      {fields.filter((f) => isVisible(f, values)).map((f) => {
        const error = errors[f.name];
        const disabled = readOnly || (f.disabledWhen ? Boolean(f.disabledWhen(values)) : false);
        const label = f.required ? `${f.label} *` : f.label;
        const common = { label, disabled, error: Boolean(error), helperText: error || f.helperText };
        const v = values[f.name];
        let control;
        if (f.type === 'checkbox') {
          control = <Checkbox label={label} checked={Boolean(v)} disabled={disabled} onChange={(e) => set(f.name, e.target.checked)} />;
        } else if (f.type === 'select') {
          control = <Dropdown {...common} options={f.options ?? []} value={v ?? ''} placeholder={f.placeholder} onChange={(e) => set(f.name, e.target.value)} />;
        } else if (f.type === 'textarea') {
          control = <Textarea {...common} value={v ?? ''} placeholder={f.placeholder} onChange={(e) => set(f.name, e.target.value)} />;
        } else if (f.type === 'number') {
          control = <NumericField {...common} value={v ?? ''} decimals={f.decimals ?? 0} min={f.min} max={f.max} placeholder={f.placeholder} prefix={f.prefix} suffix={f.suffix} onChange={(e) => set(f.name, e.target.value)} />;
        } else {
          control = <TextField {...common} type={f.type === 'password' ? 'password' : f.type === 'date' ? 'date' : 'text'} value={v ?? ''} placeholder={f.placeholder} prefix={f.prefix} suffix={f.suffix} onChange={(e) => set(f.name, e.target.value)} />;
        }
        return (
          <div key={f.name} className={styles.cell} style={f.span ? { gridColumn: `span ${Math.min(f.span, columns)}` } : undefined}>
            {control}
            {f.type === 'checkbox' && (error || f.helperText) && <p className={error ? styles.error : styles.helper} role={error ? 'alert' : undefined}>{error || f.helperText}</p>}
          </div>
        );
      })}
    </div>
  );
}
