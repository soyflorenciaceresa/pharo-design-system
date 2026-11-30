// Estilos de texto del archivo de Figma "Pharo Design System" (bFoFYecHLZcuMroxIg8ZJI), leídos con la
// Plugin API (estilos de texto locales). `tokens` indica qué propiedades están ligadas a una variable.
const WEIGHTS = { Regular: 400, Medium: 500, 'Semi Bold': 600, Bold: 700 };

const raw = [
  // [nombre, familia, estilo de fuente, tamaño, interlineado, tokens ligados]
  ['Heading/H1', 'Inter', 'Bold', 24, '120%', { fontFamily: 'font/family/base', fontWeight: 'font/weight/bold' }],
  ['Heading/H2', 'Inter', 'Bold', 20, '120%', { fontFamily: 'font/family/base', fontWeight: 'font/weight/bold' }],
  ['Heading/H3', 'Inter', 'Semi Bold', 16, '120%', { fontFamily: 'font/family/base', fontWeight: 'font/weight/semibold' }],
  ['Body/Large', 'Inter', 'Regular', 16, '140%', { fontSize: 'font/size/body-lg', fontFamily: 'font/family/base', fontWeight: 'font/weight/regular' }],
  ['Body/Base', 'Inter', 'Regular', 14, '140%', { fontSize: 'font/size/body', fontFamily: 'font/family/base', fontWeight: 'font/weight/regular' }],
  ['Label/SM Medium', 'Inter', 'Medium', 14, '20px', {}],
  ['Label/Small', 'Inter', 'Medium', 12, '120%', { fontSize: 'font/size/label', fontFamily: 'font/family/base', fontWeight: 'font/weight/medium' }],
  ['Button/Label LG', 'Inter', 'Semi Bold', 16, '120%', { fontSize: 'font/size/button-label/lg', fontFamily: 'font/family/base', fontWeight: 'font/weight/button-label' }],
  ['Button/Label MD', 'Inter', 'Semi Bold', 14, '120%', { fontSize: 'font/size/button-label', fontFamily: 'font/family/base', fontWeight: 'font/weight/button-label' }],
];

export const TEXT_STYLES = raw.map(([name, family, style, size, lineHeight, tokens]) => ({
  name,
  family,
  style,
  weight: WEIGHTS[style],
  size,
  lineHeight,
  letterSpacing: '0%',
  tokens,
}));
