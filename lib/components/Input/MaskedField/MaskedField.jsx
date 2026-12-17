import TextField from '../TextField/TextField.jsx';

// Campo con máscara de formato fijo (CUIT, patente, teléfono). Sin frame de Figma.
// `mask`: '9' = dígito, 'a' = letra (se pasa a mayúscula), '*' = cualquiera; el resto son literales que se
// insertan solos. Ej: '99-99999999-9' (CUIT), 'aa 999 aa' (patente). El valor que emite `onChange`
// (`{ target: { value, name } }`) es el texto ya enmascarado; `onChange` también recibe `raw` (solo los
// caracteres editables) en `target.raw`.
const TESTS = { 9: /\d/, a: /[a-zA-Z]/, '*': /[a-zA-Z0-9]/ };

export function applyMask(input, mask) {
  const chars = String(input).split('');
  let out = '';
  let raw = '';
  let ci = 0;
  for (let mi = 0; mi < mask.length && ci < chars.length; mi += 1) {
    const m = mask[mi];
    if (TESTS[m]) {
      while (ci < chars.length && !TESTS[m].test(chars[ci])) ci += 1;
      if (ci >= chars.length) break;
      const c = m === 'a' ? chars[ci].toUpperCase() : chars[ci];
      out += c; raw += c; ci += 1;
    } else {
      out += m;
      if (chars[ci] === m) ci += 1;
    }
  }
  return { masked: out, raw };
}

export default function MaskedField({ mask, value = '', onChange, name, placeholder, ...rest }) {
  return (
    <TextField
      {...rest}
      name={name}
      value={value}
      placeholder={placeholder ?? mask.replace(/9/g, '0').replace(/a/g, 'A').replace(/\*/g, 'X')}
      maxLength={mask.length}
      onChange={(e) => {
        const { masked, raw } = applyMask(e.target.value, mask);
        onChange?.({ target: { value: masked, raw, name } });
      }}
    />
  );
}
