import DataGrid from '@kit/components/DataGrid/DataGrid.jsx';

// Grilla de documentación: el DataGrid real del kit (sin buscador ni checkbox). Las columnas sin
// `render` envuelven el texto en un span que permite varias líneas (el DataGrid recorta con "…").
export default function DocGrid({ columns, rows }) {
  const cols = columns.map((c) => ({
    ...c,
    render: c.render ?? ((row) => <span className="gridText">{row[c.key]}</span>),
  }));
  return <DataGrid searchable={false} columns={cols} rows={rows.map((r, i) => ({ id: i, ...r }))} />;
}
