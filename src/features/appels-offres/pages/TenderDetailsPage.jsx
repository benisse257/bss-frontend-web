import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { tenderApi } from '../services/tenderApi';
import { useTranslation } from 'react-i18next';

export default function TenderDetailsPage() {
  const { t } = useTranslation();
  const { id } = useParams();
  const { data, isLoading, error } = useQuery({ queryKey: ['tender', id], queryFn: () => tenderApi.getById(id), enabled: !!id });
  if (isLoading) return <div className="page"><p className="muted">{t('common.loading')}</p></div>;
  if (error) return <div className="page"><div className="alert error">{error?.normalized?.message || t('tenders.loadError')}</div></div>;
  if (!data) return <div className="page"><div className="empty-state"><h3>{t('tenders.notFound')}</h3><Link className="btn secondary" to="/appels-offres">{t('common.back')}</Link></div></div>;
  return (
    <div className="page">
      <div className="page-header"><div><span className="eyebrow">{t('tenders.title')}</span><h1>{data.titre || data.title}</h1><p className="muted">{data.numeroReference || data.reference || ''}</p></div><Link className="btn secondary" to="/appels-offres">{t('common.back')}</Link></div>
      <div className="card card-pad">
        <p className="muted">{data.description || t('tenders.noDescription')}</p>
        <dl className="grid" style={{gap:'.6rem', marginTop:'1rem'}}>
          {[[t('tenders.type'), data.type], [t('tenders.status'), data.statut], [t('tenders.deadline'), data.dateLimite || data.dateCloture], [t('tenders.institution'), data.institutionNom || data.organisme]].filter(([,v])=>v!=null&&v!=='').map(([k,v])=>(
            <div key={k}><dt className="muted" style={{fontSize:'.8rem'}}>{k}</dt><dd style={{fontWeight:600}}>{String(v)}</dd></div>
          ))}
        </dl>
        <div className="alert info" style={{marginTop:'1rem'}}>{t('tenders.submissionUnavailable')}</div>
      </div>
    </div>
  );
}
