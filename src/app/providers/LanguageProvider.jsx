import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import i18n, { SUPPORTED_LANGUAGES } from '@/i18n/i18n';
import { LanguageContext } from './languageContext';

export function LanguageProvider({ children }) {
  const { i18n: i18nInstance } = useTranslation();
  const [language, setLanguage] = useState(i18nInstance.resolvedLanguage || i18nInstance.language || 'fr');

  useEffect(() => {
    const handler = (lng) => setLanguage(lng || 'fr');
    i18nInstance.on('languageChanged', handler);
    return () => i18nInstance.off('languageChanged', handler);
  }, [i18nInstance]);

  const value = useMemo(() => ({
    language,
    languages: SUPPORTED_LANGUAGES,
    changeLanguage: (lng) => i18n.changeLanguage(lng),
  }), [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
