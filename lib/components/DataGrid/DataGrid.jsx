import { useMemo, useRef, useEffect, useState } from 'react';
import { Icon } from '../../icons/icons.jsx';
import TextField from '../Input/TextField/TextField.jsx';
import Button from '../Button/Button.jsx';
import Pagination from '../Pagination/Pagination.jsx';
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

const ALIGN_CLASS = { right: 'alignRight', center: 'alignCenter' };
const DENSITY_CLASS = { compact: 'densityCompact', relaxed: 'densityRelaxed' };

const cellStyle = (col) => (col.width ? { width: col.width, flexShrink: 0 } : col.minWidth ? { minWidth: col.minWidth } : undefined);

// Sin frame de Figma para lo agregado sobre la base (orden, paginación, carga, densidad, encabezado
// fijo, acciones en lote, alineación, semántica de tabla): ver CLAUDE.md. Todo es opcional y los
// defaults conservan el comportamiento anterior.
export default function DataGrid({
  columns,
  rows,
  selectable = false,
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
  pageSize,
  loading = false,
  loadingRows = 5,
  density = 'default',
  maxHeight,
}) {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(() => new Set());
  const [sort, setSort] = useState(defaultSort ?? null); // { key, direction: 'asc' | 'desc' } | null
  const [page, setPage] = useState(1);

  const columnByKey = useMemo(() => Object.fromEntries(columns.map((c) => [c.key, c])), [columns]);

  const filteredRows = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((row) => columns.some((col) => String(cellText(row, col.key) ?? '').toLowerCase().includes(q)));
  }, [rows, columns, search]);

  const sortedRows = useMemo(() => {
    const col = sort && columnByKey[sort.key];
    if (!col) return filteredRows;
    const valueOf = (row) => (col.sortValue ? col.sortValue(row) : cellText(row, col.key));
    const dir = sort.direction === 'desc' ? -1 : 1;
    return [...filteredRows].sort((a, b) => dir * compareValues(valueOf(a), valueOf(b)));
  }, [filteredRows, sort, columnByKey]);

  const totalPages = pageSize ? Math.max(1, Math.ceil(sortedRows.length / pageSize)) : 1;
  const currentPage = Math.min(page, totalPages);
  const visibleRows = pageSize ? sortedRows.slice((currentPage - 1) * pageSize, currentPage * pageSize) : sortedRows;

  // Buscar u ordenar vuelve a la primera página.
  useEffect(() => {
    setPage(1);
  }, [search, sort]);

  const allSelected = visibleRows.length > 0 && visibleRows.every((row) => selected.has(row.id));
  const someSelected = !allSelected && visibleRows.some((row) => selected.has(row.id));

  function updateSelection(next) {
    setSelected(next);
    onSelectionChange?.([...next]);
  }

  function toggleRow(id) {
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
    onSortChange?.(next);
  }

  const hasActions = Array.isArray(actions) && actions.length > 0;
  const hasBulk = selectable && Array.isArray(bulkActions) && bulkActions.length > 0 && selected.size > 0;
  const showToolbar = searchable || Boolean(toolbar) || hasBulk;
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
                {toolbar && <div className={styles.toolbarSlot}>{toolbar}</div>}
                {searchable && (
                  <TextField
                    className={styles.search}
                    type="search"
                    placeholder={searchPlaceholder}
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    aria-label={searchPlaceholder}
                  />
                )}
              </>
            )}
          </div>
        )}

        <div className={styles.scroll} style={maxHeight ? { maxHeight } : undefined}>
          <div className={styles.table} role="table" aria-label={ariaLabel} aria-busy={loading || undefined}>
            <div className={cx(styles.headerRow, maxHeight && styles.headerSticky)} role="row">
              {selectable && (
                <div className={cx(styles.cell, styles.checkboxCell)} role="columnheader">
                  <RowCheckbox checked={allSelected} indeterminate={someSelected} onChange={toggleAll} ariaLabel="Seleccionar todo" />
                </div>
              )}
              {columns.map((col) => {
                const direction = sort?.key === col.key ? sort.direction : null;
                return (
                  <div
                    key={col.key}
                    role="columnheader"
                    aria-sort={col.sortable ? (direction === 'asc' ? 'ascending' : direction === 'desc' ? 'descending' : 'none') : undefined}
                    className={cx(styles.cell, styles.headerCell, !col.width && styles.cellFlex, styles[ALIGN_CLASS[col.align]])}
                    style={cellStyle(col)}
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
                  </div>
                );
              })}
              {hasActions && (
                <div className={cx(styles.cell, styles.headerCell, styles.actionsCell)} role="columnheader">Acciones</div>
              )}
            </div>

            {loading &&
              Array.from({ length: loadingRows }, (_, i) => (
                <div key={`sk-${i}`} className={styles.row} role="row" aria-hidden="true">
                  {selectable && (
                    <div className={cx(styles.cell, styles.checkboxCell)} role="cell"><span className={cx(styles.skeleton, styles.skeletonBox)} /></div>
                  )}
                  {columns.map((col) => (
                    <div key={col.key} role="cell" className={cx(styles.cell, !col.width && styles.cellFlex, styles[ALIGN_CLASS[col.align]])} style={cellStyle(col)}>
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
                return (
                  <div key={row.id} role="row" aria-selected={selectable ? isSelected : undefined} className={cx(styles.row, isSelected && styles.rowSelected)}>
                    {selectable && (
                      <div className={cx(styles.cell, styles.checkboxCell)} role="cell">
                        <RowCheckbox checked={isSelected} onChange={() => toggleRow(row.id)} ariaLabel={labelOf(row)} />
                      </div>
                    )}
                    {columns.map((col) => (
                      <div
                        key={col.key}
                        role="cell"
                        className={cx(styles.cell, !col.width && styles.cellFlex, styles[ALIGN_CLASS[col.align]])}
                        style={cellStyle(col)}
                      >
                        {col.render ? col.render(row) : <span className={styles.cellText}>{row[col.key]}</span>}
                      </div>
                    ))}
                    {hasActions && (
                      <div className={cx(styles.cell, styles.actionsCell)} role="cell">
                        <div className={styles.actionsGroup}>
                          {actions.map((action) => (
                            <ActionButton
                              key={action.key ?? action.label}
                              icon={action.icon}
                              label={action.label}
                              onClick={() => action.onClick(row)}
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
          </div>
        </div>

        {!loading && sortedRows.length === 0 && <div className={styles.empty}>{emptyMessage}</div>}

        {search.trim() && !loading && (
          <span className={styles.srOnly} role="status">
            {sortedRows.length === 0 ? 'Sin resultados' : `${sortedRows.length} ${sortedRows.length === 1 ? 'resultado' : 'resultados'}`}
          </span>
        )}

        {pageSize && !loading && sortedRows.length > pageSize && (
          <div className={styles.footer}>
            <span className={styles.footerCount}>
              {(currentPage - 1) * pageSize + 1}–{Math.min(currentPage * pageSize, sortedRows.length)} de {sortedRows.length}
            </span>
            <Pagination
              page={currentPage}
              totalPages={totalPages}
              onPrevious={() => setPage(Math.max(1, currentPage - 1))}
              onNext={() => setPage(Math.min(totalPages, currentPage + 1))}
            />
          </div>
        )}
      </div>
    </div>
  );
}
