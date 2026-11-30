import Alert from '@kit/components/Alert/Alert.jsx';

// Aviso de que una sección (o una página) todavía no está documentada. Se usa en todo el sitio en lugar de dejar
// el título solo; cuando la sección se completa, se saca el aviso.
export default function Pending({ children = 'Esta sección todavía no está documentada.' }) {
  return (
    <Alert type="warning" placement="section" closable={false} title="Falta completar">
      {children}
    </Alert>
  );
}
