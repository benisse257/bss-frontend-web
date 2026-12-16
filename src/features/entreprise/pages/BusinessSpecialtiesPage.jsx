import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { businessApi } from '../services/businessApi';
import { useTranslation } from 'react-i18next';

export default function BusinessSpecialtiesPage() {
  const { t } = useTranslation();
  const qc = useQueryClient();
  const [libelle, setLibelle] = useState('');
  const [error, setError] = useState('');
  const { data = [], isLoading, error: loadError } = useQuery({ queryKey: ['business-specialites'], queryFn: businessApi.listSpecialites });
  const items = Array.isArray(data) ? data : (data?.content || []);
  const add = useMutation({
    mutationFn: (payload) => businessApi.addSpecialite(payload),
    onSuccess: () => { setLibelle(''); qc.invalidateQueries({ queryKey: ['business-specialites'] }); },
    onError: (e) => setError(e?.normalized?.message || t('business.addError')),
  });
  const del = useMutation({
    mutationFn: (id) => businessApi.deleteSpecialite(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['business-specialites'] }),
    onError: (e) => setError(e?.normalized?.message || t('business.deleteError')),
  });
  return (
    <div className="page">
      <div className="page-header"><div><span className="eyebrow">{t('business.title')}</span><h1>{t('business.specialties')}</h1><p className="muted">{t('business.specialtiesSubtitle')}</p></div></div>
      {error && <div className="alert error" style={{marginBottom:'1rem'}}>{error}</div>}
      <div className="grid grid-2" style={{alignItems:'start'}}>
        <section className="card card-pad">
          <h2 style={{fontSize:'1.05rem',marginBottom:'.75rem'}}>{t('business.mySpecialties')}</h2>
          {isLoading && <p className="muted">{t('common.loading')}</p>}
          {loadError && <div className="alert error">{loadError?.normalized?.message || t('business.loadError')}</div>}
          {!isLoading && !loadError && <div className="grid" style={{gap:'.5rem'}}>
            {items.map((s) => (
              <div key={s.id} className="card card-pad" style={{display:'flex',justifyContent:'space-between',gap:'.75rem',alignItems:'center'}}>
                <strong>{s.libelle || `${t('business.specialties')} #${s.id}`}</strong>
                <button className="btn secondary small" type="button" disabled={del.isPending} onClick={()=>del.mutate(s.id)}>{t('common.delete')}</button>
              </div>
            ))}
            {items.length === 0 && <p className="muted">{t('business.noSpecialties')}</p>}
          </div>}
        </section>
        <section className="card card-pad">
          <h2 style={{fontSize:'1.05rem',marginBottom:'.75rem'}}>{t('business.addSpecialty')}</h2>
          <form className="form-grid" onSubmit={(e)=>{e.preventDefault(); setError(''); if(!libelle.trim()) return setError(t('business.labelRequired')); add.mutate({ libelle: libelle.trim() });}}>
            <div className="field"><label>{t('business.label')} *</label><input className="input" value={libelle} onChange={(e)=>setLibelle(e.target.value)} required /></div>
            <div className="form-actions"><button className="btn" type="submit" disabled={add.isPending}>{add.isPending?t('common.adding'):t('common.add')}</button></div>
          </form>
        </section>
      </div>
    </div>
  );
}
