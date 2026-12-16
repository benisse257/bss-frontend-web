import { useParams, Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { marketApi } from '../services/marketApi';
import { ProductImage } from '../components/ProductImage';
import { useTranslation } from 'react-i18next';

export default function ProductDetailsPage() {
  const { t } = useTranslation();
  const { id } = useParams();
  const qc = useQueryClient();
  const { data, isLoading, error } = useQuery({ queryKey: ['market-product', id], queryFn: () => marketApi.getById(id), enabled: !!id });
  const { data: images = [] } = useQuery({ queryKey: ['market-product-images', id], queryFn: () => marketApi.listImages(id), enabled: !!id });
  const fav = useMutation({ mutationFn: () => marketApi.addFavorite({ produitId: Number(id) }), onSuccess: () => qc.invalidateQueries({ queryKey: ['market-favorites'] }) });
  const imgs = Array.isArray(images) ? images : (images?.content || []);
  if (isLoading) return <div className="page"><p className="muted">{t('common.loading')}</p></div>;
  if (error) return <div className="page"><div className="alert error">{error?.normalized?.message || t('market.catalog.loadError')}</div></div>;
  if (!data) return <div className="page"><div className="empty-state"><h3>{t('market.product.notFound')}</h3><Link className="btn secondary" to="/marche/produits">{t('common.back')}</Link></div></div>;
  return (
    <div className="page">
      <div className="page-header"><div><span className="eyebrow">{t('market.eyebrow')}</span><h1>{data.nom || data.name || `#${id}`}</h1><p className="muted">{data.categorieNom || data.category || ''}</p></div><Link className="btn secondary" to="/marche/produits">{t('common.back')}</Link></div>
      <div className="card card-pad">
        {imgs.length > 0 && (
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(180px,1fr))',gap:'.75rem',marginBottom:'1rem'}}>
            {imgs.map((img) => (
              <div key={img.id || img.documentId} style={{borderRadius:8,overflow:'hidden',background:'var(--surface-2,#f3f4f6)',minHeight:140,position:'relative'}}>
                <div style={{height:160}}><ProductImage documentId={img.documentId} alt={data.nom || 'Produit'} /></div>
                {img.principale && <span className="badge info" style={{position:'absolute',top:6,left:6}}>{t('market.product.mainImage')}</span>}
              </div>
            ))}
          </div>
        )}
        {imgs.length === 0 && <div style={{height:180,borderRadius:8,overflow:'hidden',marginBottom:'1rem'}}><ProductImage documentId={null} alt={data.nom || t('market.catalog.title')} /></div>}
        <p><strong>{t('market.product.description')}</strong></p><p className="muted" style={{marginTop:'.4rem'}}>{data.description || t('market.product.noDescription')}</p>
        <p style={{marginTop:'1rem'}}><strong>{t('market.product.price')}:</strong> {data.prix != null ? `${data.prix} ${data.devise || 'BIF'}` : '-'}</p>
        {data.statut && <p style={{marginTop:'.5rem'}}><strong>{t('market.product.status')}:</strong> {data.statut}</p>}
        <div className="form-actions" style={{marginTop:'1rem'}}>
          <button className="btn secondary" type="button" disabled={fav.isPending} onClick={() => fav.mutate()}>{fav.isPending ? t('market.product.adding') : t('market.product.addFavorite')}</button>
          <Link className="btn secondary" to={`/marche/produits/${id}/signaler`}>{t('market.product.report')}</Link>
          <Link className="btn secondary" to={`/marche/produits/${id}/modifier`}>{t('market.product.edit')}</Link>
        </div>
        {fav.isError && <div className="alert error" style={{marginTop:'.75rem'}}>{fav.error?.normalized?.message || t('market.product.actionError')}</div>}
        {fav.isSuccess && <div className="alert success" style={{marginTop:'.75rem'}}>{t('market.product.addedFavorite')}</div>}
      </div>
    </div>
  );
}
