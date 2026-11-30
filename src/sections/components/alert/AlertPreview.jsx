import Alert from '@kit/components/Alert/Alert.jsx';

const LABELS = { info: 'Info', success: 'Success', error: 'Error', warning: 'Warning' };
export const ALERT_TYPES = Object.keys(LABELS);
export const alertLabel = (t) => LABELS[t];

// El Alert real del kit, con el texto de ejemplo del Figma.
export default function AlertPreview({ type = 'info', placement = 'page', title = 'Heads up!', message = 'Everything seems to be in order.' }) {
  return <Alert type={type} placement={placement} title={title}>{message}</Alert>;
}
