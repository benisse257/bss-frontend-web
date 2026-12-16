import { useTranslation } from 'react-i18next';
import { Breadcrumb } from '@/components/navigation/Breadcrumb/Breadcrumb';
import { Card } from '@/components/ui/Card/Card';
import { EmptyState } from '@/components/feedback/EmptyState/EmptyState';

export function PagePlaceholder({ title, subtitle, breadcrumbs = ['BSS'] }) {
  const { t } = useTranslation();
  return (
    <div className="page">
      <Breadcrumb items={breadcrumbs} />
      <div className="page-header">
        <div>
          <h1 style={{ fontSize: '1.8rem' }}>{title}</h1>
          {subtitle && <p className="muted">{subtitle}</p>}
        </div>
        <span className="badge">{t('placeholder.skeleton')}</span>
      </div>
      <div className="grid grid-3" style={{ marginBottom: '1rem' }}>
        <Card><strong>{t('placeholder.statusTitle')}</strong><p className="muted">{t('placeholder.statusText')}</p></Card>
        <Card><strong>{t('placeholder.dataTitle')}</strong><p className="muted">{t('placeholder.dataText')}</p></Card>
        <Card><strong>{t('placeholder.accessTitle')}</strong><p className="muted">{t('placeholder.accessText')}</p></Card>
      </div>
      <EmptyState description={t('placeholder.empty')} />
    </div>
  );
}
