import { useTranslation } from 'react-i18next';

export function EmptyState({ title, description }) {
  const { t } = useTranslation();
  return (
    <div className="card" style={{ padding: '1rem' }}>
      <strong>{title || t('common.noData')}</strong>
      <p className="muted">{description || t('common.noResultsHint')}</p>
    </div>
  );
}
