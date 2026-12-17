import { useState } from 'react';
import { Icon } from '../../icons/icons.jsx';
import Avatar from '../Avatar/Avatar.jsx';
import styles from './ActivityLog.module.css';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

const DAY = new Intl.DateTimeFormat('es-AR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const TIME = new Intl.DateTimeFormat('es-AR', { hour: '2-digit', minute: '2-digit' });
const dayKey = (iso) => iso.slice(0, 10);
const todayKey = () => new Date().toISOString().slice(0, 10);

// Etapa 4 (sin frame de Figma — pendiente de validar con diseño). Registro de actividad / historial de auditoría de un registro
// o proceso. Distinto de ActivityList (feed corto para una home): este es completo, agrupa por día y puede mostrar cambios.
// `entries`: [{ id, user, description, timestamp (ISO 8601), icon?, changes?: [{ field, from, to }] }]. Más nuevas primero (la
// pantalla ordena). `showIcons` agrega un ícono de tipo de acción; sin él, avatar del usuario. `groupByDay` pone encabezado por
// día ("Hoy", "Ayer" o la fecha). Con `changes`, el ítem trae "Ver cambios" (qué campo pasó de X a Y) — el modo auditoría.
// `emptyText` cuando no hay entradas; `maxItems` + "Ver más" para registros largos.
export default function ActivityLog({ entries, groupByDay = true, showIcons = false, maxItems, emptyText = 'Todavía no hay actividad registrada.', className }) {
  const [openIds, setOpenIds] = useState(() => new Set());
  const [expanded, setExpanded] = useState(false);
  const toggle = (id) => setOpenIds((p) => { const n = new Set(p); if (n.has(id)) n.delete(id); else n.add(id); return n; });
  if (!entries.length) return <p className={styles.empty}>{emptyText}</p>;

  const list = maxItems && !expanded ? entries.slice(0, maxItems) : entries;
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  const label = (k) => (k === todayKey() ? 'Hoy' : k === yesterday ? 'Ayer' : DAY.format(new Date(`${k}T12:00:00`)));
  const groups = groupByDay
    ? list.reduce((acc, e) => { const k = dayKey(e.timestamp); (acc[acc.length - 1]?.key === k ? acc[acc.length - 1].items : (acc.push({ key: k, items: [] }), acc[acc.length - 1].items)).push(e); return acc; }, [])
    : [{ key: null, items: list }];

  return (
    <div className={cx(styles.root, className)}>
      {groups.map((g) => (
        <section key={g.key ?? 'all'} className={styles.group}>
          {g.key && <h3 className={styles.day}>{label(g.key)}</h3>}
          <ul className={styles.list}>
            {g.items.map((e) => {
              const open = openIds.has(e.id);
              return (
                <li key={e.id} className={styles.entry}>
                  {showIcons
                    ? <span className={styles.icon}><Icon name={e.icon ?? 'bi-clock-history'} size={16} aria-hidden="true" /></span>
                    : <Avatar name={e.user} size="sm" />}
                  <div className={styles.body}>
                    <p className={styles.text}><strong className={styles.user}>{e.user}</strong> {e.description}</p>
                    <time className={styles.time} dateTime={e.timestamp}>{TIME.format(new Date(e.timestamp))}</time>
                    {e.changes?.length > 0 && (
                      <>
                        <button type="button" className={styles.toggle} aria-expanded={open} onClick={() => toggle(e.id)}>{open ? 'Ocultar cambios' : `Ver cambios (${e.changes.length})`}</button>
                        {open && (
                          <table className={styles.changes}>
                            <thead><tr><th>Campo</th><th>Antes</th><th>Después</th></tr></thead>
                            <tbody>{e.changes.map((c) => <tr key={c.field}><th scope="row">{c.field}</th><td>{c.from || '—'}</td><td>{c.to || '—'}</td></tr>)}</tbody>
                          </table>
                        )}
                      </>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
      {maxItems && entries.length > maxItems && (
        <button type="button" className={styles.more} onClick={() => setExpanded((v) => !v)}>{expanded ? 'Ver menos' : `Ver ${entries.length - maxItems} más`}</button>
      )}
    </div>
  );
}
