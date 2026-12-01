import { useQuery } from '@tanstack/react-query'
import { Card } from '@/components/ui/Card/Card'
import { opportunityApi } from '../services/opportunityApi'
import type { Opportunite } from '@/types/opportunite'

export default function OpportunitiesListPage() {
  const { data = [], isLoading } = useQuery<Opportunite[]>({ queryKey: ['opportunities'], queryFn: opportunityApi.list })
  return (
    <div className="page">
      <div className="page-header"><div><h1 style={{fontSize:'1.8rem'}}>Opportunités</h1><p className="muted">Catégories/statuts alignés au prompt BSS.</p></div></div>
      {isLoading ? <p>Chargement...</p> : <div className="grid grid-3">{data.map((o)=> (
        <Card key={o.id}><strong>{o.titre}</strong><p className="muted">{o.categorie} · {o.statut}</p><p className="muted">Date limite: {o.dateLimite ?? '—'}</p></Card>
      ))}</div>}
    </div>
  )
}
