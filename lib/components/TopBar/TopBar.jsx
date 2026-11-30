import { useState } from 'react';
import Buscador from '../Input/Buscador/Buscador.jsx';
import Dropdown from '../Input/Dropdown/Dropdown.jsx';
import styles from './TopBar.module.css';

const LANGUAGES = [
  { value: 'ES', label: 'Español' },
  { value: 'EN', label: 'English' },
  { value: 'PT', label: 'Português' },
];

export default function TopBar({ onSearch, searchPlaceholder }) {
  const [language, setLanguage] = useState('ES');

  return (
    <header className={styles.root}>
      <Buscador onSearch={onSearch} placeholder={searchPlaceholder} />
      <Dropdown
        variant="compact"
        icon="bi-globe"
        aria-label="Idioma"
        options={LANGUAGES}
        value={language}
        triggerLabel={language}
        onChange={(e) => setLanguage(e.target.value)}
      />
    </header>
  );
}
