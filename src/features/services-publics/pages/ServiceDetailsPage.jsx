import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { servicePublicApi } from '../services/servicePublicApi';
import { ROUTES } from '@/app/router/routePaths';

export default function ServiceDetailsPage() {
  const { t } = useTranslation();
  const { id } = useParams();
  const { data, isLoading, error } = useQuery({ queryKey: ['service-public', id], queryFn: () => servicePublicApi.getPublicById(id), enabled: !!id });
  if (isLoading) return <div className="page"><p className="muted">{t('common.loading')}</p></div>;
  if (error) return <div className="page"><div className="alert error">{error?.normalized?.message || t('services.loadError')}</div></div>;
  if (!data) return <div className="page"><div className="empty-state"><h3>{t('services.notFound')}</h3><Link className="btn secondary" to={ROUTES.public.services}>{t('services.back')}</Link></div></div>;
  return (
    <div className="page">
      <div className="page-header"><div><span className="eyebrow">{t('services.title')}</span><h1>{data.nom || data.name || `Service #${id}`}</h1><p className="muted">{data.institutionNom || data.institution || ''}</p></div><Link className="btn secondary" to={ROUTES.public.services}>{t('services.back')}</Link></div>
      <div className="card card-pad">
        <p><strong>{t('services.description')}</strong></p>
        <p className="muted" style={{marginTop:'.4rem'}}>{data.description || t('services.noDescription')}</p>
        {data.statut && <p style={{marginTop:'1rem'}}><strong>{t('services.status')}:</strong> {t(`status.${data.statut}`, { defaultValue: data.statut })}</p>}
      </div>
    </div>
  );
}
