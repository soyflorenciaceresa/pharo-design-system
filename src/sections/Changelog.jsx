import Badge from '@kit/components/Badge/Badge.jsx';
import Alert from '@kit/components/Alert/Alert.jsx';
import { CATEGORIES, EXAMPLE_RELEASES, RELEASES } from '../data/changelog.js';

const formatDate = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  return `${String(d).padStart(2, '0')} ${['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'][m - 1]} ${y}`;
};

// Sin versiones publicadas se muestra el ejemplo de referencia.
const isExample = RELEASES.length === 0;
const releases = isExample ? EXAMPLE_RELEASES : RELEASES;

// Versiones agrupadas por año, de la más nueva a la más vieja.
const byYear = releases.reduce((acc, r) => {
  const year = r.date.slice(0, 4);
  (acc.find((g) => g.year === year) ?? acc[acc.push({ year, releases: [] }) - 1]).releases.push(r);
  return acc;
}, []);

export default function Changelog({ go }) {
  return (
    <section className="tokSection docPage">
      <h1>Changelog</h1>
      <p className="homeDesc">Registro de actualizaciones, mejoras y correcciones del Pharo Design System, organizado por versiones para facilitar el seguimiento de los cambios a lo largo del tiempo.</p>
      <div className="homeDivider" role="separator" />
      {isExample && (
        <Alert type="info" placement="section" closable={false} title="Ejemplo de referencia">
          El historial real empieza en 2027. Hasta entonces, esta página muestra un ejemplo de cómo se van a registrar las versiones: no son cambios reales.
        </Alert>
      )}
      {byYear.map((g, gi) => (
        <div key={g.year} className="tokGroup">
          <h2>{g.year}</h2>
          {g.releases.map((r, ri) => (
            <article key={r.version} className="clRelease">
              <header className="clHead">
                <span className="clVersion">v{r.version}</span>
                <span className="clDate">{formatDate(r.date)}</span>
                {gi === 0 && ri === 0 && <Badge type="info" showDot={false}>Última actualización</Badge>}
              </header>
              {Object.keys(CATEGORIES).filter((k) => r.changes[k]?.length).map((k) => (
                <div key={k} className="clCat">
                  <div className="clCatHead">
                    <Badge type={CATEGORIES[k].badge}>{CATEGORIES[k].label}</Badge>
                    <span className="clCatSub">{CATEGORIES[k].subtitle}</span>
                  </div>
                  <ul className="clItems">
                    {r.changes[k].map((c, i) => (
                      <li key={i}>
                        {c.text}
                        {c.to && <> <a className="statusLink" href={`#/${c.to}`} onClick={(ev) => { ev.preventDefault(); go?.(c.to); }}>Ver página</a></>}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </article>
          ))}
        </div>
      ))}
    </section>
  );
}
