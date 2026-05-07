import { useState, useEffect, useCallback } from 'react';
import TRANSLATIONS from '../i18n/translations';

export default function useLang() {
  const [lang, setLang] = useState(() => localStorage.getItem('synflow-lang') || 'en');

  useEffect(() => {
    localStorage.setItem('synflow-lang', lang);
  }, [lang]);

  const t = useCallback((key) => {
    return (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) || key;
  }, [lang]);

  return [lang, setLang, t];
}
