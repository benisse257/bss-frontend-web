import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { subscriptionApi } from '../services/subscriptionApi';
import { ROUTES } from '@/app/router/routePaths';
import { useTranslation } from 'react-i18next';

export default function MySubscriptionPage() {
  const { t } = useTranslation();
  const { data, isLoading, error } = useQuery({ queryKey: ['my-subscription'], queryFn: subscriptionApi.mySubscription });
  return (
    <div className="page">
      <div className="page-header"><div><span className="eyebrow">{t('subscriptions.title')}</span><h1>{t('subscriptions.my')}</h1><p className="muted">{t('subscriptions.mySubtitle')}</p></div><div style={{display:'flex',gap:'.5rem'}}><Link className="btn secondary" to={ROUTES.abonnements.history}>{t('subscriptions.history')}</Link><Link className="btn" to={ROUTES.abonnements.plans}>{t('subscriptions.choosePlans')}</Link></div></div>
      {isLoading && <p className="muted">{t('common.loading')}</p>}
      {error && <div className="alert error">{error?.normalized?.message || t('subscriptions.loadError')}</div>}
      {!isLoading && !error && !data && <div className="empty-state"><h3>{t('subscriptions.none')}</h3><p>{t('subscriptions.noActive')}</p><Link className="btn" style={{marginTop:'.75rem'}} to={ROUTES.abonnements.plans}>{t('subscriptions.viewPlans')}</Link></div>}
      {!isLoading && !error && data && (
        <div className="card card-pad" style={{maxWidth:760}}>
          <dl className="grid" style={{gap:'.6rem'}}>
            {[[t('subscriptions.formule'), data.formule?.nom || data.formuleNom || data.planNom || data.nom], [t('subscriptions.status'), data.statut || data.status], [t('subscriptions.start'), data.dateDebut || data.startDate], [t('subscriptions.end'), data.dateFin || data.endDate], [t('subscriptions.productQuota'), data.formule?.quotaProduits ?? data.quotaProduits]].filter(([,v])=>v!=null&&v!=='').map(([k,v])=>(
              <div key={k}><dt className="muted" style={{fontSize:'.8rem'}}>{k}</dt><dd style={{fontWeight:600}}>{String(v)}</dd></div>
            ))}
          </dl>
          {data.statut === 'EN_ATTENTE' && <p className="muted" style={{fontSize:'.85rem',marginTop:'1rem'}}>{t('subscriptions.pending')}</p>}
        </div>
      )}
    </div>
  );
}
