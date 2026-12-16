import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { StatusBadge } from '@/components/common/StatusBadge/StatusBadge';
import { adminApi } from '../services/adminApi';

export default function BusinessVerificationAdminPage() {
  const qc = useQueryClient();
  const [msg, setMsg] = useState('');
  const { data = [], isLoading } = useQuery({ queryKey: ['biz-verifications'], queryFn: adminApi.listBusinessVerifications });
  const decide = useMutation({
    mutationFn: ({ id, decision, motif }) => adminApi.decideBusinessVerification(id, { decision, motif }),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['biz-verifications'] }); setMsg('Decision enregistree.'); },
    onError: (err) => setMsg(err?.response?.data?.message || 'Action impossible.'),
  });

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <span className="eyebrow">Super administration</span>
          <h1>Verification des entreprises</h1>
          <p className="muted">Validez ou rejetez les demandes de verification (endpoint /api/verifications-entreprises/demandes).</p>
        </div>
      </div>
      {msg && <div className="alert info" style={{ marginBottom: '1rem' }}>{msg}</div>}
      {isLoading ? <p className="muted">Chargement...</p> : (
        <div className="card" style={{ overflowX: 'auto' }}>
          <table className="table">
            <thead><tr><th>Entreprise</th><th>ID profil</th><th>Date</th><th>Statut</th><th>Actions</th></tr></thead>
            <tbody>
              {data.map((b) => (
                <tr key={b.id}>
                  <td><strong>{b.nomEntreprise || b.nom || ('Entreprise #' + (b.profilEntrepriseId || b.id))}</strong></td>
                  <td className="muted">{b.profilEntrepriseId || '-'}</td>
                  <td className="muted">{String(b.dateCreation || '-').slice(0, 10)}</td>
                  <td><StatusBadge status={b.statut} /></td>
                  <td><div style={{ display: 'flex', gap: '.4rem', flexWrap: 'wrap' }}>
                    {b.statut === 'PENDING' && <>
                      <button className="btn small" type="button" onClick={() => decide.mutate({ id: b.id, decision: 'APPROUVEE' })}>Approuver</button>
                      <button className="btn small danger" type="button" onClick={() => decide.mutate({ id: b.id, decision: 'REJETEE', motif: 'Dossier incomplet' })}>Rejeter</button>
                    </>}
                    {b.statut !== 'PENDING' && <span className="muted" style={{ fontSize: '.82rem' }}>Traite</span>}
                  </div></td>
                </tr>
              ))}
            </tbody>
          </table>
          {data.length === 0 && <div className="empty-state"><h3>Aucune demande</h3><p>Aucune demande de verification.</p></div>}
        </div>
      )}
    </div>
  );
}
