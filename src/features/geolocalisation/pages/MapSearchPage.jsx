import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { servicePublicApi } from '@/features/services-publics/services/servicePublicApi';
import { institutionApi } from '@/features/institution/services/institutionApi';
import { geolocationApi } from '../services/geolocationApi';

export default function MapSearchPage() {
  const [q, setQ] = useState('');
  const [categorieId, setCategorieId] = useState('');
  const [provinceId, setProvinceId] = useState('');
  const [communeId, setCommuneId] = useState('');
  const [tab, setTab] = useState('services');

  const { data: categories = [] } = useQuery({ queryKey: ['service-categories'], queryFn: servicePublicApi.listCategories });
  const { data: provinces = [] } = useQuery({ queryKey: ['geo-provinces-public'], queryFn: geolocationApi.listPublicProvinces });
  const { data: communes = [] } = useQuery({ queryKey: ['geo-communes-public', provinceId], queryFn: () => geolocationApi.listPublicCommunes(provinceId), enabled: !!provinceId });
  const { data: localisations = [] } = useQuery({ queryKey: ['geo-localisations'], queryFn: geolocationApi.listLocalisations });
  const { data: services = [], isLoading: loadingServices, error: servicesError } = useQuery({ queryKey: ['public-services-map'], queryFn: () => servicePublicApi.listPublic() });
  const { data: institutions = [], isLoading: loadingInstitutions, error: institutionsError } = useQuery({ queryKey: ['public-institutions-map'], queryFn: () => institutionApi.listPublic() });

  const locById = useMemo(() => {
    const m = new Map();
    (Array.isArray(localisations) ? localisations : []).forEach((l) => m.set(String(l.id), l));
    return m;
  }, [localisations]);
  const provinceName = (id) => (Array.isArray(provinces) ? provinces : []).find((p)=>String(p.id)===String(id))?.nom || (Array.isArray(provinces)?provinces:[]).find((p)=>String(p.id)===String(id))?.name;
  const communeName = (id) => (Array.isArray(communes) ? communes : []).find((c)=>String(c.id)===String(id))?.nom || (Array.isArray(communes)?communes:[]).find((c)=>String(c.id)===String(id))?.name;

  const serviceItems = useMemo(() => (Array.isArray(services) ? services : (services?.content || [])).filter((s) => {
    const text = `${s.nom || ''} ${s.description || ''} ${s.institutionNom || ''}`.toLowerCase();
    if (q && !text.includes(q.toLowerCase())) return false;
    if (categorieId && String(s.categorieId) !== String(categorieId)) return false;
    // province/commune filter only possible when matching institution/localisation is not directly on service; keep non-blocking: if selected, match by name in text fallback not possible. We only filter services when no geo filter or when service has localisation that matches.
    const loc = s.localisationId ? locById.get(String(s.localisationId)) : null;
    if (provinceId && loc && String(loc.provinceId) !== String(provinceId)) return false;
    if (communeId && loc && String(loc.communeId) !== String(communeId)) return false;
    if ((provinceId || communeId) && !loc) return true; // cannot disprove without coords/localisation mapping; avoid hiding real data
    return true;
  }), [services, q, categorieId, provinceId, communeId, locById]);

  const instItems = useMemo(() => (Array.isArray(institutions) ? institutions : (institutions?.content || [])).filter((i) => {
    const text = `${i.nomOfficiel || i.nom || ''} ${i.typeInstitution || ''} ${i.adresse || ''}`.toLowerCase();
    if (q && !text.includes(q.toLowerCase())) return false;
    if (provinceId && i.provinceId && String(i.provinceId) !== String(provinceId)) return false;
    if (communeId && i.communeId && String(i.communeId) !== String(communeId)) return false;
    return true;
  }), [institutions, q, provinceId, communeId]);

  const active = tab === 'services' ? serviceItems : instItems;
  const loading = tab === 'services' ? loadingServices : loadingInstitutions;
  const err = tab === 'services' ? servicesError : institutionsError;

  return (
    <div className="page">
      <div className="page-header"><div><span className="eyebrow">Carte</span><h1>Carte des services publics</h1><p className="muted">Recherche par localité/catégorie sur données réelles. Les coordonnées affichées proviennent uniquement du backend.</p></div></div>
      <div className="card card-pad" style={{marginBottom:'1rem'}}>
        <div className="grid grid-4" style={{gap:'.75rem'}}>
          <div className="field"><label>Recherche</label><input className="input" value={q} onChange={(e)=>setQ(e.target.value)} placeholder="Nom, institution..." /></div>
          <div className="field"><label>Catégorie (services)</label><select className="input" value={categorieId} onChange={(e)=>setCategorieId(e.target.value)}><option value="">Toutes</option>{(Array.isArray(categories)?categories:[]).map((c)=><option key={c.id} value={c.id}>{c.libelle || c.nom}</option>)}</select></div>
          <div className="field"><label>Province</label><select className="input" value={provinceId} onChange={(e)=>{setProvinceId(e.target.value); setCommuneId('');}}><option value="">Toutes</option>{(Array.isArray(provinces)?provinces:[]).map((p)=><option key={p.id} value={p.id}>{p.nom || p.name}</option>)}</select></div>
          <div className="field"><label>Commune</label><select className="input" value={communeId} onChange={(e)=>setCommuneId(e.target.value)} disabled={!provinceId}><option value="">Toutes</option>{(Array.isArray(communes)?communes:[]).map((c)=><option key={c.id} value={c.id}>{c.nom || c.name}</option>)}</select></div>
        </div>
        <div style={{display:'flex',gap:'.5rem',marginTop:'.75rem'}}>
          <button type="button" className={`btn small ${tab==='services'?'':'secondary'}`} onClick={()=>setTab('services')}>Services</button>
          <button type="button" className={`btn small ${tab==='institutions'?'':'secondary'}`} onClick={()=>setTab('institutions')}>Institutions</button>
        </div>
      </div>
      {loading && <p className="muted">Chargement...</p>}
      {err && <div className="alert error">{err?.normalized?.message || 'Impossible de charger les données.'}</div>}
      {!loading && !err && (
        <div className="grid" style={{gap:'.75rem'}}>
          {active.map((item) => {
            const isService = tab === 'services';
            const loc = isService ? (item.localisationId ? locById.get(String(item.localisationId)) : null) : (item.localisationId ? locById.get(String(item.localisationId)) : null);
            const coords = loc && (loc.latitude != null && loc.longitude != null) ? `${loc.latitude}, ${loc.longitude}` : null;
            return (
              <article key={item.id} className="card card-pad" style={{display:'flex',justifyContent:'space-between',gap:'1rem',alignItems:'flex-start'}}>
                <div>
                  <strong>{isService ? item.nom : (item.nomOfficiel || item.nom || `Institution #${item.id}`)}</strong>
                  <p className="muted" style={{fontSize:'.88rem',marginTop:'.2rem'}}>{isService ? (item.institutionNom || item.categorieLibelle || '') : (item.typeInstitution || '')}</p>
                  <p className="muted" style={{fontSize:'.82rem',marginTop:'.25rem'}}>
                    {isService ? `Localisation ID: ${item.localisationId ?? '-'}` : `Province: ${item.provinceId ?? '-'} / Commune: ${item.communeId ?? '-'} / Adresse: ${item.adresse || '-'}`}
                    {coords ? ` — Coordonnées: ${coords}` : ''}
                    {!coords && (provinceId || communeId) ? ` — Filtre: ${provinceName(provinceId) || ''} ${communeName(communeId) || ''}` : ''}
                  </p>
                </div>
                <Link className="btn secondary small" to={isService ? `/services-publics/${item.id}` : `/institutions/${item.id}`}>Détails</Link>
              </article>
            );
          })}
          {active.length === 0 && <div className="empty-state"><h3>Aucun résultat</h3><p>Aucun élément ne correspond aux filtres.</p></div>}
        </div>
      )}
    </div>
  );
}
