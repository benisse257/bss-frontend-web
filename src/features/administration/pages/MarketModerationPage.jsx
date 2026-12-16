import { useState } from 'react';
import { StatusBadge } from '@/components/common/StatusBadge/StatusBadge';

const SEED = [
  { id: 1, nom: 'Service impression', vendeur: 'Entreprise Demo', statut: 'PUBLISHED', signalements: 0 },
  { id: 2, nom: 'Annonce suspecte', vendeur: 'Compte X', statut: 'PENDING', signalements: 2 },
];

export default function MarketModerationPage() {
  const [items, setItems] = useState(SEED);
  const [msg, setMsg] = useState('');
  const setStatus = (id, statut) => { setItems((p) => p.map((x) => (x.id === id ? { ...x, statut } : x))); setMsg(`Produit mis a jour: ${statut} (simulation / API backend).`); };
  return (
    <div className="page">
      <div className="page-header">
        <div>
          <span className="eyebrow">Super administration</span>
          <h1>Moderation du marche</h1>
          <p className="muted">Moderez les produits signales ou en attente. Actions tracees cote backend.</p>
        </div>
      </div>
      {msg && <div className="alert success" style={{ marginBottom: '1rem' }}>{msg}</div>}
      <div className="card" style={{ overflowX: 'auto' }}>
        <table className="table">
          <thead><tr><th>Produit</th><th>Vendeur</th><th>Signalements</th><th>Statut</th><th>Actions</th></tr></thead>
          <tbody>
            {items.map((p) => (
              <tr key={p.id}>
                <td><strong>{p.nom}</strong></td><td className="muted">{p.vendeur}</td><td>{p.signalements}</td><td><StatusBadge status={p.statut} /></td>
                <td><div style={{ display: 'flex', gap: '.4rem', flexWrap: 'wrap' }}>
                  <button className="btn small secondary" type="button" onClick={() => setStatus(p.id, 'PUBLISHED')}>Publier</button>
                  <button className="btn small secondary" type="button" onClick={() => setStatus(p.id, 'SUSPENDED')}>Suspendre</button>
                  <button className="btn small danger" type="button" onClick={() => setStatus(p.id, 'REJECTED')}>Retirer</button>
                </div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
