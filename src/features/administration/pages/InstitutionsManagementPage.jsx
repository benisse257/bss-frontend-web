import { StatusBadge } from '@/components/common/StatusBadge/StatusBadge';

const INSTITUTIONS = [
  { id: 1, nom: 'Ministere de la sante', type: 'MINISTERE', province: 'Bujumbura Mairie', statut: 'ACTIVE' },
  { id: 2, nom: 'Commune de Gitega', type: 'COMMUNE', province: 'Gitega', statut: 'ACTIVE' },
];

export default function InstitutionsManagementPage() {
  return (
    <div className="page">
      <div className="page-header">
        <div>
          <span className="eyebrow">Super administration</span>
          <h1>Institutions</h1>
          <p className="muted">Gestion des institutions publiques. Les rattachements d admins sont valides ici.</p>
        </div>
        <button className="btn" type="button">Nouvelle institution</button>
      </div>
      <div className="card" style={{ overflowX: 'auto' }}>
        <table className="table">
          <thead><tr><th>Nom</th><th>Type</th><th>Province</th><th>Statut</th><th>Action</th></tr></thead>
          <tbody>
            {INSTITUTIONS.map((i) => (
              <tr key={i.id}><td><strong>{i.nom}</strong></td><td><span className="badge neutral">{i.type}</span></td><td className="muted">{i.province}</td><td><StatusBadge status={i.statut} /></td><td><button className="btn small secondary" type="button">Modifier</button></td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
