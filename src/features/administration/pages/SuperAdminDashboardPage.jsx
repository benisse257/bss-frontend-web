import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { ROUTES } from '@/app/router/routePaths';
import { StatusBadge } from '@/components/common/StatusBadge/StatusBadge';
import { adminApi } from '../services/adminApi';

export default function SuperAdminDashboardPage() {
  const demandes = useQuery({ queryKey: ['admin-public-demandes'], queryFn: () => adminApi.listDemandesAdminPublic('EN_ATTENTE') });
  const stats = useQuery({ queryKey: ['admin-stats'], queryFn: adminApi.getDashboardStats });
  const pendingAdmins = (demandes.data || []).slice(0, 5);
  const cards = [
    { label: 'Demandes admin public (attente)', value: demandes.data?.length ?? '-', to: ROUTES.admin.users },
    { label: 'Produits publies', value: stats.data?.totalProduitsPublies ?? '-', to: ROUTES.admin.market },
    { label: 'Opportunites publiees', value: stats.data?.totalOpportunitesPubliees ?? '-', to: ROUTES.admin.market },
    { label: "Appels d'offres publies", value: stats.data?.totalAppelsOffresPublies ?? '-', to: ROUTES.admin.market },
  ];
  return (
    <div className="page">
      <div className="page-header">
        <div>
          <span className="eyebrow">Super administration</span>
          <h1>Tableau de bord</h1>
          <p className="muted">Pilotage global de la plateforme. Les actions sensibles sont controlees et tracees par le backend.</p>
        </div>
        <Link className="btn" to={ROUTES.admin.users}>Gerer les comptes</Link>
      </div>
      <div className="grid grid-4" style={{ marginBottom: '1rem' }}>
        {cards.map((c) => (
          <Link key={c.label} to={c.to} className="card card-pad" style={{ textDecoration: 'none' }}>
            <p className="muted" style={{ fontSize: '.85rem', marginBottom: '.35rem' }}>{c.label}</p>
            <p style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--primary)' }}>{c.value}</p>
          </Link>
        ))}
      </div>
      <div className="grid grid-2">
        <section className="card card-pad">
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', marginBottom: '.75rem' }}>
            <h2 style={{ fontSize: '1.05rem' }}>Inscriptions admin public en attente</h2>
            <Link to={ROUTES.admin.users} style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '.9rem' }}>Voir tout</Link>
          </div>
          {demandes.isLoading ? <p className="muted">Chargement...</p> : (
            <table className="table">
              <thead><tr><th>Nom</th><th>Institution</th><th>Date</th><th>Statut</th></tr></thead>
              <tbody>
                {pendingAdmins.map((r) => (
                  <tr key={r.id}><td><strong>{r.nomComplet || r.utilisateurEmail || r.id}</strong></td><td className="muted">{r.institutionNom || '-'}</td><td className="muted">{String(r.dateCreation || '').slice(0,10) || '-'}</td><td><StatusBadge status={r.statut || 'EN_ATTENTE'} /></td></tr>
                ))}
                {pendingAdmins.length === 0 && <tr><td colSpan={4} className="muted">Aucune demande en attente.</td></tr>}
              </tbody>
            </table>
          )}
        </section>
        <section className="card card-pad">
          <h2 style={{ fontSize: '1.05rem', marginBottom: '.75rem' }}>Actions rapides</h2>
          <div className="grid" style={{ gap: '.6rem' }}>
            <Link className="btn secondary" to={ROUTES.admin.users}>Valider / rejeter des admins publics</Link>
            <Link className="btn secondary" to={ROUTES.admin.institutions}>Gerer les institutions</Link>
            <Link className="btn secondary" to={ROUTES.admin.businessVerifications}>Verifier les entreprises</Link>
            <Link className="btn secondary" to={ROUTES.admin.market}>Moderer le marche</Link>
            <Link className="btn secondary" to={ROUTES.admin.plans}>Configurer les formules</Link>
          </div>
        </section>
      </div>
    </div>
  );
}
