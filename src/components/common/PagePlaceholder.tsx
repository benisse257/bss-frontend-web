import { Breadcrumb } from '@/components/navigation/Breadcrumb/Breadcrumb'
import { Card } from '@/components/ui/Card/Card'
import { EmptyState } from '@/components/feedback/EmptyState/EmptyState'

export function PagePlaceholder({ title, subtitle, breadcrumbs = ['BSS'] }: { title: string; subtitle?: string; breadcrumbs?: string[] }) {
  return (
    <div className="page">
      <Breadcrumb items={breadcrumbs} />
      <div className="page-header"><div><h1 style={{fontSize:'1.8rem'}}>{title}</h1>{subtitle && <p className="muted">{subtitle}</p>}</div><span className="badge">Squelette</span></div>
      <div className="grid grid-3" style={{marginBottom:'1rem'}}>
        <Card><strong>Statut</strong><p className="muted">Interface prête, à connecter au backend Spring Boot.</p></Card>
        <Card><strong>Données</strong><p className="muted">Mocks minimes / contrats API à brancher.</p></Card>
        <Card><strong>Accès</strong><p className="muted">Contrôlé par rôle et permissions backend.</p></Card>
      </div>
      <EmptyState description="Cette page fait partie du squelette frontend BSS. Les données réelles seront chargées depuis l'API." />
    </div>
  )
}
