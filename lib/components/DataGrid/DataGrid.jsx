import { useMemo, useRef, useEffect, useState, useId } from 'react';
import { Icon } from '../../icons/icons.jsx';
import TextField from '../Input/TextField/TextField.jsx';
import Button from '../Button/Button.jsx';
import Pagination from '../Pagination/Pagination.jsx';
import Dropdown from '../Input/Dropdown/Dropdown.jsx';
import Popover from '../Popover/Popover.jsx';
import Menu from '../Menu/Menu.jsx';
import Checkbox from '../Checkbox/Checkbox.jsx';
import styles from './DataGrid.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

function cellText(row, key) {
  const value = row[key];
  return value && typeof value === 'object' ? value.label : value;
}

// Orden: números como números, el resto como texto (sin distinguir mayúsculas ni tildes, con
// números "naturales": 2 antes que 10). Los vacíos van siempre al final.
function compareValues(a, b) {
  const empty = (v) => v === undefined || v === null || v === '';
  if (empty(a) && empty(b)) return 0;
  if (empty(a)) return 1;
  if (empty(b)) return -1;
  if (typeof a === 'number' && typeof b === 'number') return a - b;
  return String(a).localeCompare(String(b), 'es', { numeric: true, sensitivity: 'base' });
}

// Totales por columna: `col.summary` = 'sum' | 'avg' | 'min' | 'max' | 'count' | (rows) => valor.
function aggregate(kind, rows, col) {
  if (typeof kind === 'function') return kind(rows);
  if (kind === 'count') return rows.length;
  const nums = rows.map((r) => Number(cellText(r, col.key))).filter(Number.isFinite);
  if (!nums.length) return null;
  if (kind === 'sum') return nums.reduce((a, b) => a + b, 0);
  if (kind === 'avg') return nums.reduce((a, b) => a + b, 0) / nums.length;
  if (kind === 'min') return Math.min(...nums);
  if (kind === 'max') return Math.max(...nums);
  return null;
}
const formatSummary = (col, v) => (v == null ? '' : col.summaryFormat ? col.summaryFormat(v) : typeof v === 'number' ? v.toLocaleString('es-AR', { maximumFractionDigits: 2 }) : v);

// Exportación CSV en el navegador: BOM para que Excel respete tildes y separador configurable (`;` por defecto, el de Excel en español).
function downloadCsv(filename, columns, rows, delimiter) {
  const esc = (v) => { const t = String(v ?? ''); return new RegExp(`["\\n\\r${delimiter}]`).test(t) ? `"${t.replace(/"/g, '""')}"` : t; };
  const lines = [columns.map((c) => esc(c.label)).join(delimiter), ...rows.map((r) => columns.map((c) => esc(c.exportValue ? c.exportValue(r) : cellText(r, c.key))).join(delimiter))];
  const url = URL.createObjectURL(new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 0);
}

function RowCheckbox({ checked, indeterminate = false, onChange, ariaLabel }) {
  const ref = useRef(null);
  useEffect(() => {
    if (ref.current) ref.current.indeterminate = indeterminate;
  }, [indeterminate]);

  return (
    <label className={styles.checkbox}>
      <input
        ref={ref}
        type="checkbox"
        checked={checked}
        onChange={onChange}
        aria-label={ariaLabel}
      />
      <span className={cx(styles.checkboxBox, (checked || indeterminate) && styles.checkboxChecked)}>
        {checked && !indeterminate && (
          <svg viewBox="0 0 13 13" width="13" height="13" fill="none">
            <path d="M10.8333 3.25L4.875 9.20833L2.16667 6.5" stroke="white" strokeWidth="1.89583" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
        {indeterminate && <span className={styles.checkboxDash} />}
      </span>
    </label>
  );
}

function ActionButton({ icon, label, onClick }) {
  return (
    <button type="button" className={styles.actionButton} onClick={onClick} aria-label={label} title={label}>
      <Icon name={icon} size={16} />
    </button>
  );
}

// Celda editable. `col.editor`: 'text' (default) | 'number' | 'date' | 'select' (con `col.options`) | 'checkbox'.
// Texto / número / fecha / select: doble clic (o Enter con foco) abre el editor; Enter o salir del campo confirma, Esc cancela.
// Checkbox: siempre visible, confirma al tocarlo.
function EditableCell({ col, value, onCommit }) {
  const type = col.editor ?? 'text';
  const label = col.label;
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState('');
  const shown = type === 'select' ? (col.options ?? []).find((o) => String(o.value) === String(value))?.label ?? value : type === 'checkbox' ? '' : value;
  if (type === 'checkbox') {
    return <RowCheckbox checked={Boolean(value)} onChange={(e) => onCommit(e.target.checked)} ariaLabel={`${label}: ${value ? 'sí' : 'no'}`} />;
  }
  const start = () => { setDraft(value ?? ''); setEditing(true); };
  const commit = (v = draft) => {
    setEditing(false);
    const next = type === 'number' && v !== '' ? Number(v) : v;
    if (String(next) !== String(value ?? '')) onCommit(next);
  };
  const key = (e) => { if (e.key === 'Enter') commit(); else if (e.key === 'Escape') setEditing(false); };
  if (editing && type === 'select') {
    return (
      <select autoFocus className={styles.cellInput} aria-label={label} value={draft} onChange={(e) => commit(e.target.value)} onBlur={() => setEditing(false)} onKeyDown={(e) => { if (e.key === 'Escape') setEditing(false); }}>
        {(col.options ?? []).map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    );
  }
  if (editing) {
    return <input autoFocus type={type === 'number' ? 'number' : type === 'date' ? 'date' : 'text'} className={styles.cellInput} value={draft} aria-label={label} onChange={(e) => setDraft(e.target.value)} onBlur={() => commit()} onKeyDown={key} />;
  }
  return (
    <button type="button" className={styles.cellEdit} onDoubleClick={start} onKeyDown={(e) => { if (e.key === 'Enter') start(); }} title="Doble clic para editar" aria-label={`${label}: ${shown ?? 'vacío'}. Editar`}>
      <span className={styles.cellText}>{shown}</span>
    </button>
  );
}

function RowRadio({ checked, onChange, ariaLabel, name }) {
  return <input type="radio" name={name} className={styles.radio} checked={checked} onChange={onChange} aria-label={ariaLabel} />;
}

const ALIGN_CLASS = { right: 'alignRight', center: 'alignCenter' };
const DENSITY_CLASS = { compact: 'densityCompact', relaxed: 'densityRelaxed' };


// Sin frame de Figma para lo agregado sobre la base (orden, paginación, carga, densidad, encabezado
// fijo, acciones en lote, alineación, semántica de tabla): ver CLAUDE.md. Todo es opcional y los
// defaults conservan el comportamiento anterior.
export default function DataGrid({
  columns,
  rows,
  selectable = false,
  selectionMode = 'multiple',
  onSelectionChange,
  actions,
  bulkActions,
  searchPlaceholder = 'Buscar...',
  searchable = true,
  toolbar,
  bordered = true,
  emptyMessage = 'No se encontraron resultados.',
  ariaLabel,
  rowLabel,
  defaultSort,
  onSortChange,
  pageSize: pageSizeProp,
  pageSizeOptions,
  onPageSizeChange,
  page: pageProp,
  onPageChange,
  serverSide = false,
  totalRows,
  onQueryChange,
  totals,
  totalsLabel,
  summaryScope = 'all',
  exportable,
  loading = false,
  loadingRows = 5,
  density = 'default',
  maxHeight,
  renderExpanded,
  columnsMenu = false,
  filters,
  emptyState,
  rowMenu,
  onCellEdit,
}) {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(() => new Set());
  const [sort, setSort] = useState(defaultSort ?? null); // { key, direction: 'asc' | 'desc' } | null
  const [pageState, setPageState] = useState(1);
  const [sizeState, setSizeState] = useState(pageSizeProp);
  useEffect(() => { setSizeState(pageSizeProp); }, [pageSizeProp]);
  const pageSize = sizeState;
  const page = pageProp ?? pageState;
  const goPage = (p) => { if (p === page) return; setPageState(p); onPageChange?.(p); };
  const [debSearch, setDebSearch] = useState('');
  const [exportBusy, setExportBusy] = useState(false);
  const [expanded, setExpanded] = useState(() => new Set());
  const [hidden, setHidden] = useState(() => new Set());
  const [colsOpen, setColsOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(null);
  const [filterValues, setFilterValues] = useState({});
  const allColumns = columns;
  columns = useMemo(() => allColumns.filter((c) => !hidden.has(c.key)), [allColumns, hidden]);

  const single = selectable && selectionMode === 'single';
  const [widths, setWidths] = useState({});
  const gridId = useId();

  // Ancho efectivo: el arrastrado (resizable) o el `width` de la columna. Las columnas fijas necesitan un ancho (default 140).
  const widthOf = (col) => widths[col.key] ?? col.width;
  const hasActions0 = (Array.isArray(actions) && actions.length > 0) || Boolean(rowMenu);
  const SEL_W = 56, EXP_W = 40, ACT_W = 132;
  const anyLeft = columns.some((c) => c.fixed === 'left');
  const anyRight = columns.some((c) => c.fixed === 'right');
  const offsets = {};
  {
    let run = 0;
    if (anyLeft) { run = (selectable ? SEL_W : 0) + (renderExpanded ? EXP_W : 0); }
    columns.forEach((c) => { if (c.fixed === 'left') { offsets[c.key] = run; run += widthOf(c) ?? 140; } });
    run = anyRight && hasActions0 ? ACT_W : 0;
    [...columns].reverse().forEach((c) => { if (c.fixed === 'right') { offsets[c.key] = run; run += widthOf(c) ?? 140; } });
  }
  const colStyle = (col) => {
    const w = widthOf(col);
    const base = w ? { width: w, flexShrink: 0 } : col.minWidth ? { minWidth: col.minWidth } : col.fixed ? { width: 140, flexShrink: 0 } : {};
    if (col.fixed === 'left') return { ...base, left: offsets[col.key] };
    if (col.fixed === 'right') return { ...base, right: offsets[col.key] };
    return base;
  };
  const fixedClass = (col) => (col.fixed ? cx(styles.fixed, col.fixed === 'left' ? styles.fixedLeft : styles.fixedRight) : undefined);
  const lead = anyLeft ? styles.fixedLeftLead : undefined;
  const startResize = (e, col) => {
    e.preventDefault();
    const startX = e.clientX;
    const startW = e.currentTarget.parentElement.getBoundingClientRect().width;
    const min = col.minWidth ?? 64;
    const move = (ev) => setWidths((p) => ({ ...p, [col.key]: Math.max(min, Math.round(startW + ev.clientX - startX)) }));
    const up = () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };
  const keyResize = (e, col) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    const w = e.currentTarget.parentElement.getBoundingClientRect().width;
    setWidths((p) => ({ ...p, [col.key]: Math.max(col.minWidth ?? 64, Math.round(w + (e.key === 'ArrowRight' ? 16 : -16))) }));
  };

  // En modo servidor la búsqueda se envía con 300 ms de espera (no en cada tecla).
  useEffect(() => {
    if (!serverSide) return undefined;
    const t = setTimeout(() => { if (search !== debSearch) { setDebSearch(search); goPage(1); } }, 300);
    return () => clearTimeout(t);
  }, [search, serverSide]); // eslint-disable-line react-hooks/exhaustive-deps
  const querySearch = serverSide ? debSearch : search;

  const columnByKey = useMemo(() => Object.fromEntries(columns.map((c) => [c.key, c])), [columns]);

  const filteredRows = useMemo(() => {
    if (serverSide) return rows; // el servidor ya filtró
    const q = search.trim().toLowerCase();
    const active = Object.entries(filterValues).filter(([, v]) => v);
    return rows.filter((row) => {
      if (!active.every(([key, v]) => String(cellText(row, key) ?? '') === v)) return false;
      return !q || columns.some((col) => String(cellText(row, col.key) ?? '').toLowerCase().includes(q));
    });
  }, [rows, columns, search, filterValues, serverSide]);

  const sortedRows = useMemo(() => {
    const col = sort && columnByKey[sort.key];
    if (serverSide || !col) return filteredRows; // en modo servidor el orden lo aplica el servidor
    const valueOf = (row) => (col.sortValue ? col.sortValue(row) : cellText(row, col.key));
    const dir = sort.direction === 'desc' ? -1 : 1;
    return [...filteredRows].sort((a, b) => dir * compareValues(valueOf(a), valueOf(b)));
  }, [filteredRows, sort, columnByKey, serverSide]);

  const totalCount = serverSide ? (totalRows ?? rows.length) : sortedRows.length;
  const totalPages = pageSize ? Math.max(1, Math.ceil(totalCount / pageSize)) : 1;
  const currentPage = Math.min(page, totalPages);
  const visibleRows = serverSide ? rows : pageSize ? sortedRows.slice((currentPage - 1) * pageSize, currentPage * pageSize) : sortedRows;

  // Buscar, ordenar o filtrar vuelve a la primera página (en los manejadores: `goPage(1)`), y todo cambio de consulta
  // se informa UNA vez por `onQueryChange({ page, pageSize, sort, search, filters })` — la vía recomendada en modo servidor.
  const activeFilters = Object.fromEntries(Object.entries(filterValues).filter(([, v]) => v));
  const lastQuery = useRef(null);
  useEffect(() => {
    const q = { page: currentPage, pageSize: pageSize ?? null, sort, search: querySearch.trim(), filters: activeFilters };
    const key = JSON.stringify(q);
    if (lastQuery.current === null) { lastQuery.current = key; return; }
    if (key !== lastQuery.current) { lastQuery.current = key; onQueryChange?.(q); }
  });

  const allSelected = visibleRows.length > 0 && visibleRows.every((row) => selected.has(row.id));
  const someSelected = !allSelected && visibleRows.some((row) => selected.has(row.id));

  function updateSelection(next) {
    setSelected(next);
    onSelectionChange?.([...next]);
  }

  function toggleRow(id) {
    if (single) { updateSelection(new Set([id])); return; }
    const next = new Set(selected);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    updateSelection(next);
  }

  // "Seleccionar todo" opera sobre las filas visibles (de la página actual, tras buscar y ordenar);
  // la selección de filas que no se ven se conserva.
  function toggleAll() {
    const next = new Set(selected);
    if (allSelected) {
      visibleRows.forEach((row) => next.delete(row.id));
    } else {
      visibleRows.forEach((row) => next.add(row.id));
    }
    updateSelection(next);
  }

  // Sin orden → ascendente → descendente → sin orden.
  function toggleSort(key) {
    let next;
    if (!sort || sort.key !== key) next = { key, direction: 'asc' };
    else if (sort.direction === 'asc') next = { key, direction: 'desc' };
    else next = null;
    setSort(next);
    goPage(1);
    onSortChange?.(next);
  }

  const hasActions = (Array.isArray(actions) && actions.length > 0) || Boolean(rowMenu);
  const hasFilters = Array.isArray(filters) && filters.length > 0;
  const filtersActive = Object.values(filterValues).some(Boolean);
  const toggleExpanded = (id) => setExpanded((prev) => { const n = new Set(prev); if (n.has(id)) n.delete(id); else n.add(id); return n; });
  const hasBulk = selectable && Array.isArray(bulkActions) && bulkActions.length > 0 && selected.size > 0;
  const exportCfg = exportable ? (exportable === true ? {} : exportable) : null;
  const showToolbar = searchable || Boolean(toolbar) || hasBulk || hasFilters || columnsMenu || Boolean(exportCfg);
  // Exportar: con `exportable.onExport(format, { columns, rows, query })` la pantalla resuelve todo (obligatorio en modo
  // servidor y para formatos que no sean CSV; puede devolver una promesa y el botón queda en carga). Sin `onExport`, CSV en el navegador
  // con TODAS las filas filtradas y ordenadas (no solo la página) y las columnas visibles.
  const exportColumns = columns.filter((c) => c.exportable !== false);
  async function runExport(format, cfg) {
    const query = { page: currentPage, pageSize: pageSize ?? null, sort, search: querySearch.trim(), filters: activeFilters };
    if (cfg.onExport) {
      setExportBusy(true);
      try { await cfg.onExport(format, { columns: exportColumns, rows: serverSide ? undefined : sortedRows, query }); } finally { setExportBusy(false); }
      return;
    }
    if (format === 'csv' && !serverSide) downloadCsv(`${cfg.filename ?? 'exportacion'}.csv`, exportColumns, sortedRows, cfg.delimiter ?? ';');
  }

  // Fila de totales: columnas con `summary` (se calcula sobre todas las filas filtradas, o solo la página con summaryScope="page"),
  // o valores ya calculados por el servidor en `totals` ({ [key]: valor }), que mandan sobre el cálculo local.
  const hasSummary = columns.some((c) => c.summary) || Boolean(totals);
  const summarySource = summaryScope === 'page' || serverSide ? visibleRows : sortedRows;
  const totalsPageOnly = summaryScope === 'page' || (serverSide && !totals);
  const totalsValues = useMemo(() => {
    if (!hasSummary) return {};
    const out = {};
    columns.forEach((c) => { out[c.key] = totals && totals[c.key] !== undefined ? totals[c.key] : c.summary ? aggregate(c.summary, summarySource, c) : null; });
    return out;
  }, [hasSummary, columns, totals, summarySource]);
  const labelOf = (row) => {
    const text = rowLabel ? rowLabel(row) : cellText(row, columns[0]?.key);
    return `Seleccionar ${text ?? `fila ${row.id}`}`;
  };

  return (
    <div className={cx(styles.root, styles[DENSITY_CLASS[density]])}>
      <div className={cx(styles.grid, !bordered && styles.gridBorderless)}>
        {showToolbar && (
          <div className={cx(styles.toolbar, hasBulk && styles.toolbarBulk)}>
            {hasBulk ? (
              <div className={styles.bulkBar} role="region" aria-label="Acciones en lote">
                <div className={styles.bulkLeft}>
                  <button type="button" className={styles.bulkCheck} onClick={() => updateSelection(new Set())} aria-label="Deseleccionar todo">
                    <span className={styles.bulkDash} />
                  </button>
                  <span className={styles.bulkCount} role="status">
                    {selected.size} {selected.size === 1 ? 'seleccionada' : 'seleccionadas'}
                  </span>
                </div>
                <div className={styles.bulkActions}>
                  {bulkActions.map((action) => (
                    <Button
                      key={action.key ?? action.label}
                      variant="secondary"
                      iconStart={action.icon}
                      onClick={() => action.onClick([...selected])}
                    >
                      {action.label}
                    </Button>
                  ))}
                  <Button variant="tertiary" onClick={() => updateSelection(new Set())}>
                    Cancelar
                  </Button>
                </div>
              </div>
            ) : (
              <>
                {(toolbar || hasFilters) && (
                  <div className={styles.toolbarSlot}>
                    {toolbar}
                    {hasFilters && filters.map((f) => (
                      <div key={f.key} className={styles.filter}>
                        <Dropdown
                          placeholder={f.label}
                          aria-label={`Filtrar por ${f.label}`}
                          options={[{ value: '', label: `${f.label}: todos` }, ...f.options]}
                          value={filterValues[f.key] ?? ''}
                          onChange={(e) => { setFilterValues((prev) => ({ ...prev, [f.key]: e.target.value })); goPage(1); }}
                        />
                      </div>
                    ))}
                    {filtersActive && <Button variant="tertiary" onClick={() => { setFilterValues({}); goPage(1); }}>Limpiar filtros</Button>}
                  </div>
                )}
                {(searchable || columnsMenu || exportCfg) && <div className={styles.toolbarRight}>
                {searchable && (
                  <TextField
                    className={styles.search}
                    type="search"
                    placeholder={searchPlaceholder}
                    value={search}
                    onChange={(e) => { setSearch(e.target.value); if (!serverSide) goPage(1); }}
                    aria-label={searchPlaceholder}
                  />
                )}
                {columnsMenu && (
                  <Popover
                    open={colsOpen}
                    onOpenChange={setColsOpen}
                    placement="bottom-end"
                    label="Columnas visibles"
                    trigger={(p) => <Button variant="secondary" iconStart="bi-grid-3x3-gap" {...p}>Columnas</Button>}
                  >
                    <div className={styles.colsList}>
                      {allColumns.map((c) => (
                        <Checkbox
                          key={c.key}
                          label={c.label}
                          checked={!hidden.has(c.key)}
                          disabled={!hidden.has(c.key) && columns.length === 1}
                          onChange={() => setHidden((prev) => { const n = new Set(prev); if (n.has(c.key)) n.delete(c.key); else n.add(c.key); return n; })}
                        />
                      ))}
                    </div>
                  </Popover>
                )}
                {exportCfg && (() => {
                  const formats = exportCfg.formats ?? [{ id: 'csv', label: 'CSV' }];
                  const run = (format) => runExport(format, exportCfg);
                  const trigger = (p) => <Button variant="secondary" iconStart="bi-download" loading={exportBusy} {...p}>Exportar</Button>;
                  return formats.length > 1
                    ? <Menu placement="bottom-end" aria-label="Formato de exportación" items={formats.map((f) => ({ id: f.id, label: f.label, icon: f.icon ?? (f.id === 'csv' ? 'bi-filetype-csv' : 'bi-file-earmark-spreadsheet'), onSelect: () => run(f.id) }))} trigger={trigger} />
                    : trigger({ onClick: () => run(formats[0].id) });
                })()}
                </div>}
              </>
            )}
          </div>
        )}

        <div className={styles.scroll} style={maxHeight ? { maxHeight } : undefined}>
          <div className={styles.table} role="table" aria-label={ariaLabel} aria-busy={loading || undefined}>
            <div className={cx(styles.headerRow, maxHeight && styles.headerSticky)} role="row">
              {selectable && (
                <div className={cx(styles.cell, styles.checkboxCell, anyLeft && styles.fixed, lead)} style={anyLeft ? { left: 0 } : undefined} role="columnheader">
                  {single ? <span className={styles.srOnly}>Seleccionar</span> : <RowCheckbox checked={allSelected} indeterminate={someSelected} onChange={toggleAll} ariaLabel="Seleccionar todo" />}
                </div>
              )}
              {renderExpanded && <div className={cx(styles.cell, styles.expandCell, anyLeft && styles.fixed, lead)} style={anyLeft ? { left: selectable ? SEL_W : 0 } : undefined} role="columnheader"><span className={styles.srOnly}>Expandir</span></div>}
              {columns.map((col) => {
                const direction = sort?.key === col.key ? sort.direction : null;
                return (
                  <div
                    key={col.key}
                    role="columnheader"
                    aria-sort={col.sortable ? (direction === 'asc' ? 'ascending' : direction === 'desc' ? 'descending' : 'none') : undefined}
                    className={cx(styles.cell, styles.headerCell, !widthOf(col) && !col.fixed && styles.cellFlex, styles[ALIGN_CLASS[col.align]], fixedClass(col), col.resizable && styles.resizable, col.filterable && styles.hasFilter)}
                    style={colStyle(col)}
                  >
                    {col.sortable ? (
                      <button type="button" className={styles.sortButton} onClick={() => toggleSort(col.key)}>
                        <span className={styles.sortLabel}>{col.label}</span>
                        <Icon
                          name={direction === 'asc' ? 'bi-arrow-up' : direction === 'desc' ? 'bi-arrow-down' : 'bi-arrow-down-up'}
                          size={14}
                          className={cx(styles.sortIcon, direction && styles.sortIconActive)}
                          aria-hidden="true"
                        />
                      </button>
                    ) : (
                      col.label
                    )}
                    {col.filterable && (
                      <Popover
                        open={filterOpen === col.key}
                        onOpenChange={(o) => setFilterOpen(o ? col.key : null)}
                        label={`Filtrar ${col.label}`}
                        trigger={(p) => (
                          <button type="button" className={cx(styles.headerFilter, filterValues[col.key] && styles.headerFilterOn)} aria-label={`Filtrar por ${col.label}`} title={`Filtrar por ${col.label}`} {...p}>
                            <Icon name={filterValues[col.key] ? 'bi-funnel-fill' : 'bi-funnel'} size={14} />
                          </button>
                        )}
                      >
                        <div className={styles.filterPanel}>
                          <Dropdown
                            placeholder={col.label}
                            aria-label={`Valor de ${col.label}`}
                            options={[{ value: '', label: 'Todos' }, ...(col.filterOptions ?? [...new Set(rows.map((r) => String(cellText(r, col.key) ?? '')).filter(Boolean))].sort().map((v) => ({ value: v, label: v })))]}
                            value={filterValues[col.key] ?? ''}
                            onChange={(e) => { setFilterValues((prev) => ({ ...prev, [col.key]: e.target.value })); goPage(1); setFilterOpen(null); }}
                          />
                        </div>
                      </Popover>
                    )}
                    {col.resizable && (
                      <span
                        role="separator"
                        aria-orientation="vertical"
                        aria-label={`Ancho de ${col.label}`}
                        tabIndex={0}
                        className={styles.resizeHandle}
                        onPointerDown={(e) => startResize(e, col)}
                        onKeyDown={(e) => keyResize(e, col)}
                      />
                    )}
                  </div>
                );
              })}
              {hasActions && (
                <div className={cx(styles.cell, styles.headerCell, styles.actionsCell, anyRight && styles.fixed, anyRight && styles.fixedRight)} style={anyRight ? { right: 0 } : undefined} role="columnheader">Acciones</div>
              )}
            </div>

            {loading &&
              Array.from({ length: loadingRows }, (_, i) => (
                <div key={`sk-${i}`} className={styles.row} role="row" aria-hidden="true">
                  {selectable && (
                    <div className={cx(styles.cell, styles.checkboxCell)} role="cell"><span className={cx(styles.skeleton, styles.skeletonBox)} /></div>
                  )}
                  {renderExpanded && <div className={cx(styles.cell, styles.expandCell)} role="cell" />}
                  {columns.map((col) => (
                    <div key={col.key} role="cell" className={cx(styles.cell, !widthOf(col) && !col.fixed && styles.cellFlex, styles[ALIGN_CLASS[col.align]], fixedClass(col))} style={colStyle(col)}>
                      <span className={styles.skeleton} />
                    </div>
                  ))}
                  {hasActions && (
                    <div className={cx(styles.cell, styles.actionsCell)} role="cell"><span className={cx(styles.skeleton, styles.skeletonShort)} /></div>
                  )}
                </div>
              ))}

            {!loading &&
              visibleRows.map((row) => {
                const isSelected = selected.has(row.id);
                const isOpen = expanded.has(row.id);
                return (
                  <div key={row.id} className={styles.rowGroup}>
                  <div role="row" aria-selected={selectable ? isSelected : undefined} aria-expanded={renderExpanded ? isOpen : undefined} className={cx(styles.row, isSelected && styles.rowSelected, isOpen && styles.rowOpen)}>
                    {selectable && (
                      <div className={cx(styles.cell, styles.checkboxCell, anyLeft && styles.fixed, lead)} style={anyLeft ? { left: 0 } : undefined} role="cell">
                        {single ? <RowRadio name={gridId} checked={isSelected} onChange={() => toggleRow(row.id)} ariaLabel={labelOf(row)} /> : <RowCheckbox checked={isSelected} onChange={() => toggleRow(row.id)} ariaLabel={labelOf(row)} />}
                      </div>
                    )}
                    {renderExpanded && (
                      <div className={cx(styles.cell, styles.expandCell, anyLeft && styles.fixed, lead)} style={anyLeft ? { left: selectable ? SEL_W : 0 } : undefined} role="cell">
                        <button type="button" className={styles.actionButton} onClick={() => toggleExpanded(row.id)} aria-expanded={isOpen} aria-label={`${isOpen ? 'Contraer' : 'Expandir'} ${rowLabel ? rowLabel(row) : `fila ${row.id}`}`}>
                          <Icon name={isOpen ? 'bi-chevron-up' : 'bi-chevron-down'} size={16} />
                        </button>
                      </div>
                    )}
                    {columns.map((col) => (
                      <div
                        key={col.key}
                        role="cell"
                        className={cx(styles.cell, !widthOf(col) && !col.fixed && styles.cellFlex, styles[ALIGN_CLASS[col.align]], fixedClass(col))}
                        style={colStyle(col)}
                      >
                        {col.render ? col.render(row) : col.editable && onCellEdit ? (
                          <EditableCell col={col} value={row[col.key]} onCommit={(v) => onCellEdit(row, col.key, v)} />
                        ) : <span className={styles.cellText}>{row[col.key]}</span>}
                      </div>
                    ))}
                    {hasActions && (
                      <div className={cx(styles.cell, styles.actionsCell, anyRight && styles.fixed, anyRight && styles.fixedRight)} style={anyRight ? { right: 0 } : undefined} role="cell">
                        <div className={styles.actionsGroup}>
                          {(actions ?? []).map((action) => (
                            <ActionButton
                              key={action.key ?? action.label}
                              icon={action.icon}
                              label={action.label}
                              onClick={() => action.onClick(row)}
                            />
                          ))}
                          {rowMenu && (
                            <Menu
                              placement="bottom-end"
                              aria-label="Más acciones"
                              items={rowMenu(row)}
                              trigger={(p) => (
                                <button type="button" className={styles.actionButton} aria-label="Más acciones" title="Más acciones" {...p}>
                                  <Icon name="bi-three-dots" size={16} />
                                </button>
                              )}
                            />
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                  {renderExpanded && isOpen && <div className={styles.expandedPanel} role="region" aria-label="Detalle de la fila">{renderExpanded(row)}</div>}
                  </div>
                );
              })}

            {hasSummary && !loading && visibleRows.length > 0 && (
              <div className={cx(styles.row, styles.totalsRow, maxHeight && styles.totalsSticky)} role="row">
                {selectable && <div className={cx(styles.cell, styles.checkboxCell, anyLeft && styles.fixed, lead)} style={anyLeft ? { left: 0 } : undefined} role="cell" />}
                {renderExpanded && <div className={cx(styles.cell, styles.expandCell, anyLeft && styles.fixed, lead)} style={anyLeft ? { left: selectable ? SEL_W : 0 } : undefined} role="cell" />}
                {columns.map((col, i) => {
                  const v = totalsValues[col.key];
                  const text = v != null && v !== '' ? formatSummary(col, v) : i === 0 ? (totalsLabel ?? (totalsPageOnly ? 'Total de la página' : 'Total')) : '';
                  return (
                    <div key={col.key} role="cell" className={cx(styles.cell, !widthOf(col) && !col.fixed && styles.cellFlex, styles[ALIGN_CLASS[col.align]], fixedClass(col))} style={colStyle(col)}>
                      <span className={styles.cellText}>{text}</span>
                    </div>
                  );
                })}
                {hasActions && <div className={cx(styles.cell, styles.actionsCell, anyRight && styles.fixed, anyRight && styles.fixedRight)} style={anyRight ? { right: 0 } : undefined} role="cell" />}
              </div>
            )}
          </div>
        </div>

        {!loading && (serverSide ? rows.length : sortedRows.length) === 0 && (emptyState ? <div className={styles.emptySlot}>{emptyState}</div> : <div className={styles.empty}>{emptyMessage}</div>)}

        {search.trim() && !loading && (
          <span className={styles.srOnly} role="status">
            {totalCount === 0 ? 'Sin resultados' : `${totalCount} ${totalCount === 1 ? 'resultado' : 'resultados'}`}
          </span>
        )}

        {pageSize && (serverSide || !loading) && totalCount > 0 && (totalCount > pageSize || pageSizeOptions?.length > 0) && (
          <div className={styles.footer}>
            <span className={styles.footerCount}>
              {(currentPage - 1) * pageSize + 1}–{Math.min(currentPage * pageSize, totalCount)} de {totalCount}
            </span>
            {pageSizeOptions?.length > 0 && (
              <label className={styles.pageSize}>
                <span>Filas por página</span>
                <select value={pageSize} aria-label="Filas por página" onChange={(e) => { const n = Number(e.target.value); setSizeState(n); goPage(1); onPageSizeChange?.(n); }}>
                  {pageSizeOptions.map((n) => <option key={n} value={n}>{n}</option>)}
                </select>
              </label>
            )}
            <Pagination
              page={currentPage}
              totalPages={totalPages}
              onPrevious={() => goPage(Math.max(1, currentPage - 1))}
              onNext={() => goPage(Math.min(totalPages, currentPage + 1))}
            />
          </div>
        )}
      </div>
    </div>
  );
}
