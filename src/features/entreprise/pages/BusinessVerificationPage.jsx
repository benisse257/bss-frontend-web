import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { businessApi } from '../services/businessApi';
import { documentApi } from '@/services/api/documentApi';
import { StatusBadge } from '@/components/common/StatusBadge/StatusBadge';
import { useTranslation } from 'react-i18next';

export default function BusinessVerificationPage() {
  const { t } = useTranslation();
  const qc = useQueryClient();
  const [note, setNote] = useState('');
  const [file, setFile] = useState(null);
  const [typePiece, setTypePiece] = useState('');
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');

  const { data: me } = useQuery({ queryKey: ['business-me'], queryFn: businessApi.getMe });
  const { data = [], isLoading, error } = useQuery({ queryKey: ['business-verifications'], queryFn: businessApi.listVerificationRequests });
  const items = Array.isArray(data) ? data : (data?.content || []);
  const latest = items[0];

  const createReq = useMutation({
    mutationFn: (payload) => businessApi.createVerificationRequest(payload),
    onSuccess: () => { setMsg(t('business.verificationSent')); setNote(''); qc.invalidateQueries({ queryKey: ['business-verifications'] }); },
    onError: (e) => setErr(e?.normalized?.message || t('business.createError')),
  });

  const attach = useMutation({
    mutationFn: async ({ demandeId, file: f, typePiece: tp }) => {
      const doc = await documentApi.upload(f);
      const documentId = doc?.id;
      if (!documentId) throw new Error(t('business.uploadNoId'));
      return businessApi.addVerificationDocument(demandeId, { documentId, typePiece: tp || undefined });
    },
    onSuccess: () => { setMsg(t('business.documentAttached')); setFile(null); setTypePiece(''); qc.invalidateQueries({ queryKey: ['business-verifications'] }); },
    onError: (e) => setErr(e?.normalized?.message || e?.message || t('business.attachError')),
  });

  return (
    <div className="page">
      <div className="page-header"><div><span className="eyebrow">{t('business.title')}</span><h1>{t('business.verification')}</h1><p className="muted">{t('business.verificationSubtitle')}</p></div>{(me?.statutVerification || latest?.statut) && <StatusBadge status={me?.statutVerification || latest?.statut} />}</div>
      {msg && <div className="alert success" style={{marginBottom:'1rem'}}>{msg}</div>}
      {err && <div className="alert error" style={{marginBottom:'1rem'}}>{err}</div>}
      <div className="grid grid-2" style={{alignItems:'start'}}>
        <section className="card card-pad">
          <h2 style={{fontSize:'1.05rem',marginBottom:'.75rem'}}>{t('business.myRequests')}</h2>
          {isLoading && <p className="muted">{t('common.loading')}</p>}
          {error && <div className="alert error">{error?.normalized?.message || t('business.loadError')}</div>}
          {!isLoading && !error && <div className="grid" style={{gap:'.5rem'}}>
            {items.map((d) => (
              <article key={d.id} className="card card-pad">
                <div style={{display:'flex',justifyContent:'space-between',gap:'.5rem'}}><strong>{t('business.requestTitle',{id:d.id})}</strong><StatusBadge status={d.statut} /></div>
                <p className="muted" style={{fontSize:'.82rem',marginTop:'.25rem'}}>{t('business.created')}: {d.dateCreation || '-'}</p>
                {d.motifRejet && <p className="muted" style={{fontSize:'.85rem',marginTop:'.25rem'}}>{t('business.reason')}: {d.motifRejet}</p>}
                {Array.isArray(d.documentIds) && d.documentIds.length > 0 && <p className="muted" style={{fontSize:'.82rem',marginTop:'.25rem'}}>{t('business.linkedDocuments')}: {d.documentIds.join(', ')}</p>}
              </article>
            ))}
            {items.length === 0 && <p className="muted">{t('business.noVerification')}</p>}
          </div>}
        </section>
        <section className="card card-pad">
          <h2 style={{fontSize:'1.05rem',marginBottom:'.75rem'}}>{t('business.newRequest')}</h2>
          <form className="form-grid" onSubmit={(e)=>{e.preventDefault(); setErr(''); setMsg(''); createReq.mutate({ note: note || undefined });}}>
            <div className="field"><label>{t('business.noteOptional')}</label><textarea className="input" rows={3} value={note} onChange={(e)=>setNote(e.target.value)} /></div>
            <div className="form-actions"><button className="btn" type="submit" disabled={createReq.isPending}>{createReq.isPending?t('common.sending'):t('business.createRequest')}</button></div>
          </form>

          <h2 style={{fontSize:'1.05rem',margin:'1.25rem 0 .75rem'}}>{t('business.attachmentTitle')}</h2>
          {!latest && <p className="muted">{t('business.createFirst')}</p>}
          {latest && (
            <form className="form-grid" onSubmit={(e)=>{e.preventDefault(); setErr(''); setMsg(''); if(!file) return setErr(t('business.selectFile')); attach.mutate({ demandeId: latest.id, file, typePiece });}}>
              <p className="muted" style={{fontSize:'.82rem'}}>{t('business.attachmentInfo',{id:latest.id})}</p>
              <div className="field"><label>{t('business.documentType')}</label><input className="input" value={typePiece} onChange={(e)=>setTypePiece(e.target.value)} placeholder={t('business.documentTypePlaceholder')} /></div>
              <div className="field"><label>{t('business.file')}</label><input className="input" type="file" onChange={(e)=>setFile(e.target.files?.[0] || null)} /></div>
              <div className="form-actions"><button className="btn secondary" type="submit" disabled={attach.isPending}>{attach.isPending?t('common.sending'):t('business.uploadAttach')}</button></div>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}
