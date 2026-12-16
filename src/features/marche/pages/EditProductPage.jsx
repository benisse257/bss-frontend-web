import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { marketApi } from '../services/marketApi';
import { documentApi } from '@/services/api/documentApi';
import { useTranslation } from 'react-i18next';

function EditProductForm({ id, data }) {
  const { t } = useTranslation();
  const nav = useNavigate();
  const [form, setForm] = useState({
    nom: data?.nom || data?.name || '',
    description: data?.description || '',
    prix: data?.prix ?? '',
    devise: data?.devise || 'BIF',
    categorieId: data?.categorieId || '',
  });
  const [files, setFiles] = useState([]);
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState('');
  const [ok, setOk] = useState('');

  const onSubmit = async (e) => {
    e.preventDefault(); setErr(''); setOk(''); setSaving(true);
    try {
      await marketApi.update(id, { nom: form.nom.trim(), description: form.description || undefined, prix: form.prix !== '' ? Number(form.prix) : undefined, devise: form.devise || 'BIF', categorieId: form.categorieId ? Number(form.categorieId) : undefined });
      for (let i = 0; i < files.length; i++) {
        const doc = await documentApi.upload(files[i]);
        const documentId = doc?.id || doc?.documentId;
        if (documentId) await marketApi.addImage(id, { documentId, ordre: i, principale: false });
      }
      setOk(t('market.edit.updated'));
      setTimeout(() => nav('/marche/mes-produits'), 600);
    } catch (e2) { setErr(e2?.normalized?.message || t('market.edit.errors.update')); }
    finally { setSaving(false); }
  };

  return (
    <form className="card card-pad form-grid" style={{maxWidth:760}} onSubmit={onSubmit}>
      {ok && <div className="alert success">{ok}</div>}
      {err && <div className="alert error">{err}</div>}
      <div className="field"><label>{t('market.form.nameRequired')}</label><input className="input" value={form.nom} onChange={(e)=>setForm({...form,nom:e.target.value})} required /></div>
      <div className="field"><label>{t('market.fields.description')}</label><textarea className="input" rows={4} value={form.description} onChange={(e)=>setForm({...form,description:e.target.value})} /></div>
      <div className="form-row"><div className="field"><label>{t('market.fields.price')}</label><input className="input" type="number" min="0" value={form.prix} onChange={(e)=>setForm({...form,prix:e.target.value})} /></div><div className="field"><label>{t('market.form.currency')}</label><input className="input" value={form.devise} onChange={(e)=>setForm({...form,devise:e.target.value})} /></div></div>
      <div className="field"><label>{t('market.form.categoryId')}</label><input className="input" type="number" min="1" value={form.categorieId} onChange={(e)=>setForm({...form,categorieId:e.target.value})} /></div>
      <div className="field"><label>{t('market.fields.editImages')}</label><input className="input" type="file" accept="image/*" multiple onChange={(e)=>setFiles(Array.from(e.target.files||[]))} /></div>
      <div className="form-actions"><button className="btn" type="submit" disabled={saving}>{saving ? t('common.saving') : t('common.save')}</button></div>
    </form>
  );
}

export default function EditProductPage() {
  const { t } = useTranslation();
  const { id } = useParams();
  const { data, isLoading, error } = useQuery({ queryKey: ['market-product', id], queryFn: () => marketApi.getById(id), enabled: !!id });
  if (isLoading) return <div className="page"><p className="muted">{t('common.loading')}</p></div>;
  if (error) return <div className="page"><div className="alert error">{error?.normalized?.message || t('market.catalog.loadError')}</div></div>;
  return (
    <div className="page">
      <div className="page-header"><div><span className="eyebrow">{t('market.eyebrow')}</span><h1>{t('market.edit.title')}</h1><p className="muted">{t('market.edit.subtitle')}</p></div></div>
      <EditProductForm key={data?.id || id} id={id} data={data} />
    </div>
  );
}
