import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { procedureApi } from '../services/procedureApi';
import { useTranslation } from 'react-i18next';

export default function ProcedureStepsPage() {
  const { t } = useTranslation();
  const { id } = useParams();
  const { data: procedure } = useQuery({ queryKey: ['procedure', id], queryFn: () => procedureApi.getPublicById(id).catch(()=>procedureApi.getById(id)), enabled: !!id });
  const { data = [], isLoading, error } = useQuery({ queryKey: ['procedure-steps', id], queryFn: () => procedureApi.listSteps(id), enabled: !!id });
  const items = Array.isArray(data) ? data : (data?.content || []);
  return (
    <div className="page">
      <div className="page-header"><div><span className="eyebrow">{t('procedures.eyebrow')}</span><h1>{t('procedures.stepsTitle')}</h1><p className="muted">{procedure?.nom || procedure?.titre || `${t('procedures.fallbackTitle')} #${id}`}</p></div><Link className="btn secondary" to={`/procedures/${id}`}>{t('common.back')}</Link></div>
      {isLoading && <p className="muted">{t('common.loading')}</p>}
      {error && <div className="alert error">{error?.normalized?.message || t('procedures.stepsLoadError')}</div>}
      {!isLoading && !error && (
        <div className="card card-pad">
          {items.length === 0 ? <p className="muted">{t('procedures.stepsNone')}</p> : (
            <ol style={{paddingLeft:'1.2rem', display:'grid', gap:'.75rem'}}>
              {items.map((s,i)=>(<li key={s.id||i}><strong>{s.titre || s.nom || `${t('procedures.step')} ${i+1}`}</strong><div className="muted" style={{fontSize:'.9rem'}}>{s.description || ''}</div></li>))}
            </ol>
          )}
        </div>
      )}
    </div>
  );
}
