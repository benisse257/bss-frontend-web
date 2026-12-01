import { useQuery } from '@tanstack/react-query'
import { Card } from '@/components/ui/Card/Card'
import { subscriptionApi } from '../services/subscriptionApi'
import { formatCurrency } from '@/utils/formatCurrency'
import type { PlanAbonnement } from '@/types/paiement'

export default function PlansPage() {
  const { data = [], isLoading } = useQuery<PlanAbonnement[]>({ queryKey: ['plans'], queryFn: subscriptionApi.listPlans })
  return (
    <div className="page">
      <div className="page-header"><div><h1 style={{fontSize:'1.8rem'}}>Formules d'abonnement</h1><p className="muted">Plans configurables (code, prix, devise, durée, quota).</p></div></div>
      {isLoading ? <p>Chargement...</p> : <div className="grid grid-3">{data.map((p)=> (
        <Card key={p.id}><strong>{p.nom}</strong><p className="muted">{p.code}</p><p>{formatCurrency(p.prix, p.devise)} / {p.dureeJours} jours</p><p className="muted">Quota produits: {p.quotaProduits ?? 'Illimité (règles)'}</p></Card>
      ))}</div>}
    </div>
  )
}
