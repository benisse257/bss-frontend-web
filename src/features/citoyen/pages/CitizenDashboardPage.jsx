import { useTranslation } from 'react-i18next';
import { Card } from '@/components/ui/Card/Card';

export default function CitizenDashboardPage() {
  const { t } = useTranslation();
  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 style={{ fontSize: '1.8rem' }}>{t('citizen.dashboard.title')}</h1>
          <p className="muted">{t('citizen.dashboard.subtitle')}</p>
        </div>
      </div>
      <div className="grid grid-3">
        <Card>
          <strong>{t('citizen.dashboard.requestsTitle')}</strong>
          <p className="muted">{t('citizen.dashboard.mockHint')}</p>
        </Card>
        <Card>
          <strong>{t('citizen.dashboard.recommendationsTitle')}</strong>
          <p className="muted">{t('citizen.dashboard.mockHint')}</p>
        </Card>
        <Card>
          <strong>{t('citizen.dashboard.notificationsTitle')}</strong>
          <p className="muted">{t('citizen.dashboard.mockHint')}</p>
        </Card>
      </div>
    </div>
  );
}
