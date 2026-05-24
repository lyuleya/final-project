import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { I18nContext } from './i18n-context';
import { translations } from './translations';
import type { I18nContextValue, Language } from './i18n.types';

const LANGUAGE_STORAGE_KEY = 'app_language';

function getInitialLanguage(): Language {
  const storedLanguage = localStorage.getItem(LANGUAGE_STORAGE_KEY);

  if (storedLanguage === 'uk' || storedLanguage === 'en') {
    return storedLanguage;
  }

  return 'uk';
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
  }, [language]);

  const setLanguage = useCallback((languageValue: Language) => {
    setLanguageState(languageValue);
  }, []);

  const value = useMemo<I18nContextValue>(() => {
    return {
      language,
      setLanguage,
      t: (key) => translations[language][key],
    };
  }, [language, setLanguage]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}