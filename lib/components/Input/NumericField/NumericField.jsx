import { useEffect, useState } from 'react';
import TextField from '../TextField/TextField.jsx';
import { Icon } from '../../../icons/icons.jsx';

// Campo numérico con formato es-AR (miles con punto, decimales con coma). Sin frame de Figma.
// `value`: número (o '' si está vacío). `onChange` recibe `{ target: { value: number | '', name } }`.
// Mientras se escribe se acepta texto libre; al salir del campo se formatea y se aplican `min`/`max`.
// `stepper` agrega botones − / + (Quantity). Exporta además CurrencyField (símbolo + 2 decimales) y
// PercentField (sufijo %, 0–100) como configuraciones de este mismo componente.
const fmt = (n, decimals) => (n === '' || n == null || Number.isNaN(n)
  ? ''
  : new Intl.NumberFormat('es-AR', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(n));

function parse(text) {
  const clean = String(text).replace(/\s/g, '').replace(/\./g, '').replace(',', '.').replace(/[^0-9.-]/g, '');
  if (clean === '' || clean === '-' || clean === '.') return '';
  const n = Number(clean);
  return Number.isFinite(n) ? n : '';
}

export default function NumericField({ value = '', onChange, decimals = 0, min, max, step = 1, stepper = false, prefix, suffix, name, disabled, ...rest }) {
  const [text, setText] = useState(fmt(value, decimals));
  const [focused, setFocused] = useState(false);

  useEffect(() => { if (!focused) setText(fmt(value, decimals)); }, [value, decimals, focused]);

  const clamp = (n) => {
    if (n === '') return n;
    let r = n;
    if (min != null && r < min) r = min;
    if (max != null && r > max) r = max;
    return Number(r.toFixed(decimals));
  };
  const emit = (n) => onChange?.({ target: { value: n, name }, currentTarget: { value: n, name } });

  const commit = () => {
    const n = clamp(parse(text));
    setText(fmt(n, decimals));
    if (n !== value) emit(n);
  };
  const bump = (dir) => {
    const base = value === '' ? 0 : value;
    const n = clamp(base + dir * step);
    setText(fmt(n, decimals));
    emit(n);
  };

  const down = stepper && (
    <button type="button" aria-label="Disminuir" disabled={disabled || (min != null && value !== '' && value <= min)} onClick={() => bump(-1)}>
      <Icon name="bi-dash" size={16} />
    </button>
  );
  const up = stepper && (
    <button type="button" aria-label="Aumentar" disabled={disabled || (max != null && value !== '' && value >= max)} onClick={() => bump(1)}>
      <Icon name="icon-plus" size={16} />
    </button>
  );

  return (
    <TextField
      {...rest}
      name={name}
      disabled={disabled}
      type="text"
      inputMode={decimals > 0 ? 'decimal' : 'numeric'}
      value={text}
      placeholder={rest.placeholder ?? ''}
      prefix={stepper ? down : prefix}
      suffix={stepper ? <>{suffix}{up}</> : suffix}
      onFocus={(e) => { setFocused(true); setText(value === '' ? '' : String(value).replace('.', ',')); rest.onFocus?.(e); }}
      onBlur={(e) => { setFocused(false); commit(); rest.onBlur?.(e); }}
      onChange={(e) => setText(e.target.value)}
      onKeyDown={(e) => {
        if (e.key === 'Enter') commit();
        if (stepper && e.key === 'ArrowUp') { e.preventDefault(); bump(1); }
        if (stepper && e.key === 'ArrowDown') { e.preventDefault(); bump(-1); }
        rest.onKeyDown?.(e);
      }}
    />
  );
}

// Importe en dinero: símbolo a la izquierda, 2 decimales, sin negativos por defecto.
export function CurrencyField({ currency = '$', min = 0, ...props }) {
  return <NumericField decimals={2} min={min} prefix={currency} {...props} />;
}

// Porcentaje: sufijo %, entre 0 y 100 por defecto.
export function PercentField({ min = 0, max = 100, decimals = 0, ...props }) {
  return <NumericField decimals={decimals} min={min} max={max} suffix="%" {...props} />;
}

// Cantidad entera con − / +.
export function QuantityField({ min = 0, ...props }) {
  return <NumericField stepper min={min} {...props} />;
}
