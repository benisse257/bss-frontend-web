import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { businessApi } from '../services/businessApi';
import { geolocationApi } from '@/features/geolocalisation/services/geolocationApi';
import { useTranslation } from 'react-i18next';

export default function BusinessLocationsPage() {
  const { t } = useTranslation();
  const qc = useQueryClient();
  const [form, setForm] = useState({ provinceId: '', communeId: '', libelleZone: '' });
  const [error, setError] = useState('');
  const { data = [], isLoading, error: loadError } = useQuery({ queryKey: ['business-zones'], queryFn: businessApi.listZones });
  const { data: provinces = [] } = useQuery({ queryKey: ['geo-provinces-public'], queryFn: geolocationApi.listPublicProvinces });
  const { data: communes = [] } = useQuery({ queryKey: ['geo-communes-public', form.provinceId], queryFn: () => geolocationApi.listPublicCommunes(form.provinceId), enabled: !!form.provinceId });
  const items = Array.isArray(data) ? data : (data?.content || []);
  const add = useMutation({
    mutationFn: (payload) => businessApi.addZone(payload),
    onSuccess: () => { setForm({ provinceId: '', communeId: '', libelleZone: '' }); qc.invalidateQueries({ queryKey: ['business-zones'] }); },
    onError: (e) => setError(e?.normalized?.message || t('business.addError')),
  });
  const del = useMutation({ mutationFn: (id) => businessApi.deleteZone(id), onSuccess: () => qc.invalidateQueries({ queryKey: ['business-zones'] }), onError: (e)=>setError(e?.normalized?.message || t('business.deleteError')) });
  const provinceName = (id) => (Array.isArray(provinces)?provinces:[]).find((p)=>String(p.id)===String(id))?.nom || (Array.isArray(provinces)?provinces:[]).find((p)=>String(p.id)===String(id))?.name || id;
  const onSubmit = (e) => {
    e.preventDefault(); setError('');
    if (!form.provinceId && !form.communeId && !form.libelleZone.trim()) return setError(t('business.atLeastOneZone'));
    add.mutate({
      provinceId: form.provinceId ? Number(form.provinceId) : undefined,
      communeId: form.communeId ? Number(form.communeId) : undefined,
      libelleZone: form.libelleZone || undefined,
    });
  };
  return (
    <div className="page">
      <div className="page-header"><div><span className="eyebrow">{t('business.title')}</span><h1>{t('business.locations')}</h1><p className="muted">{t('business.locationsSubtitle')}</p></div></div>
      {error && <div className="alert error" style={{marginBottom:'1rem'}}>{error}</div>}
      <div className="grid grid-2" style={{alignItems:'start'}}>
        <section className="card card-pad">
          <h2 style={{fontSize:'1.05rem',marginBottom:'.75rem'}}>{t('business.myZones')}</h2>
          {isLoading && <p className="muted">{t('common.loading')}</p>}
          {loadError && <div className="alert error">{loadError?.normalized?.message || t('business.loadError')}</div>}
          {!isLoading && !loadError && <div className="grid" style={{gap:'.5rem'}}>
            {items.map((z) => (
              <div key={z.id} className="card card-pad" style={{display:'flex',justifyContent:'space-between',gap:'.75rem',alignItems:'start'}}>
                <div><strong>{z.libelleZone || `${t('business.locations')} #${z.id}`}</strong><p className="muted" style={{fontSize:'.85rem',marginTop:'.2rem'}}>{t('business.province')}: {provinceName(z.provinceId) || '-'} {z.communeId ? `· ${t('business.commune')} ID: ${z.communeId}` : ''}</p></div>
                <button className="btn secondary small" type="button" disabled={del.isPending} onClick={()=>del.mutate(z.id)}>{t('common.delete')}</button>
              </div>
            ))}
            {items.length === 0 && <p className="muted">{t('business.noZones')}</p>}
          </div>}
        </section>
        <section className="card card-pad">
          <h2 style={{fontSize:'1.05rem',marginBottom:'.75rem'}}>{t('business.addZone')}</h2>
          <form className="form-grid" onSubmit={onSubmit}>
            <div className="field"><label>{t('business.province')}</label><select className="input" value={form.provinceId} onChange={(e)=>setForm({...form,provinceId:e.target.value,communeId:''})}><option value="">{t('business.select')}</option>{(Array.isArray(provinces)?provinces:[]).map((p)=><option key={p.id} value={p.id}>{p.nom || p.name}</option>)}</select></div>
            <div className="field"><label>{t('business.commune')}</label><select className="input" value={form.communeId} onChange={(e)=>setForm({...form,communeId:e.target.value})} disabled={!form.provinceId}><option value="">{t('business.select')}</option>{(Array.isArray(communes)?communes:[]).map((c)=><option key={c.id} value={c.id}>{c.nom || c.name}</option>)}</select></div>
            <div className="field"><label>{t('business.zoneLabel')}</label><input className="input" value={form.libelleZone} onChange={(e)=>setForm({...form,libelleZone:e.target.value})} /></div>
            <div className="form-actions"><button className="btn" type="submit" disabled={add.isPending}>{add.isPending?t('common.adding'):t('common.add')}</button></div>
          </form>
        </section>
      </div>
    </div>
  );
}
