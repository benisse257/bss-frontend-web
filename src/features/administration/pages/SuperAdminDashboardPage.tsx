import { Card } from '@/components/ui/Card/Card'
export default function SuperAdminDashboardPage(){
  return <div className="page"><div className="page-header"><div><h1 style={{fontSize:'1.8rem'}}>Tableau de bord super administrateur</h1><p className="muted">Vue synthétique - données à connecter au backend.</p></div></div><div className="grid grid-3"><Card><strong>Utilisateurs</strong><p className="muted">Donnée mock / API à brancher.</p></Card><Card><strong>Paiements</strong><p className="muted">Donnée mock / API à brancher.</p></Card><Card><strong>Audit</strong><p className="muted">Donnée mock / API à brancher.</p></Card></div></div>
}
