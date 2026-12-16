import { useLocation } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { subscriptionApi } from '../services/subscriptionApi';
import { StatusBadge } from '@/components/common/StatusBadge/StatusBadge';
import { useTranslation } from 'react-i18next';

export default function SubscriptionDetailsPage() {
  const { t } = useTranslation();
  const { state } = useLocation();
  const fromState = state?.subscription;
  const { data: current, isLoading, error } = useQuery({ queryKey: ['my-subscription'], queryFn: subscriptionApi.mySubscription, enabled: !fromState });
  const sub = fromState || current;
  return (
    <div className="page">
      <div className="page-header"><div><span className="eyebrow">{t('subscriptions.title')}</span><h1>{t('subscriptions.details')}</h1><p className="muted">{t('subscriptions.detailsSubtitle')}</p></div>{sub?.statut && <StatusBadge status={sub.statut} />}</div>
      {isLoading && !fromState && <p className="muted">{t('common.loading')}</p>}
      {error && !fromState && <div className="alert error">{error?.normalized?.message || t('subscriptions.loadError')}</div>}
      {!isLoading && !sub && <div className="empty-state"><h3>{t('subscriptions.none')}</h3><p>{t('subscriptions.noDetail')}</p></div>}
      {sub && (
        <div className="card card-pad" style={{maxWidth:760}}>
          <dl className="grid" style={{gap:'.6rem'}}>
            {[[t('subscriptions.id'), sub.id], [t('subscriptions.formule'), sub.formule?.nom || sub.formuleNom], [t('subscriptions.planCode'), sub.formule?.code], [t('subscriptions.status'), sub.statut || sub.status], [t('subscriptions.start'), sub.dateDebut || sub.startDate], [t('subscriptions.end'), sub.dateFin || sub.endDate], [t('subscriptions.price'), sub.formule?.prix != null ? `${sub.formule.prix} ${sub.formule?.devise || ''}` : null], [t('subscriptions.productQuota'), sub.formule?.quotaProduits]].filter(([,v])=>v!=null&&v!=='').map(([k,v])=>(
              <div key={k}><dt className="muted" style={{fontSize:'.8rem'}}>{k}</dt><dd style={{fontWeight:600}}>{String(v)}</dd></div>
            ))}
          </dl>
          <p className="muted" style={{fontSize:'.82rem',marginTop:'1rem'}}>{t('subscriptions.readonly')}</p>
        </div>
      )}
    </div>
  );
}
