// Código para correr con `use_figma` (Plugin API, SOLO LECTURA) sobre el archivo "Pharo Design System".
// Devuelve las variables locales en el formato que lee scripts/sync-tokens.mjs.
// Guardá el resultado en design-system/figma-export/variables.json.
const hex = (c) => '#' + [c.r, c.g, c.b].map((n) => Math.round(n * 255).toString(16).padStart(2, '0')).join('');
const SCOPE_CODES = {
  FRAME_FILL: 'FF', SHAPE_FILL: 'SF', TEXT_FILL: 'TF', STROKE_COLOR: 'SC', GAP: 'G', WIDTH_HEIGHT: 'WH',
  CORNER_RADIUS: 'CR', STROKE_FLOAT: 'SFL', FONT_FAMILY: 'FFAM', FONT_WEIGHT: 'FW', FONT_SIZE: 'FS', LINE_HEIGHT: 'LH',
};
const cols = await figma.variables.getLocalVariableCollectionsAsync();
const byId = new Map();
for (const c of cols) for (const id of c.variableIds) byId.set(id, await figma.variables.getVariableByIdAsync(id));

const fmt = (v) => {
  if (v && typeof v === 'object' && v.type === 'VARIABLE_ALIAS') return '→' + byId.get(v.id).name;
  if (v && typeof v === 'object' && 'r' in v) return hex(v);
  return String(v);
};

return {
  fileKey: 'bFoFYecHLZcuMroxIg8ZJI',
  collections: cols.map((c) => ({
    name: c.name,
    modes: c.modes.map((m) => m.name),
    variables: c.variableIds.map((id) => {
      const v = byId.get(id);
      return {
        name: v.name,
        values: c.modes.map((m) => fmt(v.valuesByMode[m.modeId])),
        scopes: v.scopes.includes('ALL_SCOPES') ? [] : v.scopes.map((s) => SCOPE_CODES[s] || s),
        description: v.description || '',
      };
    }),
  })),
};
