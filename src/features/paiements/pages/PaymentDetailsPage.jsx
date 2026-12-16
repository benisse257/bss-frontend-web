import { useLocation, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { paymentApi } from '../services/paymentApi';
import { StatusBadge } from '@/components/common/StatusBadge/StatusBadge';
import { useTranslation } from 'react-i18next';

export default function PaymentDetailsPage() {
  const { t } = useTranslation();
  const { id } = useParams();
  const { state } = useLocation();
  const { data: history = [], isLoading, error } = useQuery({ queryKey: ['payments-history'], queryFn: paymentApi.history });
  const items = Array.isArray(history) ? history : (history?.content || []);
  const fromState = state?.payment;
  const payment = fromState || items.find((p) => String(p.id) === String(id) || String(p.transactionId) === String(id) || String(p.referencePaiement) === String(id));
  const format = (montant, devise) => new Intl.NumberFormat('fr-BI').format(montant || 0) + ' ' + (devise || 'BIF');

  return (
    <div className="page">
      <div className="page-header"><div><span className="eyebrow">{t('payments.title')}</span><h1>{t('payments.details')}</h1><p className="muted">{t('payments.detailsSubtitle')}</p></div>{payment?.statut && <StatusBadge status={payment.statut} />}</div>
      {isLoading && !fromState && <p className="muted">{t('common.loading')}</p>}
      {error && !fromState && <div className="alert error">{error?.normalized?.message || t('payments.paymentLoadError')}</div>}
      {!isLoading && !payment && <div className="empty-state"><h3>{t('payments.notFound')}</h3><p>{t('payments.noDetail')}</p></div>}
      {payment && (
        <div className="card card-pad" style={{maxWidth:760}}>
          <dl className="grid" style={{gap:'.6rem'}}>
            {[[t('payments.reference'), payment.referencePaiement || payment.reference || payment.id], [t('payments.transactionId'), payment.id || payment.transactionId], [t('payments.subscription'), payment.souscriptionId], [t('payments.amount'), format(payment.montant, payment.devise)], [t('payments.channelMethod'), payment.canal || payment.moyenPaiement || payment.methode], [t('payments.status'), payment.statut], [t('payments.date'), payment.dateCreation || payment.createdAt || payment.date]].map(([k,v]) => (
              <div key={k}><dt className="muted" style={{fontSize:'.8rem'}}>{k}</dt><dd style={{fontWeight:600}}>{v ?? '-'}</dd></div>
            ))}
          </dl>
          <p className="muted" style={{fontSize:'.82rem',marginTop:'1rem'}}>{t('payments.backendStatus')}</p>
        </div>
      )}
    </div>
  );
}
