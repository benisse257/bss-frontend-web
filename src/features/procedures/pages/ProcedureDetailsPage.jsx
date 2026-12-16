import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { procedureApi } from '../services/procedureApi';
import { ROUTES } from '@/app/router/routePaths';
import { useTranslation } from 'react-i18next';

export default function ProcedureDetailsPage() {
  const { t } = useTranslation();
  const { id } = useParams();
  const { data, isLoading, error } = useQuery({ queryKey: ['procedure', id], queryFn: () => procedureApi.getPublicById(id).catch(()=>procedureApi.getById(id)), enabled: !!id });
  const { data: steps = [] } = useQuery({ queryKey: ['procedure-steps', id], queryFn: () => procedureApi.listSteps(id), enabled: !!id });
  const { data: reqs = [] } = useQuery({ queryKey: ['procedure-reqs', id], queryFn: () => procedureApi.listRequirements(id), enabled: !!id });
  const { data: docs = [] } = useQuery({ queryKey: ['procedure-docs', id], queryFn: () => procedureApi.listDocuments(id), enabled: !!id });
  const asList = (v) => Array.isArray(v) ? v : (v?.content || []);
  if (isLoading) return <div className="page"><p className="muted">{t('common.loading')}</p></div>;
  if (error) return <div className="page"><div className="alert error">{error?.normalized?.message || t('procedures.loadError')}</div></div>;
  if (!data) return <div className="page"><div className="empty-state"><h3>{t('procedures.notFound')}</h3><Link className="btn secondary" to="/procedures">{t('common.back')}</Link></div></div>;
  return (
    <div className="page">
      <div className="page-header"><div><span className="eyebrow">{t('procedures.eyebrow')}</span><h1>{data.nom || data.titre || `${t('procedures.fallbackTitle')} #${id}`}</h1><p className="muted">{data.description || ''}</p></div><Link className="btn secondary" to="/procedures">{t('common.back')}</Link></div>
      <div className="grid grid-2">
        <section className="card card-pad"><h2 style={{fontSize:'1.05rem',marginBottom:'.75rem'}}>{t('procedures.information')}</h2>
          <dl className="grid" style={{gap:'.6rem'}}>
            {[[t('procedures.status'), data.statut], [t('procedures.delay'), data.delaiTraitement || data.delai], [t('procedures.fees'), data.frais], [t('procedures.responsibleService'), data.serviceNom || data.institutionNom]].filter(([,v])=>v!=null&&v!=='').map(([k,v])=>(<div key={k}><dt className="muted" style={{fontSize:'.8rem'}}>{k}</dt><dd style={{fontWeight:600}}>{String(v)}</dd></div>))}
          </dl>
          <div className="form-actions" style={{marginTop:'1rem'}}><Link className="btn" to={ROUTES.demandes.create}>{t('procedures.startRequest')}</Link></div>
        </section>
        <section className="card card-pad"><h2 style={{fontSize:'1.05rem',marginBottom:'.75rem'}}>{t('procedures.steps')}</h2>
          {asList(steps).length === 0 ? <p className="muted">{t('procedures.stepsNone')}</p> : <ol style={{paddingLeft:'1.1rem', display:'grid', gap:'.5rem'}}>{asList(steps).map((s,i)=><li key={s.id||i}><strong>{s.titre || s.nom || `${t('procedures.step')} ${i+1}`}</strong><div className="muted" style={{fontSize:'.88rem'}}>{s.description || ''}</div></li>)}</ol>}
          <div style={{marginTop:'.75rem'}}><Link className="btn small secondary" to={`/procedures/${id}/etapes`}>{t('procedures.viewSteps')}</Link></div>
        </section>
      </div>
      <div className="grid grid-2" style={{marginTop:'1rem'}}>
        <section className="card card-pad"><h2 style={{fontSize:'1.05rem',marginBottom:'.75rem'}}>{t('procedures.requiredDocuments')}</h2>
          {asList(docs).length === 0 ? <p className="muted">{t('procedures.documentsNone')}</p> : <ul style={{paddingLeft:'1.1rem'}}>{asList(docs).map((d,i)=><li key={d.id||i}>{d.nom || d.libelle || d.typeDocumentNom || t('procedures.documentFallback')}</li>)}</ul>}
        </section>
        <section className="card card-pad"><h2 style={{fontSize:'1.05rem',marginBottom:'.75rem'}}>{t('procedures.requirements')}</h2>
          {asList(reqs).length === 0 ? <p className="muted">{t('procedures.requirementsNone')}</p> : <ul style={{paddingLeft:'1.1rem'}}>{asList(reqs).map((r,i)=><li key={r.id||i}>{r.libelle || r.nom || r.description || t('procedures.requirementFallback')}</li>)}</ul>}
        </section>
      </div>
    </div>
  );
}
