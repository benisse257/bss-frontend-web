import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { marketApi } from '../services/marketApi';
import { documentApi } from '@/services/api/documentApi';
import { ROUTES } from '@/app/router/routePaths';
import { useTranslation } from 'react-i18next';

export default function CreateProductPage() {
  const { t } = useTranslation();
  const nav = useNavigate();
  const [form, setForm] = useState({ nom: '', description: '', prix: '', devise: 'BIF', categorieId: '' });
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const onSubmit = async (e) => {
    e.preventDefault(); setError('');
    if (!form.nom.trim()) { setError(t('market.form.errors.nameRequired')); return; }
    setLoading(true);
    try {
      const created = await marketApi.create({
        nom: form.nom.trim(),
        description: form.description || undefined,
        prix: form.prix ? Number(form.prix) : undefined,
        devise: form.devise || 'BIF',
        categorieId: form.categorieId ? Number(form.categorieId) : undefined,
      });
      const productId = created?.id;
      if (productId && files.length) {
        for (let i = 0; i < files.length; i++) {
          const doc = await documentApi.upload(files[i]);
          const documentId = doc?.id || doc?.documentId;
          if (documentId) await marketApi.addImage(productId, { documentId, ordre: i, principale: i === 0 });
        }
      }
      nav(ROUTES.marche.myProducts);
    } catch (err) { setError(err?.normalized?.message || t('market.create.errors.create')); }
    finally { setLoading(false); }
  };

  return (
    <div className="page">
      <div className="page-header"><div><span className="eyebrow">{t('market.eyebrow')}</span><h1>{t('market.create.title')}</h1><p className="muted">{t('market.create.subtitle')}</p></div></div>
      <form className="card card-pad form-grid" style={{maxWidth:760}} onSubmit={onSubmit}>
        {error && <div className="alert error">{error}</div>}
        <div className="field"><label>{t('market.form.nameRequired')}</label><input className="input" value={form.nom} onChange={(e)=>setForm({...form,nom:e.target.value})} required /></div>
        <div className="field"><label>{t('market.fields.description')}</label><textarea className="input" rows={4} value={form.description} onChange={(e)=>setForm({...form,description:e.target.value})} /></div>
        <div className="form-row"><div className="field"><label>{t('market.fields.price')}</label><input className="input" type="number" min="0" value={form.prix} onChange={(e)=>setForm({...form,prix:e.target.value})} /></div><div className="field"><label>{t('market.form.currency')}</label><input className="input" value={form.devise} onChange={(e)=>setForm({...form,devise:e.target.value})} /></div></div>
        <div className="field"><label>{t('market.form.categoryIdOptional')}</label><input className="input" type="number" min="1" value={form.categorieId} onChange={(e)=>setForm({...form,categorieId:e.target.value})} /></div>
        <div className="field"><label>{t('market.form.imagesOptional')}</label><input className="input" type="file" accept="image/*" multiple onChange={(e)=>setFiles(Array.from(e.target.files||[]))} /><span className="muted" style={{fontSize:'.8rem'}}>{files.length ? t('market.form.filesSelected',{count:files.length}) : t('market.form.imagesHelp')}</span></div>
        <div className="form-actions"><button className="btn" type="submit" disabled={loading}>{loading ? t('common.creating') : t('market.myProducts.actions.createProduct')}</button></div>
      </form>
    </div>
  );
}
