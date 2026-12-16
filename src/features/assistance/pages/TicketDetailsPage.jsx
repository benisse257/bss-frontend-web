import { useParams, Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { assistanceApi } from '../services/assistanceApi';
import { documentApi } from '@/services/api/documentApi';

export default function TicketDetailsPage() {
  const { t } = useTranslation();
  const { id } = useParams();
  const qc = useQueryClient();
  const { data, isLoading, error } = useQuery({ queryKey: ['ticket', id], queryFn: () => assistanceApi.getMineById(id).catch(()=>assistanceApi.getById(id)), enabled: !!id });
  const { data: messages = [] } = useQuery({ queryKey: ['ticket-msg', id], queryFn: () => assistanceApi.listMyMessages(id).catch(()=>assistanceApi.listMessages(id)), enabled: !!id });
  const { data: attachments = [] } = useQuery({ queryKey: ['ticket-att', id], queryFn: () => assistanceApi.listAttachments(id), enabled: !!id });
  const [text, setText] = useState('');
  const [file, setFile] = useState(null);
  const [err, setErr] = useState('');
  const [ok, setOk] = useState('');
  const send = useMutation({
    mutationFn: () => assistanceApi.sendMyMessage(id, { contenu: text }).catch(()=>assistanceApi.sendMessage(id, { contenu: text })),
    onSuccess: () => { setText(''); setErr(''); qc.invalidateQueries({ queryKey: ['ticket-msg', id] }); },
    onError: (e) => setErr(e?.normalized?.message || t('assistance.errors.sendFailed')),
  });
  const upload = useMutation({
    mutationFn: async () => {
      if (!file) throw new Error(t('assistance.errors.selectFile'));
      const doc = await documentApi.upload(file);
      const documentId = doc?.id || doc?.documentId;
      if (!documentId) throw new Error(t('assistance.errors.uploadMissingId'));
      return assistanceApi.addMyAttachment(id, { documentId }).catch(()=>assistanceApi.addAttachment(id, { documentId }));
    },
    onSuccess: () => { setFile(null); setErr(''); setOk(t('assistance.success.attachmentAdded')); qc.invalidateQueries({ queryKey: ['ticket-att', id] }); },
    onError: (e) => { setOk(''); setErr(e?.normalized?.message || e.message || t('assistance.errors.addAttachmentFailed')); },
  });
  const items = Array.isArray(messages) ? messages : (messages?.content || []);
  const files = Array.isArray(attachments) ? attachments : (attachments?.content || []);
  if (isLoading) return <div className="page"><p className="muted">{t('common.loading')}</p></div>;
  if (error) return <div className="page"><div className="alert error">{error?.normalized?.message || t('assistance.errors.loadFailed')}</div></div>;
  if (!data) return <div className="page"><div className="empty-state"><h3>{t('assistance.errors.ticketNotFound')}</h3><Link className="btn secondary" to="/assistance">{t('common.back')}</Link></div></div>;
  return (
    <div className="page">
      <div className="page-header"><div><span className="eyebrow">{t('nav.assistance')}</span><h1>{data.sujet || data.titre || t('assistance.ticketNumber',{id})}</h1><p className="muted">{t('assistance.details.status',{status:data.statut || data.status || '-'})}</p></div><Link className="btn secondary" to="/assistance">{t('common.back')}</Link></div>
      <div className="grid grid-2">
        <section className="card card-pad">
          <h2 style={{fontSize:'1.05rem',marginBottom:'.75rem'}}>{t('common.details')}</h2>
          <p className="muted">{data.description || '-'}</p>
          <h3 style={{fontSize:'1rem',margin:'1rem 0 .5rem'}}>{t('assistance.details.attachmentsTitle')}</h3>
          {ok && <div className="alert success" style={{marginBottom:'.5rem'}}>{ok}</div>}
          {err && <div className="alert error" style={{marginBottom:'.5rem'}}>{err}</div>}
          <div className="field"><label>{t('assistance.details.addFile')}</label><input className="input" type="file" onChange={(e)=>setFile(e.target.files?.[0] || null)} /></div>
          <div className="form-actions" style={{marginTop:'.5rem'}}><button className="btn secondary" type="button" disabled={upload.isPending || !file} onClick={()=>upload.mutate()}>{upload.isPending ? t('common.sending') : t('assistance.actions.attachFile')}</button></div>
          <ul style={{marginTop:'.75rem', paddingLeft:'1.1rem'}}>
            {files.map((f)=> (<li key={f.id}>{f.nomFichier || f.nom || t('assistance.documentNumber',{id:f.documentId || f.id})}</li>))}
            {files.length === 0 && <li className="muted">{t('assistance.empty.noAttachments')}</li>}
          </ul>
        </section>
        <section className="card card-pad">
          <h2 style={{fontSize:'1.05rem',marginBottom:'.75rem'}}>{t('assistance.details.messagesTitle')}</h2>
          <div style={{display:'grid',gap:'.5rem', marginBottom:'.75rem'}}>
            {items.map((m)=> (<div key={m.id} className="card" style={{padding:'.6rem .75rem', background:'#f8fafc'}}><div className="muted" style={{fontSize:'.78rem'}}>{m.auteurNom || m.auteur || ''} {m.dateCreation ? `· ${m.dateCreation}` : ''}</div><div>{m.contenu || m.message || ''}</div></div>))}
            {items.length === 0 && <p className="muted">{t('assistance.empty.noMessages')}</p>}
          </div>
          <div className="field"><label>{t('assistance.details.newMessage')}</label><textarea className="input" rows={3} value={text} onChange={(e)=>setText(e.target.value)} /></div>
          <div className="form-actions" style={{marginTop:'.5rem'}}><button className="btn" type="button" disabled={send.isPending || !text.trim()} onClick={()=>send.mutate()}>{send.isPending ? t('common.sending') : t('common.send')}</button></div>
        </section>
      </div>
    </div>
  );
}
