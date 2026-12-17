import { useId, useState } from 'react';
import Skeleton from '../Skeleton/Skeleton.jsx';
import styles from './Charts.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

// Etapa 3 (sin frame de Figma — pendiente de validar con diseño). Gráficos en SVG, sin dependencias, con elementos
// compartidos: ChartContainer (header + leyenda + estados), eje/grilla, tooltip y paleta categórica.
// Paleta (tokens `--color-accent-*`): se asigna por orden a cada serie; `series[i].color` la pisa. Nunca depender solo
// del color: cada gráfico expone un resumen accesible (`aria-label`) y la tabla de datos opcional (`showTable`).

export const SERIES_COLORS = [
  'var(--color-accent-indigo)', 'var(--color-accent-cyan)', 'var(--color-accent-green)',
  'var(--color-accent-amber)', 'var(--color-accent-violet)', 'var(--color-accent-pink)', 'var(--color-accent-red)',
];
const colorOf = (s, i) => s.color ?? SERIES_COLORS[i % SERIES_COLORS.length];
const defaultFormat = (n) => new Intl.NumberFormat('es-AR', { maximumFractionDigits: 2 }).format(n);

// Escala "linda": 0 → máximo redondeado, 4–5 marcas.
function niceScale(max) {
  if (!(max > 0)) return { max: 1, ticks: [0, 0.5, 1] };
  const exp = 10 ** Math.floor(Math.log10(max));
  const f = max / exp;
  const step = (f <= 1 ? 0.2 : f <= 2 ? 0.5 : f <= 5 ? 1 : 2) * exp;
  const top = Math.ceil(max / step) * step;
  const ticks = [];
  for (let v = 0; v <= top + step / 2; v += step) ticks.push(Number(v.toFixed(10)));
  return { max: top, ticks };
}

// Contenedor: título, descripción, acciones, leyenda y estados. `state`: default | loading | empty.
export default function ChartContainer({ title, description, actions, legend, showLegend = true, state = 'default', emptyText = 'No hay datos para mostrar.', children, className, height = 280 }) {
  return (
    <figure className={cx(styles.container, className)} aria-busy={state === 'loading' || undefined}>
      {(title || actions) && (
        <figcaption className={styles.header}>
          <div className={styles.headerText}>
            {title && <span className={styles.title}>{title}</span>}
            {description && <span className={styles.description}>{description}</span>}
          </div>
          {actions && <div className={styles.actions}>{actions}</div>}
        </figcaption>
      )}
      {state === 'loading' && <div className={styles.stateBox} style={{ height }}><Skeleton shape="rect" height={height - 24} /></div>}
      {state === 'empty' && <div className={styles.stateBox} style={{ height }}><p className={styles.empty}>{emptyText}</p></div>}
      {state === 'default' && children}
      {state === 'default' && showLegend && legend?.length > 0 && (
        <ul className={styles.legend} aria-label="Leyenda">
          {legend.map((l, i) => (
            <li key={l.label} className={styles.legendItem}>
              <span className={styles.swatch} style={{ background: colorOf(l, i) }} aria-hidden="true" />
              {l.label}
            </li>
          ))}
        </ul>
      )}
    </figure>
  );
}

function DataTable({ caption, columns, rows, format }) {
  return (
    <table className={styles.srOnly}>
      <caption>{caption}</caption>
      <thead><tr><th>Categoría</th>{columns.map((c) => <th key={c}>{c}</th>)}</tr></thead>
      <tbody>{rows.map((r) => <tr key={r.label}><th>{r.label}</th>{r.values.map((v, i) => <td key={i}>{format(v)}</td>)}</tr>)}</tbody>
    </table>
  );
}

function Tooltip({ tip }) {
  if (!tip) return null;
  return (
    <div className={styles.tooltip} style={{ left: `${tip.x}%`, top: `${tip.y}%` }} role="status">
      <strong>{tip.title}</strong>
      {tip.rows.map((r) => (
        <span key={r.label} className={styles.tipRow}><span className={styles.swatch} style={{ background: r.color }} aria-hidden="true" />{r.label}: {r.value}</span>
      ))}
    </div>
  );
}

const W = 480;
const PAD = { top: 12, right: 16, bottom: 32, left: 48 };

// BarChart: `data` [{ label, [serie.key]: número }], `series` [{ key, label, color? }].
// `orientation` vertical | horizontal; `stacked` apila las series. Las barras reciben foco y muestran el tooltip.
export function BarChart({ data, series, orientation = 'vertical', stacked = false, formatValue = defaultFormat, height = 280, ariaLabel, showTable = false, showGrid = true, showLabels = false, ...container }) {
  const id = useId();
  const [tip, setTip] = useState(null);
  const horizontal = orientation === 'horizontal';
  const H = height;
  const totals = data.map((d) => (stacked ? series.reduce((a, s) => a + (d[s.key] || 0), 0) : Math.max(...series.map((s) => d[s.key] || 0))));
  const { max, ticks } = niceScale(Math.max(0, ...totals));
  const pad = horizontal ? { ...PAD, left: 96, bottom: 28 } : PAD;
  const iw = W - pad.left - pad.right;
  const ih = H - pad.top - pad.bottom;
  const band = (horizontal ? ih : iw) / Math.max(1, data.length);
  const inner = stacked ? band * 0.6 : (band * 0.7) / series.length;
  const val = (v) => (v / max) * (horizontal ? iw : ih);
  const show = (d, i, cx0, cy0) => setTip({
    x: ((cx0) / W) * 100, y: ((cy0) / H) * 100, title: d.label,
    rows: series.map((s, si) => ({ label: s.label, color: colorOf(s, si), value: formatValue(d[s.key] || 0) })),
  });

  return (
    <ChartContainer legend={series.length > 1 ? series : undefined} height={height} {...container}>
      <div className={styles.plot}>
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaLabel ?? container.title} aria-describedby={showTable ? id : undefined} className={styles.svg}>
          {ticks.map((t) => {
            const p = horizontal ? pad.left + val(t) : pad.top + ih - val(t);
            return (
              <g key={t}>
                {showGrid && (horizontal ? <line x1={p} x2={p} y1={pad.top} y2={pad.top + ih} className={styles.grid} /> : <line x1={pad.left} x2={pad.left + iw} y1={p} y2={p} className={styles.grid} />)}
                <text className={styles.axis} x={horizontal ? p : pad.left - 8} y={horizontal ? H - 8 : p + 4} textAnchor={horizontal ? 'middle' : 'end'}>{formatValue(t)}</text>
              </g>
            );
          })}
          {data.map((d, i) => {
            const start = (horizontal ? pad.top : pad.left) + band * i;
            let acc = 0;
            return (
              <g key={d.label} tabIndex={0} aria-label={`${d.label}: ${series.map((s) => `${s.label} ${formatValue(d[s.key] || 0)}`).join(', ')}`}
                onMouseEnter={() => show(d, i, horizontal ? pad.left + val(totals[i]) : start + band / 2, horizontal ? start + band / 2 : pad.top + ih - val(totals[i]))}
                onFocus={() => show(d, i, horizontal ? pad.left + val(totals[i]) : start + band / 2, horizontal ? start + band / 2 : pad.top + ih - val(totals[i]))}
                onMouseLeave={() => setTip(null)} onBlur={() => setTip(null)} className={styles.group}>
                <rect x={horizontal ? pad.left : start} y={horizontal ? start : pad.top} width={horizontal ? iw : band} height={horizontal ? band : ih} className={styles.hit} />
                {series.map((s, si) => {
                  const v = d[s.key] || 0;
                  const len = val(v);
                  const off = stacked ? val(acc) : 0;
                  const thick = inner;
                  const pos = stacked ? (band - thick) / 2 : (band - inner * series.length) / 2 + inner * si;
                  acc += stacked ? v : 0;
                  const x = horizontal ? pad.left + off : start + pos;
                  const y = horizontal ? start + pos : pad.top + ih - off - len;
                  return (
                    <g key={s.key}>
                      <rect x={x} y={y} width={horizontal ? len : thick} height={horizontal ? thick : len} rx="3" fill={colorOf(s, si)} />
                      {showLabels && !stacked && <text className={styles.valueLabel} x={horizontal ? x + len + 4 : x + thick / 2} y={horizontal ? y + thick / 2 + 4 : y - 4} textAnchor={horizontal ? 'start' : 'middle'}>{formatValue(v)}</text>}
                    </g>
                  );
                })}
                <text className={styles.axis} x={horizontal ? pad.left - 8 : start + band / 2} y={horizontal ? start + band / 2 + 4 : H - 10} textAnchor={horizontal ? 'end' : 'middle'}>{d.label}</text>
              </g>
            );
          })}
          <line x1={pad.left} x2={horizontal ? pad.left : pad.left + iw} y1={horizontal ? pad.top : pad.top + ih} y2={pad.top + ih} className={styles.baseline} />
        </svg>
        <Tooltip tip={tip} />
      </div>
      {showTable && <div id={id}><DataTable caption={ariaLabel ?? container.title ?? 'Datos del gráfico'} columns={series.map((s) => s.label)} rows={data.map((d) => ({ label: d.label, values: series.map((s) => d[s.key] || 0) }))} format={formatValue} /></div>}
    </ChartContainer>
  );
}

// LineChart: mismos `data` / `series`. `area` rellena bajo la línea (Area chart); `stacked` apila las áreas; `smooth` curva.
export function LineChart({ data, series, area = false, stacked = false, smooth = false, formatValue = defaultFormat, height = 280, ariaLabel, showTable = false, showGrid = true, showPoints = true, ...container }) {
  const id = useId();
  const [tip, setTip] = useState(null);
  const H = height;
  const stackedVals = data.map((d) => { let a = 0; return series.map((s) => (a += d[s.key] || 0)); });
  const top = Math.max(0, ...(stacked ? stackedVals.map((v) => v[v.length - 1]) : data.flatMap((d) => series.map((s) => d[s.key] || 0))));
  const { max, ticks } = niceScale(top);
  const iw = W - PAD.left - PAD.right;
  const ih = H - PAD.top - PAD.bottom;
  const px = (i) => PAD.left + (data.length === 1 ? iw / 2 : (iw * i) / (data.length - 1));
  const py = (v) => PAD.top + ih - (v / max) * ih;
  const y = (i, si) => py(stacked ? stackedVals[i][si] : data[i][series[si].key] || 0);
  const path = (si) => data.map((_, i) => [px(i), y(i, si)]).reduce((acc, [x, yy], i, arr) => {
    if (i === 0) return `M${x},${yy}`;
    if (!smooth) return `${acc} L${x},${yy}`;
    const [x0, y0] = arr[i - 1];
    const mx = (x0 + x) / 2;
    return `${acc} C${mx},${y0} ${mx},${yy} ${x},${yy}`;
  }, '');
  const areaPath = (si) => {
    const base = si > 0 && stacked ? data.map((_, i) => [px(i), y(i, si - 1)]).reverse() : data.map((_, i) => [px(i), PAD.top + ih]).reverse();
    return `${path(si)} L${base.map(([x, yy]) => `${x},${yy}`).join(' L')} Z`;
  };
  const show = (i) => setTip({
    x: (px(i) / W) * 100, y: (Math.min(...series.map((_, si) => y(i, si))) / H) * 100, title: data[i].label,
    rows: series.map((s, si) => ({ label: s.label, color: colorOf(s, si), value: formatValue(data[i][s.key] || 0) })),
  });
  const step = Math.ceil(data.length / 8);

  return (
    <ChartContainer legend={series.length > 1 ? series : undefined} height={height} {...container}>
      <div className={styles.plot}>
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaLabel ?? container.title} aria-describedby={showTable ? id : undefined} className={styles.svg}>
          {ticks.map((t) => (
            <g key={t}>
              {showGrid && <line x1={PAD.left} x2={PAD.left + iw} y1={py(t)} y2={py(t)} className={styles.grid} />}
              <text className={styles.axis} x={PAD.left - 8} y={py(t) + 4} textAnchor="end">{formatValue(t)}</text>
            </g>
          ))}
          {data.map((d, i) => (i % step === 0 ? <text key={d.label} className={styles.axis} x={px(i)} y={H - 10} textAnchor="middle">{d.label}</text> : null))}
          {area && [...series.keys()].reverse().map((si) => <path key={`a${si}`} d={areaPath(si)} fill={colorOf(series[si], si)} opacity={stacked ? 0.85 : 0.18} />)}
          {series.map((s, si) => <path key={s.key} d={path(si)} fill="none" stroke={colorOf(s, si)} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />)}
          {data.map((d, i) => (
            <g key={`p${i}`} tabIndex={0} onMouseEnter={() => show(i)} onFocus={() => show(i)} onMouseLeave={() => setTip(null)} onBlur={() => setTip(null)} className={styles.group}
              aria-label={`${d.label}: ${series.map((s) => `${s.label} ${formatValue(d[s.key] || 0)}`).join(', ')}`}>
              <rect x={px(i) - iw / data.length / 2} y={PAD.top} width={iw / data.length} height={ih} className={styles.hit} />
              {showPoints && series.map((s, si) => <circle key={s.key} cx={px(i)} cy={y(i, si)} r={tip?.title === d.label ? 5 : 3} fill="var(--color-surface-default)" stroke={colorOf(s, si)} strokeWidth="2" />)}
            </g>
          ))}
          <line x1={PAD.left} x2={PAD.left + iw} y1={PAD.top + ih} y2={PAD.top + ih} className={styles.baseline} />
        </svg>
        <Tooltip tip={tip} />
      </div>
      {showTable && <div id={id}><DataTable caption={ariaLabel ?? container.title ?? 'Datos del gráfico'} columns={series.map((s) => s.label)} rows={data.map((d) => ({ label: d.label, values: series.map((s) => d[s.key] || 0) }))} format={formatValue} /></div>}
    </ChartContainer>
  );
}

// PieChart / DonutChart: `data` [{ label, value, color? }]. `donut` abre el centro; `centerLabel` / `centerValue` van en el hueco.
export function PieChart({ data, donut = false, centerLabel, centerValue, formatValue = defaultFormat, size = 220, ariaLabel, showTable = false, ...container }) {
  const id = useId();
  const [tip, setTip] = useState(null);
  const total = data.reduce((a, d) => a + d.value, 0);
  const R = size / 2 - 4;
  const r = donut ? R * 0.62 : 0;
  const c = size / 2;
  let angle = -Math.PI / 2;
  const slices = data.map((d, i) => {
    const frac = total ? d.value / total : 0;
    const a0 = angle;
    const a1 = angle + frac * Math.PI * 2;
    angle = a1;
    const large = a1 - a0 > Math.PI ? 1 : 0;
    const pt = (rad, a) => [c + rad * Math.cos(a), c + rad * Math.sin(a)];
    const full = frac > 0.9999;
    const [x0, y0] = pt(R, a0); const [x1, y1] = pt(R, full ? a0 + 0.001 : a1);
    const [xi1, yi1] = pt(r, full ? a0 + 0.001 : a1); const [xi0, yi0] = pt(r, a0);
    const dPath = r
      ? `M${x0},${y0} A${R},${R} 0 ${large} 1 ${x1},${y1} L${xi1},${yi1} A${r},${r} 0 ${large} 0 ${xi0},${yi0} Z`
      : `M${c},${c} L${x0},${y0} A${R},${R} 0 ${large} 1 ${x1},${y1} Z`;
    return { d, i, frac, dPath, color: colorOf(d, i) };
  });
  const legend = data.map((d, i) => ({ label: `${d.label} (${total ? Math.round((d.value / total) * 100) : 0}%)`, color: colorOf(d, i) }));

  return (
    <ChartContainer legend={legend} height={size} {...container}>
      <div className={cx(styles.plot, styles.pie)} style={{ maxWidth: size }}>
        <svg viewBox={`0 0 ${size} ${size}`} role="img" aria-label={ariaLabel ?? container.title} aria-describedby={showTable ? id : undefined} className={styles.svg}>
          {slices.map((s) => (
            <path key={s.d.label} d={s.dPath} fill={s.color} stroke="var(--color-surface-default)" strokeWidth="2" tabIndex={0} className={styles.group}
              aria-label={`${s.d.label}: ${formatValue(s.d.value)} (${Math.round(s.frac * 100)}%)`}
              onMouseEnter={() => setTip({ x: 50, y: 4, title: s.d.label, rows: [{ label: 'Valor', color: s.color, value: `${formatValue(s.d.value)} (${Math.round(s.frac * 100)}%)` }] })}
              onFocus={() => setTip({ x: 50, y: 4, title: s.d.label, rows: [{ label: 'Valor', color: s.color, value: `${formatValue(s.d.value)} (${Math.round(s.frac * 100)}%)` }] })}
              onMouseLeave={() => setTip(null)} onBlur={() => setTip(null)} />
          ))}
        </svg>
        {donut && (centerValue || centerLabel) && (
          <div className={styles.center}>
            {centerValue && <span className={styles.centerValue}>{centerValue}</span>}
            {centerLabel && <span className={styles.centerLabel}>{centerLabel}</span>}
          </div>
        )}
        <Tooltip tip={tip} />
      </div>
      {showTable && <div id={id}><DataTable caption={ariaLabel ?? container.title ?? 'Datos del gráfico'} columns={['Valor']} rows={data.map((d) => ({ label: d.label, values: [d.value] }))} format={formatValue} /></div>}
    </ChartContainer>
  );
}
