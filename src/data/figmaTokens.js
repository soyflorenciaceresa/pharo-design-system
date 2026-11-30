// Variables del archivo de Figma "Pharo Design System" (bFoFYecHLZcuMroxIg8ZJI), leídas con la
// Plugin API (variables locales). Mismo orden y mismos nombres que en Figma.
// Formato de línea: nombre | valor | scopes | descripción
//  - valor: literal (#hex, número, texto) o alias "→nombre" (se resuelve en runtime).
//  - scopes: códigos cortos separados por coma (ver SCOPES). Vacío = sin scope (Primitives).

export const SCOPES = {
  FF: 'FRAME_FILL', SF: 'SHAPE_FILL', TF: 'TEXT_FILL', SC: 'STROKE_COLOR', G: 'GAP', WH: 'WIDTH_HEIGHT',
  CR: 'CORNER_RADIUS', SFL: 'STROKE_FLOAT', FFAM: 'FONT_FAMILY', FW: 'FONT_WEIGHT', FS: 'FONT_SIZE', LH: 'LINE_HEIGHT',
};

const PRIMITIVES = `
color/white|#ffffff
color/black|#000000
color/gray/50|#fafafa
color/gray/100|#f5f5f5
color/gray/200|#e5e5e5
color/gray/300|#d4d4d4
color/gray/400|#a3a3a3
color/gray/500|#737373
color/gray/600|#525252
color/gray/700|#404040
color/gray/800|#262626
color/gray/900|#171717
color/blue/50|#f5f7ff
color/blue/100|#eceeff
color/blue/200|#d9deff
color/blue/300|#bcc5fe
color/blue/400|#96a4fe
color/blue/500|#667afd
color/blue/600|#4059fd
color/blue/700|#364cd7
color/blue/800|#2d3eb1
color/red/500|#ef4444
color/red/600|#dc2626
color/green/500|#22c55e
color/green/600|#16a34a
color/yellow/500|#eab308
color/yellow/600|#ca8a04
spacing/0|0
spacing/1|2
spacing/2|4
spacing/3|8
spacing/4|12
spacing/5|16
spacing/6|20
spacing/7|24
spacing/8|32
spacing/9|40
spacing/10|48
spacing/11|64
radius/0|0
radius/1|2
radius/2|4
radius/3|6
radius/4|8
radius/5|12
radius/6|16
radius/full|9999
border-width/0|0
border-width/1|1
border-width/2|2
border-width/4|4
font-size/1|10
font-size/2|12
font-size/3|14
font-size/4|16
font-size/5|18
font-size/6|20
font-size/7|24
font-size/8|30
font-size/9|36
font-size/10|48
font-weight/regular|400
font-weight/medium|500
font-weight/semibold|600
font-weight/bold|700
line-height/1|100
line-height/2|120
line-height/3|140
line-height/4|150
line-height/5|160
letter-spacing/tight|-0.02
letter-spacing/normal|0
letter-spacing/wide|0.02
font-family/base|Inter
color/blue/900|#23318b
color/ink/50|#f8f8f9
color/ink/100|#eeeff1
color/ink/200|#dce0e2
color/ink/300|#c8ced1
color/ink/400|#afb7bd
color/ink/500|#8f9aa2
color/ink/600|#6a7883
color/ink/700|#445664
color/ink/800|#243949
color/ink/900|#061e30
radius/10|10
spacing/12|176
color/green/100|#dcfce7
color/green/800|#166534
color/amber/100|#fef3c7
color/red/100|#fee2e2
color/red/800|#991b1b
color/yellow/100|#fef9c3
color/yellow/800|#854d0e
color/violet/600|#7c3aed
color/violet/100|#ede8fd
color/amber/600|#d97706
color/cyan/600|#0891b2
color/cyan/100|#cffafe
color/pink/600|#db2777
color/pink/100|#fce7f3
color/indigo/600|#4f46e5
color/indigo/100|#e0e7ff
spacing/13|56
spacing/14|60
spacing/15|288
`;

const ACC_DESC = 'Acento de módulo (icono) — set fijo de 8 colores para Card-Module.';
const accSub = (n) => `Fondo del badge de ícono — acento de módulo &quot;${n}&quot; para Card-Module.`;

const ALIAS = `
color/primary/default|→color/blue/600|FF,SF
color/primary/hover|→color/blue/700|FF,SF
color/primary/pressed|→color/blue/800|FF,SF
color/primary/subtle|→color/blue/50|FF,SF
color/primary/disabled|→color/blue/200|FF,SF
color/text/default|→color/ink/900|TF
color/text/secondary|→color/ink/600|TF
color/text/disabled|→color/gray/400|TF
color/text/inverse|→color/white|TF
color/border/default|→color/gray/200|SC
color/border/focus|→color/blue/500|SC
color/surface/default|→color/white|FF,SF
color/surface/disabled|→color/gray/100|FF,SF
color/danger/default|→color/red/600|FF,SF,TF
color/success/default|→color/green/600|FF,SF,TF
color/warning/default|→color/yellow/500|FF,SF,TF
spacing/xs|→spacing/2|G
spacing/sm|→spacing/3|G
spacing/md|→spacing/5|G
spacing/lg|→spacing/7|G
spacing/xl|→spacing/8|G
spacing/2xl|→spacing/10|G
radius/sm|→radius/2|CR
radius/md|→radius/4|CR
radius/lg|→radius/6|CR
radius/full|→radius/full|CR
border/width/default|→border-width/1|SFL
border/width/thick|→border-width/2|SFL
border/width/focus|→border-width/2|SFL
font/family/base|→font-family/base|FFAM
font/weight/regular|→font-weight/regular|FW
font/weight/medium|→font-weight/medium|FW
font/weight/semibold|→font-weight/semibold|FW
font/weight/bold|→font-weight/bold|FW
font/size/body|→font-size/3|FS
font/size/label|→font-size/2|FS
font/size/heading|→font-size/7|FS
font/line-height/tight|→line-height/2|LH
font/line-height/base|→line-height/3|LH
color/ink/default|→color/ink/900|FF,SF,TF
color/surface/inverse|→color/ink/900|FF,SF
font/size/body-lg|→font-size/4|FS
color/surface/hover|→color/gray/50|FF,SF
color/surface/selected|→color/gray/100|FF,SF
color/icon/default|→color/text/secondary|FF,SF,SC
font/size/display|→font-size/9|FS
font/size/heading-sm|→font-size/6|FS
color/primary/subtle-pressed|→color/blue/100|FF,SF
color/accent/sidebar|→color/blue/500|SC
color/surface/inverse-hover|→color/ink/800|FF,SF
size/sidebar-collapsed|→spacing/13|WH
size/sidebar-expanded|→spacing/15|WH
size/sidebar-header|→spacing/14|WH
color/accent/metric|→color/violet/600|FF,SF,TF,SC|Acento violeta para métricas/tendencias positivas en Card-Metric. No existía en el sistema — agregado para igualar el diseño de referencia (Cards, Frame 14) sin hardcodear el color.
color/accent/violet|→color/violet/600|FF,SF,TF,SC|Acento de módulo (icono) — set fijo de 8 colores para Card-Module.
color/accent/violet-subtle|→color/violet/100|FF,SF|Fondo del badge de ícono — acento de módulo &quot;violet&quot; para Card-Module.
color/accent/green|→color/green/600|FF,SF,TF,SC|Acento de módulo (icono) — set fijo de 8 colores para Card-Module.
color/accent/green-subtle|→color/green/100|FF,SF|Fondo del badge de ícono — acento de módulo &quot;green&quot; para Card-Module.
color/accent/amber|→color/amber/600|FF,SF,TF,SC|Acento de módulo (icono) — set fijo de 8 colores para Card-Module.
color/accent/amber-subtle|→color/amber/100|FF,SF|Fondo del badge de ícono — acento de módulo &quot;amber&quot; para Card-Module.
color/accent/red|→color/red/600|FF,SF,TF,SC|Acento de módulo (icono) — set fijo de 8 colores para Card-Module.
color/accent/red-subtle|→color/red/100|FF,SF|Fondo del badge de ícono — acento de módulo &quot;red&quot; para Card-Module.
color/accent/cyan|→color/cyan/600|FF,SF,TF,SC|Acento de módulo (icono) — set fijo de 8 colores para Card-Module.
color/accent/cyan-subtle|→color/cyan/100|FF,SF|Fondo del badge de ícono — acento de módulo &quot;cyan&quot; para Card-Module.
color/accent/pink|→color/pink/600|FF,SF,TF,SC|Acento de módulo (icono) — set fijo de 8 colores para Card-Module.
color/accent/pink-subtle|→color/pink/100|FF,SF|Fondo del badge de ícono — acento de módulo &quot;pink&quot; para Card-Module.
color/accent/indigo|→color/indigo/600|FF,SF,TF,SC|Acento de módulo (icono) — set fijo de 8 colores para Card-Module.
color/accent/indigo-subtle|→color/indigo/100|FF,SF|Fondo del badge de ícono — acento de módulo &quot;indigo&quot; para Card-Module.
color/success/subtle|→color/green/100|FF,SF
color/success/on-subtle|→color/green/800|SF,TF
color/warning/subtle|→color/yellow/100|FF,SF
color/warning/on-subtle|→color/yellow/800|SF,TF
color/danger/subtle|→color/red/100|FF,SF
color/danger/on-subtle|→color/red/800|SF,TF
color/info/subtle|→color/blue/100|FF,SF
color/info/on-subtle|→color/blue/800|SF,TF
color/neutral/subtle|→color/ink/100|FF,SF
color/neutral/on-subtle|→color/ink/700|SF,TF
`;

const MAPS = `
surface/action/default|→color/primary/default|FF,SF
surface/action/hover|→color/primary/hover|FF,SF
surface/action/pressed|→color/primary/pressed|FF,SF
surface/action/disabled|→color/primary/disabled|FF,SF
text/on-action|→color/text/inverse|TF
text/on-surface|→color/text/default|TF
surface/card|→color/surface/default|FF,SF
border/input/default|→color/border/default|SC
border/input/focus|→color/border/focus|SC
spacing/padding-button-x|→spacing/md|WH,G
spacing/padding-button-y|→spacing/sm|WH,G
spacing/gap-button|→spacing/xs|G
spacing/padding-card|→spacing/lg|WH,G
radius/button|→radius/md|CR
radius/card|→radius/lg|CR
radius/input|→radius/sm|CR
border/button-width|→border/width/default|SFL
font/size/button-label|→font/size/body|FS
font/weight/button-label|→font/weight/semibold|FW
spacing/padding-button-x/lg|→spacing/lg|WH,G
spacing/padding-button-y/lg|→spacing/md|WH,G
spacing/gap-button/lg|→spacing/sm|G
font/size/button-label/lg|→font/size/body-lg|FS
spacing/md-dense|→spacing/4|WH,G
size/icon-sm|→spacing/5|WH
size/header-height|→spacing/11|WH
size/dropdown-width|→spacing/12|WH
radius/nav-md|→radius/10|CR
surface/action-secondary/default|→color/surface/default|FF,SF
surface/action-secondary/hover|→color/primary/subtle|FF,SF
surface/action-secondary/pressed|→color/primary/subtle-pressed|FF,SF
surface/action-secondary/disabled|→color/surface/default|FF,SF
border/action-secondary/default|→color/primary/default|SC
border/action-secondary/hover|→color/primary/hover|SC
border/action-secondary/pressed|→color/primary/pressed|SC
border/action-secondary/disabled|→color/primary/disabled|SC
text/action-secondary/default|→color/primary/default|TF
text/action-secondary/hover|→color/primary/hover|TF
text/action-secondary/pressed|→color/primary/pressed|TF
border/action-secondary-width|→border-width/1|SFL
surface/input/default|→color/white|FF,SF
surface/input/disabled|→color/gray/100|FF,SF
border/input/disabled|→color/gray/200|SC
border/input/error|→color/red/600|SC
text/input/value|→color/ink/900|TF
text/input/placeholder|→color/ink/400|TF
spacing/padding-input-x|→spacing/4|WH,G
spacing/padding-input-y|→spacing/3|WH,G
surface/badge/success|→color/success/subtle|FF,SF
text/badge/success|→color/success/on-subtle|SF,TF
surface/badge/warning|→color/warning/subtle|FF,SF
text/badge/warning|→color/warning/on-subtle|SF,TF
surface/badge/error|→color/red/100|FF,SF
text/badge/error|→color/danger/on-subtle|SF,TF
surface/badge/info|→color/info/subtle|FF,SF
text/badge/info|→color/info/on-subtle|SF,TF
surface/badge/neutral|→color/neutral/subtle|FF,SF
text/badge/neutral|→color/neutral/on-subtle|SF,TF
spacing/padding-badge-x|→spacing/sm|G
spacing/padding-badge-y|→spacing/1|G
spacing/gap-badge|→spacing/xs|G
radius/badge|→radius/full|CR
`;

// Responsive: un valor por modo (Desktop | Mobile), separados por " ‖ " en la columna valor.
const RESPONSIVE = `
spacing/padding-button-x|→spacing/5|→spacing/4|WH,G
spacing/padding-button-y|→spacing/3|→spacing/4|WH,G
font/size/body|→font-size/3|→font-size/4|FS
radius/button|→radius/4|→radius/2|CR
`;

const parse = (src, modes = 1) =>
  src.trim().split('\n').map((line) => {
    const p = line.split('|');
    const name = p[0];
    const values = p.slice(1, 1 + modes);
    const scopes = (p[1 + modes] || '').split(',').filter(Boolean).map((c) => SCOPES[c]);
    const description = p.slice(2 + modes).join('|');
    return { name, values, scopes, description };
  });

export const COLLECTIONS = [
  { name: 'Primitives', modes: ['Value'], tokens: parse(PRIMITIVES) },
  { name: 'Alias', modes: ['Value'], tokens: parse(ALIAS) },
  { name: 'Maps', modes: ['Value'], tokens: parse(MAPS) },
  { name: 'Responsive', modes: ['Desktop', 'Mobile'], tokens: parse(RESPONSIVE, 2) },
];

// Resuelve un valor (literal o alias) hasta el primitivo final. `self` evita auto-referencias
// cuando un alias tiene el mismo nombre que su primitivo (ej. radius/full).
const LOOKUP_ORDER = ['Primitives', 'Alias', 'Maps'];
export function resolve(value, self) {
  if (!value.startsWith('→')) return { value, root: null };
  const target = value.slice(1);
  for (const cn of LOOKUP_ORDER) {
    const col = COLLECTIONS.find((c) => c.name === cn);
    const t = col.tokens.find((x) => x.name === target && x !== self);
    if (t) {
      const r = resolve(t.values[0], t);
      return { value: r.value, root: r.root || t.name };
    }
  }
  return { value: '?', root: null };
}

export function unitFor(rootName) {
  if (!rootName) return '';
  if (/^(spacing|radius|border-width|font-size)\//.test(rootName)) return 'px';
  if (/^line-height\//.test(rootName)) return '%';
  return '';
}
