// Nota de una buena práctica: ícono de correcto (check verde) o incorrecto (X roja) + texto.
export default function Verdict({ ok, children }) {
  return (
    <div className="bpNote">
      <span className={`bpIcon ${ok ? 'bpOk' : 'bpNo'}`} aria-hidden="true">
        <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {ok ? <path d="M3.5 8.5l3 3 6-6.5" /> : <path d="M4 4l8 8M12 4l-8 8" />}
        </svg>
      </span>
      <p>{children}</p>
    </div>
  );
}
