import { Card } from '@/components/ui/Card/Card';
import { useTranslation } from 'react-i18next';
export default function BusinessDashboardPage() {
    const { t } = useTranslation();
    return <div className="page"><div className="page-header"><div><h1 style={{ fontSize: '1.8rem' }}>{t('business.dashboard')}</h1><p className="muted">{t('business.overview')}</p></div></div><div className="grid grid-3"><Card><strong>{t('business.myProducts')}</strong><p className="muted">{t('business.mock')}</p></Card><Card><strong>{t('business.subscription')}</strong><p className="muted">{t('business.mock')}</p></Card><Card><strong>{t('business.statistics')}</strong><p className="muted">{t('business.mock')}</p></Card></div></div>;
}
