import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { paymentApi } from '../services/paymentApi';
import { ROUTES } from '@/app/router/routePaths';
import { useTranslation } from 'react-i18next';

export default function PaymentHistoryPage() {
  const { t } = useTranslation();
  const { data = [], isLoading, error } = useQuery({ queryKey: ['payments-history'], queryFn: paymentApi.history });
  const items = Array.isArray(data) ? data : (data?.content || []);
  const format = (montant, devise) => new Intl.NumberFormat('fr-BI').format(montant || 0) + ' ' + (devise || 'BIF');
  return (
    <div className="page">
      <div className="page-header">
        <div>
          <span className="eyebrow">{t('payments.title')}</span>
          <h1>{t('payments.history')}</h1>
          <p className="muted">{t('payments.historySubtitle')}</p>
        </div>
        <Link className="btn secondary" to={ROUTES.paiements.pay}>{t('payments.initiate')}</Link>
      </div>
      {isLoading && <p className="muted">{t('common.loading')}</p>}
      {error && <div className="alert error">{error?.normalized?.message || t('payments.loadError')}</div>}
      {!isLoading && !error && (
        <div className="card" style={{ overflowX: 'auto' }}>
          <table className="table">
            <thead><tr><th>{t('payments.reference')}</th><th>{t('payments.amount')}</th><th>{t('payments.method')}</th><th>{t('payments.status')}</th><th></th></tr></thead>
            <tbody>
              {items.map((p) => (
                <tr key={p.id || p.referencePaiement}>
                  <td><strong>{p.referencePaiement || p.reference || p.id}</strong></td>
                  <td>{format(p.montant, p.devise)}</td>
                  <td className="muted">{p.moyenPaiement || p.canal || p.methode || '-'}</td>
                  <td><span className={'badge ' + (p.statut === 'SUCCESS' || p.statut === 'REUSSI' || p.statut === 'CONFIRME' ? 'success' : p.statut === 'FAILED' || p.statut === 'ECHEC' ? 'danger' : 'warning')}>{p.statut || 'INCONNU'}</span></td>
                  <td><Link className="btn ghost small" to={`/paiements/${p.id || p.transactionId || p.referencePaiement}`} state={{payment:p}}>{t('payments.detail')}</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
          {items.length === 0 && <div className="empty-state"><h3>{t('payments.none')}</h3><p>{t('payments.noTransaction')}</p></div>}
        </div>
      )}
    </div>
  );
}
