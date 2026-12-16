import i18n from '@/i18n/i18n';

const LOCALE_BY_LANG = { fr: 'fr-BI', en: 'en-US', sw: 'sw-TZ', rn: 'rn-BI' };

export function getActiveLocale() {
  const lang = (i18n.resolvedLanguage || i18n.language || 'fr').split('-')[0];
  return LOCALE_BY_LANG[lang] || 'fr-BI';
}

export const formatDate = (v, options) => {
  if (!v) return '';
  const date = new Date(v);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat(getActiveLocale(), options).format(date);
};
