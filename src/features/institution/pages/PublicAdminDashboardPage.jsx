import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { ROUTES } from '@/app/router/routePaths';
import { StatusBadge } from '@/components/common/StatusBadge/StatusBadge';
import { servicePublicApi } from '@/features/services-publics/services/servicePublicApi';
import { tenderApi } from '@/features/appels-offres/services/tenderApi';

export default function PublicAdminDashboardPage() {
  const services = useQuery({ queryKey: ['services-publics'], queryFn: servicePublicApi.list });
  const tenders = useQuery({ queryKey: ['tenders'], queryFn: tenderApi.list });
  const pendingRequests = [
    { id: 1, ref: 'DEM-2026-014', objet: 'Demande attestation', date: '2026-04-01', statut: 'PENDING' },
    { id: 2, ref: 'DEM-2026-015', objet: 'Copie acte administratif', date: '2026-04-02', statut: 'PENDING' },
  ];

  const cards = [
    { label: 'Services publies', value: services.data?.length ?? '-', to: ROUTES.publicAdmin.services },
    { label: "Appels d'offres", value: tenders.data?.length ?? '-', to: ROUTES.publicAdmin.tenders },
    { label: 'Demandes en attente', value: pendingRequests.length, to: ROUTES.publicAdmin.requests },
    { label: 'Statut institution', value: 'A verifier', to: ROUTES.institution.profile },
  ];

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <span className="eyebrow">Administration publique</span>
          <h1>Tableau de bord</h1>
          <p className="muted">Vue synthetique de votre institution. Les donnees sont connectees a l API lorsqu elle est disponible.</p>
        </div>
        <Link className="btn" to={ROUTES.publicAdmin.services}>Gerer les services</Link>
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
            <h2 style={{ fontSize: '1.05rem' }}>Demandes recentes</h2>
            <Link to={ROUTES.publicAdmin.requests} style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '.9rem' }}>Voir tout</Link>
          </div>
          <table className="table">
            <thead><tr><th>Reference</th><th>Objet</th><th>Date</th><th>Statut</th></tr></thead>
            <tbody>
              {pendingRequests.map((r) => (
                <tr key={r.id}><td><strong>{r.ref}</strong></td><td>{r.objet}</td><td className="muted">{r.date}</td><td><StatusBadge status={r.statut} /></td></tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="card card-pad">
          <h2 style={{ fontSize: '1.05rem', marginBottom: '.75rem' }}>Actions rapides</h2>
          <div className="grid" style={{ gap: '.6rem' }}>
            <Link className="btn secondary" to={ROUTES.publicAdmin.services}>Publier / gerer un service public</Link>
            <Link className="btn secondary" to={ROUTES.publicAdmin.procedures}>Gerer les procedures</Link>
            <Link className="btn secondary" to={ROUTES.appelsOffres.create}>Publier un appel d offres</Link>
            <Link className="btn secondary" to={ROUTES.institution.profile}>Mettre a jour le profil institution</Link>
          </div>
          <p className="muted" style={{ fontSize: '.82rem', marginTop: '.9rem' }}>Acces limite a votre institution (controle par le backend).</p>
        </section>
      </div>
    </div>
  );
}
