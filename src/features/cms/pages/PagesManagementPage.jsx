import { useMemo, useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { cmsApi } from '../services/cmsApi';

export default function PagesManagementPage() {
  const qc = useQueryClient();
  const [selectedId, setSelectedId] = useState(null);
  const [createForm, setCreateForm] = useState({ code: '', titre: '', langue: 'fr' });
  const [msg, setMsg] = useState('');

  const { data: pages = [], isLoading, error } = useQuery({ queryKey: ['cms-pages'], queryFn: cmsApi.listPages });
  const list = useMemo(() => Array.isArray(pages) ? pages : (pages?.content || []), [pages]);

  const { data: detail } = useQuery({ queryKey: ['cms-page', selectedId], queryFn: () => cmsApi.getPage(selectedId), enabled: !!selectedId });
  const { data: versions = [] } = useQuery({ queryKey: ['cms-page-versions', selectedId], queryFn: () => cmsApi.listVersions(selectedId), enabled: !!selectedId });

  const create = useMutation({
    mutationFn: (payload) => cmsApi.createPage(payload),
    onSuccess: (res) => { setMsg('Page créée.'); setCreateForm({ code: '', titre: '', langue: 'fr' }); qc.invalidateQueries({ queryKey: ['cms-pages'] }); if (res?.id) setSelectedId(res.id); },
    onError: (e) => setMsg(e?.normalized?.message || 'Création impossible.'),
  });
  const save = useMutation({
    mutationFn: ({ id, payload }) => cmsApi.updatePage(id, payload),
    onSuccess: () => { setMsg('Page mise à jour.'); qc.invalidateQueries({ queryKey: ['cms-pages'] }); qc.invalidateQueries({ queryKey: ['cms-page', selectedId] }); },
    onError: (e) => setMsg(e?.normalized?.message || 'Mise à jour impossible.'),
  });
  const changeStatus = useMutation({
    mutationFn: ({ id, statut }) => cmsApi.updateStatus(id, { statut }),
    onSuccess: () => { setMsg('Statut mis à jour.'); qc.invalidateQueries({ queryKey: ['cms-pages'] }); qc.invalidateQueries({ queryKey: ['cms-page', selectedId] }); },
    onError: (e) => setMsg(e?.normalized?.message || 'Changement de statut impossible.'),
  });

  const selected = detail || list.find((p) => String(p.id) === String(selectedId));

  return (
    <div className="page">
      <div className="page-header"><div><span className="eyebrow">Super Admin</span><h1>Gestion CMS - Pages</h1><p className="muted">Gestion des pages publiques (backend réel).</p></div></div>
      {msg && <div className="alert" style={{marginBottom:'1rem'}}>{msg}</div>}
      <div className="grid grid-2" style={{alignItems:'start'}}>
        <section className="card card-pad">
          <h2 style={{fontSize:'1.05rem',marginBottom:'.75rem'}}>Pages</h2>
          {isLoading && <p className="muted">Chargement...</p>}
          {error && <div className="alert error">{error?.normalized?.message || 'Impossible de charger les pages.'}</div>}
          {!isLoading && !error && (
            <div className="grid" style={{gap:'.5rem'}}>
              {list.map((p) => (
                <button key={p.id} type="button" className={`card card-pad ${String(selectedId)===String(p.id)?'':''}`} style={{textAlign:'left', border: String(selectedId)===String(p.id)?'2px solid var(--primary)':'1px solid var(--border,#e5e7eb)'}} onClick={()=>{setSelectedId(p.id); setMsg('');}}>
                  <div style={{display:'flex',justifyContent:'space-between',gap:'.5rem'}}><strong>{p.titre || p.code || `Page #${p.id}`}</strong><span className={'badge ' + (p.statut==='PUBLIE'?'success':'neutral')}>{p.statut || '-'}</span></div>
                  <div className="muted" style={{fontSize:'.8rem'}}>{p.code} {p.langue ? `· ${p.langue}` : ''}</div>
                </button>
              ))}
              {list.length === 0 && <p className="muted">Aucune page.</p>}
            </div>
          )}

          <h3 style={{fontSize:'1rem',margin:'1rem 0 .5rem'}}>Créer une page</h3>
          <form className="form-grid" onSubmit={(e)=>{e.preventDefault(); setMsg(''); create.mutate({ code: createForm.code, titre: createForm.titre, langue: createForm.langue || undefined });}}>
            <div className="field"><label>Code *</label><input className="input" value={createForm.code} onChange={(e)=>setCreateForm({...createForm,code:e.target.value})} required /></div>
            <div className="field"><label>Titre *</label><input className="input" value={createForm.titre} onChange={(e)=>setCreateForm({...createForm,titre:e.target.value})} required /></div>
            <div className="field"><label>Langue</label><input className="input" value={createForm.langue} onChange={(e)=>setCreateForm({...createForm,langue:e.target.value})} placeholder="fr" /></div>
            <div className="form-actions"><button className="btn" type="submit" disabled={create.isPending}>{create.isPending?'Création...':'Créer'}</button></div>
          </form>
        </section>

        <section className="card card-pad">
          <h2 style={{fontSize:'1.05rem',marginBottom:'.75rem'}}>Détail / édition</h2>
          {!selected && <p className="muted">Sélectionnez une page.</p>}
          {selected && <PageEditor key={selected.id} page={selected} versions={Array.isArray(versions)?versions:[]} onSave={(payload)=>save.mutate({id:selected.id,payload})} saving={save.isPending} onStatus={(statut)=>changeStatus.mutate({id:selected.id,statut})} statusPending={changeStatus.isPending} />}
        </section>
      </div>
    </div>
  );
}

function PageEditor({ page, versions, onSave, saving, onStatus, statusPending }) {
  const [form, setForm] = useState({ code: page.code || '', titre: page.titre || '', langue: page.langue || 'fr' });
  return (
    <div className="form-grid">
      <div className="field"><label>Code</label><input className="input" value={form.code} onChange={(e)=>setForm({...form,code:e.target.value})} /></div>
      <div className="field"><label>Titre</label><input className="input" value={form.titre} onChange={(e)=>setForm({...form,titre:e.target.value})} /></div>
      <div className="field"><label>Langue</label><input className="input" value={form.langue} onChange={(e)=>setForm({...form,langue:e.target.value})} /></div>
      <div className="muted" style={{fontSize:'.85rem'}}>Statut actuel: <strong>{page.statut || '-'}</strong></div>
      <div style={{display:'flex',gap:'.5rem',flexWrap:'wrap'}}>
        <button className="btn" type="button" disabled={saving} onClick={()=>onSave({ code: form.code || undefined, titre: form.titre || undefined, langue: form.langue || undefined })}>{saving?'Enregistrement...':'Enregistrer'}</button>
        <button className="btn secondary" type="button" disabled={statusPending} onClick={()=>onStatus('PUBLIE')}>Publier</button>
        <button className="btn secondary" type="button" disabled={statusPending} onClick={()=>onStatus('BROUILLON')}>Dépublier (brouillon)</button>
      </div>
      <div>
        <h3 style={{fontSize:'.95rem',margin:'.75rem 0 .35rem'}}>Versions</h3>
        {versions.length === 0 && <p className="muted" style={{fontSize:'.85rem'}}>Aucune version / non disponible.</p>}
        {versions.length > 0 && <ul className="muted" style={{fontSize:'.85rem',paddingLeft:'1rem'}}>{versions.map((v)=><li key={v.id || v.numeroVersion || JSON.stringify(v)}>Version {v.numeroVersion ?? v.id ?? '-'} {v.dateCreation ? `- ${v.dateCreation}` : ''} {v.statut ? `(${v.statut})` : ''}</li>)}</ul>}
      </div>
      <p className="muted" style={{fontSize:'.8rem'}}>Sections/cartes/médias existent côté API (`/api/cms/*`) mais l'éditeur avancé n'est pas exposé ici; seules les opérations page supportées sont branchées.</p>
    </div>
  );
}
