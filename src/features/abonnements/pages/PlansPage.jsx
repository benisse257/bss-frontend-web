import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { subscriptionApi } from '../services/subscriptionApi';
import { ROUTES } from '@/app/router/routePaths';
import { useTranslation } from 'react-i18next';

export default function PlansPage() {
  const { t } = useTranslation();
  const qc = useQueryClient();
  const { data = [], isLoading, error } = useQuery({ queryKey: ['plans'], queryFn: subscriptionApi.listPlans });
  const subscribe = useMutation({
    mutationFn: (id) => subscriptionApi.subscribe(id),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['my-subscription'] }); qc.invalidateQueries({ queryKey: ['subscriptions-history'] }); qc.invalidateQueries({ queryKey: ['plans'] }); },
  });
  const format = (prix, devise) => new Intl.NumberFormat('fr-BI').format(prix || 0) + ' ' + (devise || 'BIF');
  const items = Array.isArray(data) ? data : (data?.content || []);
  return (
    <div className="page">
      <div className="page-header">
        <div>
          <span className="eyebrow">{t('subscriptions.title')}</span>
          <h1>{t('subscriptions.plans')}</h1>
          <p className="muted">{t('subscriptions.plansSubtitle')}</p>
        </div>
      </div>
      {isLoading && <p className="muted">{t('common.loading')}</p>}
      {error && <div className="alert error">{error?.normalized?.message || t('subscriptions.loadPlansError')}</div>}
      {subscribe.isError && <div className="alert error" style={{marginBottom:'1rem'}}>{subscribe.error?.normalized?.message || t('subscriptions.subscribeError')}</div>}
      {subscribe.isSuccess && <div className="alert success" style={{marginBottom:'1rem'}}>{t('subscriptions.subscribed')} <Link to={`${ROUTES.paiements.pay}?souscriptionId=${subscribe.data?.id || ''}`}>{t('payments.initiate')}</Link></div>}
      {!isLoading && !error && (
        <div className="grid grid-3">
          {items.map((p) => (
            <article className="card card-pad" key={p.id}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '.5rem', marginBottom: '.5rem' }}>
                <strong>{p.nom || p.name}</strong>
                <span className="badge neutral">{p.code || p.type || '-'}</span>
              </div>
              <p style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--primary)', marginBottom: '.25rem' }}>{format(p.prix, p.devise)}</p>
              <p className="muted" style={{ fontSize: '.88rem', marginBottom: '.75rem' }}>{p.dureeJours ? t('subscriptions.duration',{count:p.dureeJours}) : ''} {p.quotaProduits != null ? `- ${t('subscriptions.quota',{count:p.quotaProduits})}` : ''}</p>
              <p className="muted" style={{ fontSize: '.9rem', marginBottom: '1rem' }}>{p.description || ''}</p>
              <button className="btn small" type="button" disabled={subscribe.isPending} onClick={() => subscribe.mutate(p.id)}>{subscribe.isPending ? '...' : t('subscriptions.choose')}</button>
            </article>
          ))}
          {items.length === 0 && <div className="empty-state"><h3>{t('subscriptions.nonePlans')}</h3><p>{t('subscriptions.noPlans')}</p></div>}
        </div>
      )}
    </div>
  );
}
