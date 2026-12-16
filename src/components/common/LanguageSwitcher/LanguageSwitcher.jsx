import { useLanguage } from '@/hooks/useLanguage';
import { useTranslation } from 'react-i18next';

export function LanguageSwitcher({ compact = false }) {
  const { language, languages, changeLanguage } = useLanguage();
  const { t } = useTranslation();
  return (
    <label className="language-switcher" style={{ display: 'inline-flex', alignItems: 'center', gap: '.35rem' }}>
      {!compact && <span className="muted" style={{ fontSize: '.82rem' }}>{t('language.label')}</span>}
      <select
        className="input"
        aria-label={t('language.label')}
        value={language}
        onChange={(e) => changeLanguage(e.target.value)}
        style={{ padding: '.3rem .5rem', minWidth: compact ? 72 : 120, height: 36 }}
      >
        {languages.map((l) => (
          <option key={l.code} value={l.code}>{compact ? l.code.toUpperCase() : l.label}</option>
        ))}
      </select>
    </label>
  );
}
