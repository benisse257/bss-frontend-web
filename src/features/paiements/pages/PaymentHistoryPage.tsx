import { useQuery } from '@tanstack/react-query'
import { Card } from '@/components/ui/Card/Card'
import { paymentApi } from '../services/paymentApi'
import { formatCurrency } from '@/utils/formatCurrency'
import type { Paiement } from '@/types/paiement'

export default function PaymentHistoryPage() {
  const { data = [], isLoading } = useQuery<Paiement[]>({ queryKey: ['payments'], queryFn: paymentApi.history })
  return (
    <div className="page">
      <div className="page-header"><div><h1 style={{fontSize:'1.8rem'}}>Historique paiements</h1><p className="muted">Référence, montant, devise, statut (jamais de suppression).</p></div></div>
      {isLoading ? <p>Chargement...</p> : <div className="grid">{data.map((p)=> (
        <Card key={p.id}><strong>{p.referencePaiement}</strong><p className="muted">{formatCurrency(p.montant, p.devise)} · {p.statut}</p><p className="muted">Moyen: {p.moyenPaiement ?? '—'}</p></Card>
      ))}</div>}
    </div>
  )
}
