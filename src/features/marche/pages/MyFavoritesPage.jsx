import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { marketApi } from '../services/marketApi';
import { useTranslation } from 'react-i18next';

export default function MyFavoritesPage() {
  const { t } = useTranslation();
  const qc = useQueryClient();
  const { data = [], isLoading, error } = useQuery({ queryKey: ['market-favorites'], queryFn: marketApi.listFavorites });
  const remove = useMutation({ mutationFn: (produitId) => marketApi.removeFavorite(produitId), onSuccess: () => qc.invalidateQueries({ queryKey: ['market-favorites'] }) });
  const items = Array.isArray(data) ? data : (data?.content || []);
  return (
    <div className="page">
      <div className="page-header"><div><span className="eyebrow">{t('market.eyebrow')}</span><h1>{t('market.favorites.title')}</h1><p className="muted">{t('market.favorites.subtitle')}</p></div></div>
      {isLoading && <p className="muted">{t('common.loading')}</p>}
      {error && <div className="alert error">{error?.normalized?.message || t('market.favorites.errors.load')}</div>}
      {!isLoading && !error && (
        <div className="grid grid-3">
          {items.map((f) => {
            const p = f.produit || f;
            const produitId = p.id || f.produitId;
            return (
              <article key={f.id || produitId} className="card card-pad">
                <h3 style={{marginBottom:'.25rem'}}>{p.nom || p.name || t('market.favorites.fallbackProduct',{id:produitId})}</h3>
                <p className="muted" style={{fontSize:'.9rem'}}>{p.description || ''}</p>
                <div style={{display:'flex',gap:'.5rem',marginTop:'.75rem',flexWrap:'wrap'}}>
                  {produitId && <Link className="btn small secondary" to={`/marche/produits/${produitId}`}>{t('common.view')}</Link>}
                  {produitId && <button className="btn small danger" type="button" disabled={remove.isPending} onClick={() => { if (window.confirm(t('market.favorites.confirm.remove'))) remove.mutate(produitId); }}>{t('market.favorites.actions.remove')}</button>}
                </div>
              </article>
            );
          })}
          {items.length === 0 && <div className="empty-state"><h3>{t('market.favorites.empty.title')}</h3><p>{t('market.favorites.empty.description')}</p></div>}
        </div>
      )}
    </div>
  );
}
