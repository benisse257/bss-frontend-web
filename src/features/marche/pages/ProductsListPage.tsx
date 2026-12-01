import { useQuery } from '@tanstack/react-query'
import { Card } from '@/components/ui/Card/Card'
import { marketApi } from '../services/marketApi'
import { formatCurrency } from '@/utils/formatCurrency'
import type { Produit } from '@/types/produit'

export default function ProductsListPage() {
  const { data = [], isLoading } = useQuery<Produit[]>({ queryKey: ['products'], queryFn: marketApi.list })
  return (
    <div className="page">
      <div className="page-header"><div><h1 style={{fontSize:'1.8rem'}}>BSS Market</h1><p className="muted">Produits publiés (mock aligné: typeVendeur, statut, devise BIF).</p></div></div>
      {isLoading ? <p>Chargement...</p> : <div className="grid grid-3">{data.map((p)=> (
        <Card key={p.id}><strong>{p.nom}</strong><p className="muted">{formatCurrency(p.prix, p.devise)}</p><p className="muted">{p.typeVendeur} · {p.statut}</p></Card>
      ))}</div>}
    </div>
  )
}
