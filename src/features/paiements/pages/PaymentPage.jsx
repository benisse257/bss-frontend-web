import { useMemo, useState } from 'react';
import { useMutation, useQuery } from '@tanstack/react-query';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { paymentApi } from '../services/paymentApi';
import { subscriptionApi } from '@/features/abonnements/services/subscriptionApi';
import { useTranslation } from 'react-i18next';

export default function PaymentPage() {
  const { t } = useTranslation();
  const nav = useNavigate();
  const [params] = useSearchParams();
  const preselected = params.get('souscriptionId') || '';
  const [form, setForm] = useState({ souscriptionId: preselected, montant: '', canal: 'MOBILE_MONEY', devise: 'BIF', referenceExterne: '' });
  const [error, setError] = useState('');

  const { data: current } = useQuery({ queryKey: ['my-subscription'], queryFn: subscriptionApi.mySubscription });
  const { data: history = [] } = useQuery({ queryKey: ['subscriptions-history'], queryFn: subscriptionApi.history });
  const subs = useMemo(() => {
    const list = Array.isArray(history) ? history : (history?.content || []);
    const map = new Map();
    if (current?.id) map.set(current.id, current);
    list.forEach((s) => { if (s?.id) map.set(s.id, s); });
    return Array.from(map.values());
  }, [current, history]);

  const selected = subs.find((s) => String(s.id) === String(form.souscriptionId));

  const init = useMutation({
    mutationFn: (payload) => paymentApi.initiate(payload),
    onSuccess: (res) => {
      const id = res?.id || res?.transactionId;
      if (id) nav(`/paiements/${id}`, { state: { payment: res } });
    },
    onError: (e) => setError(e?.normalized?.message || t('payments.createError')),
  });

  const onSubmit = (e) => {
    e.preventDefault(); setError('');
    if (!form.souscriptionId) return setError(t('payments.selectSubscription'));
    const montant = Number(form.montant);
    if (!montant || montant <= 0) return setError(t('payments.invalidAmount'));
    if (!form.canal?.trim()) return setError(t('payments.channelRequired'));
    init.mutate({
      souscriptionId: Number(form.souscriptionId),
      montant,
      canal: form.canal.trim(),
      devise: form.devise || undefined,
      referenceExterne: form.referenceExterne || undefined,
    });
  };

  return (
    <div className="page">
      <div className="page-header"><div><span className="eyebrow">{t('payments.title')}</span><h1>{t('payments.initiate')}</h1><p className="muted">{t('payments.initSubtitle')}</p></div></div>
      <form className="card card-pad form-grid" style={{maxWidth:760}} onSubmit={onSubmit}>
        {error && <div className="alert error">{error}</div>}
        <div className="field">
          <label>{t('payments.subscription')} *</label>
          <select className="input" value={form.souscriptionId} onChange={(e)=>setForm({...form,souscriptionId:e.target.value})} required>
            <option value="">{t('payments.selectSubscriptionOption')}</option>
            {subs.map((s) => (
              <option key={s.id} value={s.id}>#{s.id} - {s.formule?.nom || s.formuleNom || t('payments.plan')} ({s.statut || s.status || t('payments.unknownStatus')})</option>
            ))}
          </select>
          {subs.length === 0 && <p className="muted" style={{fontSize:'.82rem',marginTop:'.35rem'}}>{t('payments.noSubscription')}</p>}
        </div>
        {selected && (
          <div className="muted" style={{fontSize:'.88rem'}}>{t('payments.selectedSubscription')}: {selected.formule?.nom || selected.formuleNom || t('payments.plan')} — {t('payments.status')}: {selected.statut || selected.status || '-'}{selected.formule?.prix ? ` — ${t('payments.planPrice')}: ${selected.formule.prix} ${selected.formule?.devise || ''}` : ''}</div>
        )}
        <div className="form-row">
          <div className="field"><label>{t('payments.amount')} *</label><input className="input" type="number" min="0.01" step="0.01" value={form.montant} onChange={(e)=>setForm({...form,montant:e.target.value})} required /></div>
          <div className="field"><label>{t('payments.currency')}</label><input className="input" value={form.devise} onChange={(e)=>setForm({...form,devise:e.target.value})} placeholder="BIF" /></div>
        </div>
        <div className="form-row">
          <div className="field"><label>{t('payments.channel')} *</label>
            <select className="input" value={form.canal} onChange={(e)=>setForm({...form,canal:e.target.value})} required>
              <option value="MOBILE_MONEY">MOBILE_MONEY</option>
              <option value="BANK_TRANSFER">BANK_TRANSFER</option>
              <option value="CASH">CASH</option>
              <option value="CARD">CARD</option>
            </select>
          </div>
          <div className="field"><label>{t('payments.externalReference')}</label><input className="input" value={form.referenceExterne} onChange={(e)=>setForm({...form,referenceExterne:e.target.value})} /></div>
        </div>
        <div className="form-actions"><button className="btn" type="submit" disabled={init.isPending || subs.length===0}>{init.isPending ? t('common.sending') : t('payments.initAction')}</button></div>
      </form>
    </div>
  );
}
