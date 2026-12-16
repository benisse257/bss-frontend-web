import { useQuery } from '@tanstack/react-query';
import { statisticsApi } from '../services/statisticsApi';
import { useTranslation } from 'react-i18next';

function formatKey(k) {
  return String(k)
    .replace(/_/g, ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/^./, (s) => s.toUpperCase());
}

export default function StatisticsDashboardPage() {
  const { t } = useTranslation();
  const { data, isLoading, error } = useQuery({ queryKey: ['stats-dashboard'], queryFn: statisticsApi.getDashboard });
  const entries = data && typeof data === 'object' && !Array.isArray(data) ? Object.entries(data) : [];

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <span className="eyebrow">{t('statistics.title')}</span>
          <h1>{t('statistics.dashboardTitle')}</h1>
          <p className="muted">{t('statistics.subtitle')}</p>
        </div>
      </div>
      {isLoading && <p className="muted">{t('common.loading')}</p>}
      {error && <div className="alert error">{error?.normalized?.message || t('statistics.loadError')}</div>}
      {!isLoading && !error && entries.length === 0 && <div className="empty-state"><h3>{t('statistics.none')}</h3><p>{t('statistics.noData')}</p></div>}
      {!isLoading && !error && entries.length > 0 && (
        <div className="grid grid-4">
          {entries.map(([key, value]) => (
            <div className="card card-pad" key={key}>
              <p className="muted" style={{ fontSize: '.85rem', marginBottom: '.35rem' }}>{formatKey(key)}</p>
              <p style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--primary)' }}>
                {typeof value === 'object' && value !== null ? JSON.stringify(value) : String(value ?? '-')}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
