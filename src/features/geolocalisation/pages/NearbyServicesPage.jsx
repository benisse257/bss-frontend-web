import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { servicePublicApi } from '@/features/services-publics/services/servicePublicApi';
import { institutionApi } from '@/features/institution/services/institutionApi';
import { geolocationApi } from '../services/geolocationApi';

function distanceKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const toRad = (v) => (v * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export default function NearbyServicesPage() {
  const [provinceId, setProvinceId] = useState('');
  const [communeId, setCommuneId] = useState('');
  const [type, setType] = useState('services');
  const [userPos, setUserPos] = useState(null);
  const [geoMsg, setGeoMsg] = useState('');

  const { data: provinces = [] } = useQuery({ queryKey: ['geo-provinces-public'], queryFn: geolocationApi.listPublicProvinces });
  const { data: communes = [] } = useQuery({ queryKey: ['geo-communes-public', provinceId], queryFn: () => geolocationApi.listPublicCommunes(provinceId), enabled: !!provinceId });
  const { data: localisations = [] } = useQuery({ queryKey: ['geo-localisations'], queryFn: geolocationApi.listLocalisations });
  const { data: services = [], isLoading: ls, error: es } = useQuery({ queryKey: ['public-services-map'], queryFn: () => servicePublicApi.listPublic() });
  const { data: institutions = [], isLoading: li, error: ei } = useQuery({ queryKey: ['public-institutions-map'], queryFn: () => institutionApi.listPublic() });

  const locById = useMemo(() => {
    const m = new Map(); (Array.isArray(localisations)?localisations:[]).forEach((l)=>m.set(String(l.id), l)); return m;
  }, [localisations]);

  const askGeo = () => {
    setGeoMsg('');
    if (!navigator.geolocation) { setGeoMsg("La géolocalisation n'est pas disponible sur cet appareil."); return; }
    navigator.geolocation.getCurrentPosition(
      (pos) => { setUserPos({ lat: pos.coords.latitude, lon: pos.coords.longitude }); },
      () => { setGeoMsg('Géolocalisation refusée ou indisponible. Vous pouvez utiliser les filtres par localité.'); },
      { enableHighAccuracy: false, timeout: 8000 }
    );
  };

  const items = useMemo(() => {
    const raw = type === 'services' ? (Array.isArray(services)?services:(services?.content||[])) : (Array.isArray(institutions)?institutions:(institutions?.content||[]));
    return raw.map((item) => {
      const loc = item.localisationId ? locById.get(String(item.localisationId)) : null;
      const lat = loc?.latitude; const lon = loc?.longitude;
      const d = (userPos && lat != null && lon != null) ? distanceKm(userPos.lat, userPos.lon, Number(lat), Number(lon)) : null;
      return { item, loc, d };
    }).filter(({ item, loc }) => {
      if (provinceId) {
        const p = item.provinceId ?? loc?.provinceId;
        if (p != null && String(p) !== String(provinceId)) return false;
      }
      if (communeId) {
        const c = item.communeId ?? loc?.communeId;
        if (c != null && String(c) !== String(communeId)) return false;
      }
      return true;
    }).sort((a,b) => (a.d == null && b.d == null) ? 0 : a.d == null ? 1 : b.d == null ? -1 : a.d - b.d);
  }, [type, services, institutions, locById, provinceId, communeId, userPos]);

  const loading = type === 'services' ? ls : li;
  const err = type === 'services' ? es : ei;

  return (
    <div className="page">
      <div className="page-header"><div><span className="eyebrow">Carte</span><h1>Services à proximité</h1><p className="muted">Filtrez par localité. La distance n'est calculée que si des coordonnées réelles sont disponibles.</p></div><button className="btn secondary" type="button" onClick={askGeo}>Utiliser ma position</button></div>
      {geoMsg && <div className="alert" style={{marginBottom:'1rem'}}>{geoMsg}</div>}
      {userPos && <div className="alert success" style={{marginBottom:'1rem'}}>Position détectée ({userPos.lat.toFixed(4)}, {userPos.lon.toFixed(4)}). Tri par distance appliqué quand des coordonnées existent.</div>}
      <div className="card card-pad" style={{marginBottom:'1rem'}}>
        <div className="grid grid-3" style={{gap:'.75rem'}}>
          <div className="field"><label>Type</label><select className="input" value={type} onChange={(e)=>setType(e.target.value)}><option value="services">Services publics</option><option value="institutions">Institutions</option></select></div>
          <div className="field"><label>Province</label><select className="input" value={provinceId} onChange={(e)=>{setProvinceId(e.target.value); setCommuneId('');}}><option value="">Toutes</option>{(Array.isArray(provinces)?provinces:[]).map((p)=><option key={p.id} value={p.id}>{p.nom || p.name}</option>)}</select></div>
          <div className="field"><label>Commune</label><select className="input" value={communeId} onChange={(e)=>setCommuneId(e.target.value)} disabled={!provinceId}><option value="">Toutes</option>{(Array.isArray(communes)?communes:[]).map((c)=><option key={c.id} value={c.id}>{c.nom || c.name}</option>)}</select></div>
        </div>
      </div>
      {loading && <p className="muted">Chargement...</p>}
      {err && <div className="alert error">{err?.normalized?.message || 'Impossible de charger les données.'}</div>}
      {!loading && !err && (
        <div className="grid" style={{gap:'.75rem'}}>
          {items.map(({ item, loc, d }) => {
            const isService = type === 'services';
            return (
              <article key={item.id} className="card card-pad" style={{display:'flex',justifyContent:'space-between',gap:'1rem',alignItems:'flex-start'}}>
                <div>
                  <strong>{isService ? item.nom : (item.nomOfficiel || item.nom || `Institution #${item.id}`)}</strong>
                  <p className="muted" style={{fontSize:'.88rem',marginTop:'.2rem'}}>{isService ? (item.institutionNom || item.categorieLibelle || '') : (item.typeInstitution || item.adresse || '')}</p>
                  <p className="muted" style={{fontSize:'.82rem',marginTop:'.25rem'}}>
                    {d != null ? `Distance approx.: ${d.toFixed(1)} km` : 'Distance: coordonnées indisponibles'}
                    {loc?.adresse ? ` — ${loc.adresse}` : ''}
                  </p>
                </div>
                <Link className="btn secondary small" to={isService ? `/services-publics/${item.id}` : `/institutions/${item.id}`}>Détails</Link>
              </article>
            );
          })}
          {items.length === 0 && <div className="empty-state"><h3>Aucun résultat</h3><p>Aucun élément trouvé pour ces filtres.</p></div>}
        </div>
      )}
    </div>
  );
}
