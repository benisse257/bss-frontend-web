import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { subscriptionApi } from '../services/subscriptionApi';
import { ROUTES } from '@/app/router/routePaths';
import { useTranslation } from 'react-i18next';

export default function SubscriptionHistoryPage() {
  const { t } = useTranslation();
  const { data = [], isLoading, error } = useQuery({ queryKey: ['subscriptions-history'], queryFn: subscriptionApi.history });
  const items = Array.isArray(data) ? data : (data?.content || []);
  return (
    <div className="page">
      <div className="page-header"><div><span className="eyebrow">{t('subscriptions.title')}</span><h1>{t('subscriptions.history')}</h1><p className="muted">{t('subscriptions.historySubtitle')}</p></div><Link className="btn secondary" to={ROUTES.abonnements.plans}>{t('subscriptions.choosePlans')}</Link></div>
      {isLoading && <p className="muted">{t('common.loading')}</p>}
      {error && <div className="alert error">{error?.normalized?.message || t('subscriptions.historyLoadError')}</div>}
      {!isLoading && !error && (
        <div className="card" style={{overflowX:'auto'}}>
          <table className="table">
            <thead><tr><th>{t('subscriptions.id')}</th><th>{t('subscriptions.formule')}</th><th>{t('subscriptions.status')}</th><th>{t('subscriptions.start')}</th><th>{t('subscriptions.end')}</th><th></th></tr></thead>
            <tbody>
              {items.map((s) => (
                <tr key={s.id}>
                  <td><strong>#{s.id}</strong></td>
                  <td>{s.formule?.nom || s.formuleNom || '-'}</td>
                  <td><span className={'badge ' + (s.statut === 'ACTIF' ? 'success' : s.statut === 'EN_ATTENTE' ? 'warning' : 'neutral')}>{s.statut || '-'}</span></td>
                  <td className="muted">{s.dateDebut || '-'}</td>
                  <td className="muted">{s.dateFin || '-'}</td>
                  <td><Link className="btn ghost small" to={ROUTES.abonnements.details} state={{subscription:s}}>{t('subscriptions.detailsAction')}</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
          {items.length === 0 && <div className="empty-state"><h3>{t('subscriptions.none')}</h3><p>{t('subscriptions.emptyHistory')}</p></div>}
        </div>
      )}
    </div>
  );
}
