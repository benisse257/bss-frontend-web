import { useQuery } from '@tanstack/react-query'
import { Card } from '@/components/ui/Card/Card'
import { tenderApi } from '../services/tenderApi'
import type { AppelOffre } from '@/types/appel-offre'

export default function TendersListPage() {
  const { data = [], isLoading } = useQuery<AppelOffre[]>({ queryKey: ['tenders'], queryFn: tenderApi.list })
  return (
    <div className="page">
      <div className="page-header"><div><h1 style={{fontSize:'1.8rem'}}>Appels d'offres</h1><p className="muted">Type PUBLIC/PRIVE, statut, référence.</p></div></div>
      {isLoading ? <p>Chargement...</p> : <div className="grid grid-3">{data.map((t)=> (
        <Card key={t.id}><strong>{t.titre}</strong><p className="muted">{t.numeroReference} · {t.type}</p><p className="muted">{t.statut} · limite {t.dateLimite ?? '—'}</p></Card>
      ))}</div>}
    </div>
  )
}
