import { useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { StatusBadge } from '@/components/common/StatusBadge/StatusBadge';
import { adminApi } from '../services/adminApi';

export default function UsersManagementPage() {
  const qc = useQueryClient();
  const [filter, setFilter] = useState('PENDING_PUBLIC_ADMIN');
  const [msg, setMsg] = useState('');

  const demandes = useQuery({ queryKey: ['admin-public-demandes'], queryFn: () => adminApi.listDemandesAdminPublic() });
  const users = useQuery({ queryKey: ['admin-users'], queryFn: () => adminApi.listUsers() });

  const decide = useMutation({
    mutationFn: ({ id, decision, motif }) => adminApi.deciderDemandeAdminPublic(id, { decision, motif }),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['admin-public-demandes'] }); setMsg('Decision enregistree.'); },
    onError: (err) => setMsg(err?.response?.data?.message || 'Action impossible.'),
  });

  const changeStatus = useMutation({
    mutationFn: ({ id, statut }) => adminApi.changeUserStatus(id, statut),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['admin-users'] }); setMsg('Statut utilisateur mis a jour.'); },
    onError: (err) => setMsg(err?.response?.data?.message || 'Action impossible.'),
  });

  const rows = useMemo(() => {
    const pending = (demandes.data || []).map((d) => ({
      kind: 'demande', id: d.id,
      nom: d.nomComplet || d.utilisateurEmail || ('Demande #' + d.id),
      email: d.utilisateurEmail || '-',
      role: 'PUBLIC_ADMIN',
      institution: d.institutionNom || '-',
      statut: d.statut || 'EN_ATTENTE',
      raw: d,
    }));
    const us = (users.data || []).map((u) => ({
      kind: 'user', id: u.id,
      nom: u.email || ('Utilisateur #' + u.id),
      email: u.email || '-',
      role: (u.roles || []).join(', ') || '-',
      institution: '-',
      statut: u.statutCompte || '-',
      raw: u,
    }));
    if (filter === 'PENDING_PUBLIC_ADMIN') return pending.filter((r) => r.statut === 'EN_ATTENTE');
    if (filter === 'PUBLIC_ADMIN') return pending;
    return [...pending, ...us];
  }, [demandes.data, users.data, filter]);

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <span className="eyebrow">Super administration</span>
          <h1>Gestion des utilisateurs</h1>
          <p className="muted">Validation des inscriptions administration publique (endpoint /api/admin-public/demandes) et gestion des statuts utilisateurs.</p>
        </div>
      </div>
      {msg && <div className="alert info" style={{ marginBottom: '1rem' }}>{msg}</div>}
      <div className="card card-pad" style={{ marginBottom: '1rem' }}>
        <div className="toolbar" style={{ marginBottom: 0 }}>
          <div style={{ display: 'flex', gap: '.5rem', flexWrap: 'wrap' }}>
            {[['PENDING_PUBLIC_ADMIN', 'Admins publics en attente'], ['PUBLIC_ADMIN', 'Demandes admin public'], ['ALL', 'Tous']].map(([v, label]) => (
              <button key={v} type="button" className={'btn small ' + (filter === v ? '' : 'secondary')} onClick={() => setFilter(v)}>{label}</button>
            ))}
          </div>
          <span className="muted" style={{ fontSize: '.85rem' }}>{rows.length} element(s)</span>
        </div>
      </div>
      {(demandes.isLoading || users.isLoading) ? <p className="muted">Chargement...</p> : (
        <div className="card" style={{ overflowX: 'auto' }}>
          <table className="table">
            <thead><tr><th>Nom</th><th>Email</th><th>Role</th><th>Institution</th><th>Statut</th><th>Actions</th></tr></thead>
            <tbody>
              {rows.map((u) => (
                <tr key={u.kind + '-' + u.id}>
                  <td><strong>{u.nom}</strong></td>
                  <td className="muted">{u.email}</td>
                  <td><span className="badge neutral">{u.role}</span></td>
                  <td className="muted">{u.institution}</td>
                  <td><StatusBadge status={u.statut} /></td>
                  <td>
                    <div style={{ display: 'flex', gap: '.4rem', flexWrap: 'wrap' }}>
                      {u.kind === 'demande' && u.statut === 'EN_ATTENTE' && (
                        <>
                          <button className="btn small" type="button" onClick={() => decide.mutate({ id: u.id, decision: 'APPROUVEE' })}>Approuver</button>
                          <button className="btn small danger" type="button" onClick={() => decide.mutate({ id: u.id, decision: 'REJETEE', motif: 'Rejete par administrateur' })}>Rejeter</button>
                        </>
                      )}
                      {u.kind === 'user' && u.statut === 'ACTIF' && <button className="btn small secondary" type="button" onClick={() => changeStatus.mutate({ id: u.id, statut: 'SUSPENDU' })}>Suspendre</button>}
                      {u.kind === 'user' && u.statut === 'SUSPENDU' && <button className="btn small secondary" type="button" onClick={() => changeStatus.mutate({ id: u.id, statut: 'ACTIF' })}>Reactiver</button>}
                      {u.kind === 'demande' && u.statut !== 'EN_ATTENTE' && <span className="muted" style={{ fontSize: '.82rem' }}>Traite</span>}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {rows.length === 0 && <div className="empty-state"><h3>Aucun compte</h3><p>Aucun element ne correspond au filtre.</p></div>}
        </div>
      )}
    </div>
  );
}
