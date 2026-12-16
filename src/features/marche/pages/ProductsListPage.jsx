import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { marketApi } from '../services/marketApi';
import { ProductImage } from '../components/ProductImage';
import { useTranslation } from 'react-i18next';

export default function ProductsListPage() {
  const { t } = useTranslation();
  const { data = [], isLoading, error } = useQuery({ queryKey: ['market-products'], queryFn: () => marketApi.list() });
  const [q, setQ] = useState('');
  const [category, setCategory] = useState('');
  const items = useMemo(() => (Array.isArray(data) ? data : (data?.content || [])), [data]);
  const categories = useMemo(() => [...new Set(items.map((p) => p.categorieNom || p.category || '').filter(Boolean))], [items]);
  const filtered = items.filter((p) => {
    const name = (p.nom || p.name || '').toLowerCase();
    const okQ = name.includes(q.toLowerCase());
    const okC = !category || (p.categorieNom || p.category) === category;
    return okQ && okC;
  });
  return (
    <div className="page">
      <div className="page-header"><div><span className="eyebrow">{t('market.eyebrow')}</span><h1>{t('market.catalog.title')}</h1><p className="muted">{t('market.catalog.subtitle')}</p></div></div>
      <div className="card card-pad" style={{marginBottom:'1rem', display:'grid', gap:'.75rem', gridTemplateColumns:'1fr 240px'}}>
        <div className="field"><label>{t('market.catalog.search')}</label><input className="input" value={q} onChange={(e)=>setQ(e.target.value)} placeholder={t('market.catalog.searchPlaceholder')} /></div>
        <div className="field"><label>{t('market.catalog.category')}</label><select className="input" value={category} onChange={(e)=>setCategory(e.target.value)}><option value="">{t('market.catalog.all')}</option>{categories.map((c)=><option key={c} value={c}>{c}</option>)}</select></div>
      </div>
      {isLoading && <p className="muted">{t('common.loading')}</p>}
      {error && <div className="alert error">{error?.normalized?.message || t('market.catalog.loadError')}</div>}
      {!isLoading && !error && (
        <div className="grid grid-3">
          {filtered.map((p) => (
            <article key={p.id} className="card card-pad">
              <ProductCardImage productId={p.id} alt={p.nom || p.name} />
              <h3 style={{marginBottom:'.25rem'}}>{p.nom || p.name}</h3>
              <p className="muted" style={{fontSize:'.9rem'}}>{p.description || '-'}</p>
              <p style={{marginTop:'.5rem', fontWeight:700}}>{p.prix != null ? `${p.prix} ${p.devise || 'BIF'}` : t('market.catalog.priceMissing')}</p>
              <p className="muted" style={{fontSize:'.82rem'}}>{p.categorieNom || p.category || ''}</p>
              <div style={{marginTop:'.75rem'}}><Link className="btn small secondary" to={`/marche/produits/${p.id}`}>{t('market.catalog.view')}</Link></div>
            </article>
          ))}
          {filtered.length === 0 && <div className="empty-state"><h3>{t('market.catalog.none')}</h3><p>{t('market.catalog.noMatch')}</p></div>}
        </div>
      )}
    </div>
  );
}

function ProductCardImage({ productId, alt }) {
  const { data: images = [] } = useQuery({
    queryKey: ['market-product-images', productId],
    queryFn: () => marketApi.listImages(productId),
    enabled: !!productId,
    staleTime: 60_000,
  });
  const list = Array.isArray(images) ? images : (images?.content || []);
  const main = list.find((img) => img.principale) || list[0];
  const docId = main?.documentId;
  return (
    <div style={{width:'100%', height:160, borderRadius:8, overflow:'hidden', marginBottom:'.75rem', background:'var(--surface-2,#f3f4f6)'}}>
      <ProductImage documentId={docId} alt={alt} />
    </div>
  );
}
