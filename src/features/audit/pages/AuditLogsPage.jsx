import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { auditApi } from '../services/auditApi';

function Table({ rows, columns, empty }) {
  if (!rows.length) return <div className="empty-state"><h3>{empty}</h3></div>;
  return (
    <div className="card" style={{overflowX:'auto'}}>
      <table className="table"><thead><tr>{columns.map((c)=><th key={c.key}>{c.label}</th>)}</tr></thead>
        <tbody>{rows.map((r, i)=>(<tr key={r.id || i}>{columns.map((c)=><td key={c.key} className={c.muted?'muted':''}>{c.render ? c.render(r) : (r[c.key] ?? '-')}</td>)}</tr>))}</tbody>
      </table>
    </div>
  );
}

export default function AuditLogsPage() {
  const [tab, setTab] = useState('journaux');
  const [limit, setLimit] = useState(50);
  const params = { limite: limit };
  const { data: journaux = [], isLoading: lj, error: ej } = useQuery({ queryKey: ['audit-journaux', limit], queryFn: () => auditApi.listJournaux(params), enabled: tab==='journaux' });
  const { data: events = [], isLoading: le, error: ee } = useQuery({ queryKey: ['audit-events', limit], queryFn: () => auditApi.listEvents(params), enabled: tab==='evenements' });
  const { data: sec = [], isLoading: ls, error: es } = useQuery({ queryKey: ['audit-security', limit], queryFn: () => auditApi.listSecurity(params), enabled: tab==='securite' });

  const asList = (d) => Array.isArray(d) ? d : (d?.content || []);
  const rows = asList(tab==='journaux'?journaux:tab==='evenements'?events:sec);
  const loading = tab==='journaux'?lj:tab==='evenements'?le:ls;
  const err = tab==='journaux'?ej:tab==='evenements'?ee:es;

  return (
    <div className="page">
      <div className="page-header"><div><span className="eyebrow">Super Admin</span><h1>Journaux d'audit</h1><p className="muted">Traçabilité des actions (lecture seule, données backend).</p></div></div>
      <div className="card card-pad" style={{marginBottom:'1rem',display:'flex',gap:'.75rem',alignItems:'end',flexWrap:'wrap'}}>
        <div className="field" style={{minWidth:220}}><label>Type</label><select className="input" value={tab} onChange={(e)=>setTab(e.target.value)}><option value="journaux">Journaux</option><option value="evenements">Événements</option><option value="securite">Sécurité</option></select></div>
        <div className="field" style={{width:140}}><label>Limite</label><input className="input" type="number" min="1" max="200" value={limit} onChange={(e)=>setLimit(Number(e.target.value)||50)} /></div>
      </div>
      {loading && <p className="muted">Chargement...</p>}
      {err && <div className="alert error">{err?.normalized?.message || 'Impossible de charger les journaux.'}</div>}
      {!loading && !err && tab==='journaux' && <Table rows={rows} empty="Aucun journal" columns={[
        {key:'id',label:'ID'},{key:'dateEvenement',label:'Date',muted:true,render:(r)=>r.dateEvenement||r.dateCreation||'-'},{key:'action',label:'Action',render:(r)=>r.action||r.typeAction||r.typeEvenement||'-'},{key:'entite',label:'Entité'},{key:'entiteId',label:'Entité ID'},{key:'utilisateurId',label:'Utilisateur ID'}
      ]} />}
      {!loading && !err && tab==='evenements' && <Table rows={rows} empty="Aucun événement" columns={[
        {key:'id',label:'ID'},{key:'dateEvenement',label:'Date',muted:true},{key:'typeEvenement',label:'Type'},{key:'entite',label:'Entité'},{key:'entiteId',label:'Entité ID'},{key:'utilisateurId',label:'Utilisateur ID'}
      ]} />}
      {!loading && !err && tab==='securite' && <Table rows={rows} empty="Aucun événement sécurité" columns={[
        {key:'id',label:'ID'},{key:'dateEvenement',label:'Date',muted:true,render:(r)=>r.dateEvenement||r.dateCreation||'-'},{key:'typeEvenement',label:'Type',render:(r)=>r.typeEvenement||r.action||'-'},{key:'utilisateurId',label:'Utilisateur ID'},{key:'adresseIp',label:'IP',render:(r)=>r.adresseIp||r.ip||'-'},{key:'details',label:'Détails',render:(r)=>r.details||r.description||'-'}
      ]} />}
    </div>
  );
}
