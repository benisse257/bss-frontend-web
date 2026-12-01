import { useQuery } from '@tanstack/react-query'
import { Card } from '@/components/ui/Card/Card'
import { servicePublicApi } from '../services/servicePublicApi'

type Service = { id: number; nom: string; institution: string }

export default function ServicesListPage() {
  const { data = [], isLoading } = useQuery<Service[]>({ queryKey: ['services-publics'], queryFn: servicePublicApi.list })
  return (
    <div className="page">
      <div className="page-header"><div><h1 style={{fontSize:'1.8rem'}}>Services publics</h1><p className="muted">Recherche et consultation des services.</p></div></div>
      {isLoading ? <p>Chargement...</p> : <div className="grid grid-3">{data.map((s)=><Card key={s.id}><strong>{s.nom}</strong><p className="muted">{s.institution}</p></Card>)}</div>}
    </div>
  )
}
