import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import fr from './locales/fr.json';
import rn from './locales/rn.json';
import en from './locales/en.json';
import sw from './locales/sw.json';

export const SUPPORTED_LANGUAGES = [
  { code: 'fr', label: 'Français' },
  { code: 'rn', label: 'Kirundi' },
  { code: 'en', label: 'English' },
  { code: 'sw', label: 'Kiswahili' },
];

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      fr: { translation: fr },
      rn: { translation: rn },
      en: { translation: en },
      sw: { translation: sw },
    },
    fallbackLng: 'fr',
    supportedLngs: SUPPORTED_LANGUAGES.map((l) => l.code),
    nonExplicitSupportedLngs: true,
    interpolation: { escapeValue: false },
    detection: {
      // Default is French; only persist/restore explicit user choice.
      order: ['localStorage'],
      caches: ['localStorage'],
      lookupLocalStorage: 'bss_language',
    },
    react: { useSuspense: false },
  });

i18n.on('languageChanged', (lng) => {
  if (typeof document !== 'undefined') document.documentElement.lang = lng || 'fr';
});

if (typeof document !== 'undefined') {
  document.documentElement.lang = i18n.resolvedLanguage || i18n.language || 'fr';
}

export default i18n;
