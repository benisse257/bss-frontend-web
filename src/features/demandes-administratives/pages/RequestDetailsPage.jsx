import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { StatusBadge } from '@/components/common/StatusBadge/StatusBadge';
import { useAuth } from '@/hooks/useAuth';
import { ROLES } from '@/config/permissionsConfig';
import { administrativeRequestApi } from '../services/administrativeRequestApi';
import { useTranslation } from 'react-i18next';

export default function RequestDetailsPage() {
  const { t } = useTranslation();
  const { id } = useParams();
  const qc = useQueryClient();
  const { user } = useAuth();
  const isPublicAdmin = (user?.roles || []).some((r) => r.code === ROLES.PUBLIC_ADMIN);
  const { data, isLoading } = useQuery({ queryKey: ['admin-request', id], queryFn: () => administrativeRequestApi.getById(id) });
  const [note, setNote] = useState('');
  const [msg, setMsg] = useState('');

  const mutate = useMutation({
    mutationFn: (statut) => administrativeRequestApi.updateStatus(id, { statut, note }),
    onSuccess: (_, statut) => { qc.invalidateQueries({ queryKey: ['admin-request', id] }); qc.invalidateQueries({ queryKey: ['admin-requests'] }); setMsg(t('requests.details.statusUpdated',{status:t(`status.${statut}`,{defaultValue:statut})})); },
  });

  if (isLoading) return <div className="page"><p className="muted">{t('common.loading')}</p></div>;
  if (!data) return <div className="page"><p className="muted">{t('requests.details.notFound')}</p></div>;

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <span className="eyebrow">{t('requests.details.eyebrow')}</span>
          <h1>{data.objet || t('requests.details.fallbackTitle')}</h1>
          <p className="muted">{t('requests.details.reference',{reference:data.ref || data.reference || data.id})}</p>
        </div>
        <StatusBadge status={data.statut} />
      </div>
      {msg && <div className="alert success" style={{ marginBottom: '1rem' }}>{msg}</div>}
      <div className="grid grid-2">
        <section className="card card-pad">
          <h2 style={{ fontSize: '1.05rem', marginBottom: '.75rem' }}>{t('requests.details.infoTitle')}</h2>
          <dl className="grid" style={{ gap: '.6rem' }}>
            {[[t('requests.fields.requester'), data.demandeur || '-'], [t('common.date'), data.date || '-'], [t('common.status'), data.statut || '-'], [t('requests.details.note'), data.note || '-']].map(([k,v]) => (
              <div key={k}><dt className="muted" style={{ fontSize: '.8rem' }}>{k}</dt><dd style={{ fontWeight: 600 }}>{String(v)}</dd></div>
            ))}
          </dl>
        </section>
        {isPublicAdmin && (
          <section className="card card-pad">
            <h2 style={{ fontSize: '1.05rem', marginBottom: '.75rem' }}>{t('requests.details.processingTitle')}</h2>
            <p className="muted" style={{ fontSize: '.9rem', marginBottom: '.75rem' }}>{t('requests.details.processingHint')}</p>
            <div className="field" style={{ marginBottom: '.75rem' }}>
              <label>{t('requests.details.note')} ({t('common.optional').toLowerCase()})</label>
              <textarea className="input" rows={4} value={note} onChange={(e) => setNote(e.target.value)} placeholder={t('requests.details.notePlaceholder')} />
            </div>
            <div style={{ display: 'flex', gap: '.5rem', flexWrap: 'wrap' }}>
              <button className="btn" type="button" onClick={() => mutate.mutate('APPROVED')}>{t('requests.actions.approve')}</button>
              <button className="btn secondary" type="button" onClick={() => mutate.mutate('PENDING')}>{t('requests.actions.pending')}</button>
              <button className="btn danger" type="button" onClick={() => mutate.mutate('REJECTED')}>{t('requests.actions.reject')}</button>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
