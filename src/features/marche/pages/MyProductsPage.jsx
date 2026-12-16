import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { marketApi } from '../services/marketApi';
import { useTranslation } from 'react-i18next';

const empty = { nom: '', description: '', prix: '', devise: 'BIF', categorieId: '' };
export default function MyProductsPage() {
  const { t } = useTranslation();
  const qc = useQueryClient();
  const { data = [], isLoading, error } = useQuery({ queryKey: ['my-products'], queryFn: marketApi.myProducts });
  const [form, setForm] = useState(empty);
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');
  const items = Array.isArray(data) ? data : (data?.content || []);
  const create = useMutation({
    mutationFn: (payload) => marketApi.create(payload),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['my-products'] }); setForm(empty); setMsg(t('market.myProducts.messages.created')); setErr(''); },
    onError: (e) => setErr(e?.normalized?.message || t('market.myProducts.errors.create')),
  });
  const publish = useMutation({ mutationFn: (id) => marketApi.publish(id), onSuccess: () => { qc.invalidateQueries({ queryKey: ['my-products'] }); setMsg(t('market.myProducts.messages.published')); } });
  const remove = useMutation({ mutationFn: (id) => marketApi.remove(id), onSuccess: () => { qc.invalidateQueries({ queryKey: ['my-products'] }); setMsg(t('market.myProducts.messages.deleted')); } });

  const onSubmit = (e) => {
    e.preventDefault(); setMsg(''); setErr('');
    if (!form.nom.trim()) { setErr(t('market.form.errors.nameRequired')); return; }
    create.mutate({ nom: form.nom.trim(), description: form.description || undefined, prix: form.prix ? Number(form.prix) : undefined, devise: form.devise || 'BIF', categorieId: form.categorieId ? Number(form.categorieId) : undefined });
  };

  return (
    <div className="page">
      <div className="page-header"><div><span className="eyebrow">{t('market.eyebrow')}</span><h1>{t('market.myProducts.title')}</h1><p className="muted">{t('market.myProducts.subtitle')}</p></div></div>
      {msg && <div className="alert success" style={{marginBottom:'1rem'}}>{msg}</div>}
      {err && <div className="alert error" style={{marginBottom:'1rem'}}>{err}</div>}
      <form className="card card-pad form-grid" style={{marginBottom:'1rem'}} onSubmit={onSubmit}>
        <h2 style={{fontSize:'1rem'}}>{t('market.myProducts.newProduct')}</h2>
        <div className="form-row"><div className="field"><label>{t('market.form.nameRequired')}</label><input className="input" value={form.nom} onChange={(e)=>setForm({...form,nom:e.target.value})} required /></div><div className="field"><label>{t('market.fields.price')}</label><input className="input" type="number" min="0" value={form.prix} onChange={(e)=>setForm({...form,prix:e.target.value})} /></div></div>
        <div className="form-row"><div className="field"><label>{t('market.form.currency')}</label><input className="input" value={form.devise} onChange={(e)=>setForm({...form,devise:e.target.value})} /></div><div className="field"><label>{t('market.form.categoryId')}</label><input className="input" type="number" min="1" value={form.categorieId} onChange={(e)=>setForm({...form,categorieId:e.target.value})} /></div></div>
        <div className="field"><label>{t('market.fields.description')}</label><textarea className="input" rows={3} value={form.description} onChange={(e)=>setForm({...form,description:e.target.value})} /></div>
        <div className="form-actions"><button className="btn" type="submit" disabled={create.isPending}>{create.isPending ? t('common.creating') : t('market.myProducts.actions.createProduct')}</button></div>
      </form>

      {isLoading ? <p className="muted">{t('common.loading')}</p> : error ? <div className="alert error">{error?.normalized?.message || t('market.myProducts.errors.load')}</div> : (
        <div className="card" style={{overflowX:'auto'}}>
          <table className="table"><thead><tr><th>{t('market.myProducts.table.product')}</th><th>{t('market.fields.price')}</th><th>{t('common.status')}</th><th>{t('common.actions')}</th></tr></thead>
            <tbody>{items.map((p)=>(
              <tr key={p.id}>
                <td><strong>{p.nom || p.name}</strong><div className="muted" style={{fontSize:'.82rem'}}>{p.description || ''}</div></td>
                <td>{p.prix != null ? `${p.prix} ${p.devise || 'BIF'}` : '-'}</td>
                <td>{p.statut || '-'}</td>
                <td style={{display:'flex',gap:'.4rem',flexWrap:'wrap'}}>
                  <Link className="btn small secondary" to={`/marche/produits/${p.id}`}>{t('common.view')}</Link>
                  <button className="btn small secondary" type="button" disabled={publish.isPending} onClick={()=>publish.mutate(p.id)}>{t('market.myProducts.actions.publish')}</button>
                  <button className="btn small danger" type="button" disabled={remove.isPending} onClick={()=>{ if(window.confirm(t('market.myProducts.confirm.delete'))) remove.mutate(p.id); }}>{t('common.delete')}</button>
                </td>
              </tr>
            ))}</tbody>
          </table>
          {items.length === 0 && <div className="empty-state"><h3>{t('market.myProducts.empty.title')}</h3><p>{t('market.myProducts.empty.description')}</p></div>}
        </div>
      )}
    </div>
  );
}

