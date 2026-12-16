import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { businessApi } from '../services/businessApi';
import { useTranslation } from 'react-i18next';

export default function BusinessActivitiesPage() {
  const { t } = useTranslation();
  const qc = useQueryClient();
  const [form, setForm] = useState({ libelle: '', description: '', secteurActiviteId: '' });
  const [error, setError] = useState('');
  const { data = [], isLoading, error: loadError } = useQuery({ queryKey: ['business-activities'], queryFn: businessApi.listActivities });
  const items = Array.isArray(data) ? data : (data?.content || []);
  const add = useMutation({
    mutationFn: (payload) => businessApi.addActivity(payload),
    onSuccess: () => { setForm({ libelle: '', description: '', secteurActiviteId: '' }); qc.invalidateQueries({ queryKey: ['business-activities'] }); },
    onError: (e) => setError(e?.normalized?.message || t('business.addError')),
  });
  const del = useMutation({
    mutationFn: (id) => businessApi.deleteActivity(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['business-activities'] }),
    onError: (e) => setError(e?.normalized?.message || t('business.deleteError')),
  });
  const onSubmit = (e) => {
    e.preventDefault(); setError('');
    if (!form.libelle.trim() && !form.secteurActiviteId) return setError(t('business.requiredActivity'));
    add.mutate({
      libelle: form.libelle || undefined,
      description: form.description || undefined,
      secteurActiviteId: form.secteurActiviteId ? Number(form.secteurActiviteId) : undefined,
    });
  };
  return (
    <div className="page">
      <div className="page-header"><div><span className="eyebrow">{t('business.title')}</span><h1>{t('business.activities')}</h1><p className="muted">{t('business.activitiesSubtitle')}</p></div></div>
      {error && <div className="alert error" style={{marginBottom:'1rem'}}>{error}</div>}
      <div className="grid grid-2" style={{alignItems:'start'}}>
        <section className="card card-pad">
          <h2 style={{fontSize:'1.05rem',marginBottom:'.75rem'}}>{t('business.myActivities')}</h2>
          {isLoading && <p className="muted">{t('common.loading')}</p>}
          {loadError && <div className="alert error">{loadError?.normalized?.message || t('business.loadError')}</div>}
          {!isLoading && !loadError && <div className="grid" style={{gap:'.5rem'}}>
            {items.map((a) => (
              <div key={a.id} className="card card-pad" style={{display:'flex',justifyContent:'space-between',gap:'.75rem',alignItems:'start'}}>
                <div><strong>{a.libelle || a.secteurActiviteLibelle || `${t('business.activities')} #${a.id}`}</strong>{a.description && <p className="muted" style={{fontSize:'.85rem',marginTop:'.2rem'}}>{a.description}</p>}{a.secteurActiviteLibelle && <p className="muted" style={{fontSize:'.8rem'}}>{t('business.sector')}: {a.secteurActiviteLibelle}</p>}</div>
                <button className="btn secondary small" type="button" disabled={del.isPending} onClick={()=>del.mutate(a.id)}>{t('common.delete')}</button>
              </div>
            ))}
            {items.length === 0 && <p className="muted">{t('business.noActivities')}</p>}
          </div>}
        </section>
        <section className="card card-pad">
          <h2 style={{fontSize:'1.05rem',marginBottom:'.75rem'}}>{t('business.addActivity')}</h2>
          <form className="form-grid" onSubmit={onSubmit}>
            <div className="field"><label>{t('business.label')}</label><input className="input" value={form.libelle} onChange={(e)=>setForm({...form,libelle:e.target.value})} /></div>
            <div className="field"><label>{t('common.description')}</label><textarea className="input" rows={3} value={form.description} onChange={(e)=>setForm({...form,description:e.target.value})} /></div>
            <div className="field"><label>{t('business.activityId')}</label><input className="input" type="number" min="1" value={form.secteurActiviteId} onChange={(e)=>setForm({...form,secteurActiviteId:e.target.value})} /></div>
            <div className="form-actions"><button className="btn" type="submit" disabled={add.isPending}>{add.isPending?t('common.adding'):t('common.add')}</button></div>
          </form>
        </section>
      </div>
    </div>
  );
}
