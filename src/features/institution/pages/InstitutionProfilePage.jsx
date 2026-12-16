import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { adminApi } from '@/features/administration/services/adminApi';
import { institutionApi } from '@/features/institution/services/institutionApi';
import { StatusBadge } from '@/components/common/StatusBadge/StatusBadge';

function EditAgentForm({ profile, onDone }) {
  const qc = useQueryClient();
  const [form, setForm] = useState({
    fonction: profile?.fonction || '',
    serviceDepartement: profile?.serviceDepartement || '',
    telephoneProfessionnel: profile?.telephoneProfessionnel || '',
    emailProfessionnel: profile?.emailProfessionnel || '',
  });
  const [error, setError] = useState('');
  const save = useMutation({
    mutationFn: (payload) => adminApi.updateMyPublicAdminProfile(payload),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['admin-public-me'] }); onDone(); },
    onError: (e) => setError(e?.normalized?.message || 'Mise à jour impossible.'),
  });
  const onSubmit = (e) => {
    e.preventDefault(); setError('');
    save.mutate({
      fonction: form.fonction || undefined,
      serviceDepartement: form.serviceDepartement || undefined,
      telephoneProfessionnel: form.telephoneProfessionnel || undefined,
      emailProfessionnel: form.emailProfessionnel || undefined,
    });
  };
  return (
    <form className="form-grid" onSubmit={onSubmit} style={{marginTop:'.75rem'}}>
      {error && <div className="alert error">{error}</div>}
      <div className="field"><label>Fonction</label><input className="input" value={form.fonction} onChange={(e)=>setForm({...form,fonction:e.target.value})} required /></div>
      <div className="field"><label>Service / Département</label><input className="input" value={form.serviceDepartement} onChange={(e)=>setForm({...form,serviceDepartement:e.target.value})} /></div>
      <div className="field"><label>Téléphone professionnel</label><input className="input" value={form.telephoneProfessionnel} onChange={(e)=>setForm({...form,telephoneProfessionnel:e.target.value})} /></div>
      <div className="field"><label>Email professionnel</label><input className="input" type="email" value={form.emailProfessionnel} onChange={(e)=>setForm({...form,emailProfessionnel:e.target.value})} /></div>
      <div className="form-actions"><button className="btn" type="submit" disabled={save.isPending}>{save.isPending?'Enregistrement...':'Enregistrer'}</button><button className="btn secondary" type="button" onClick={onDone}>Annuler</button></div>
    </form>
  );
}

export default function InstitutionProfilePage() {
  const [editing, setEditing] = useState(false);
  const { data: adminProfile, isLoading, error } = useQuery({ queryKey: ['admin-public-me'], queryFn: adminApi.getMyPublicAdminProfile });
  const institutionId = adminProfile?.institutionId;
  const { data: institution } = useQuery({
    queryKey: ['institution', institutionId],
    queryFn: () => institutionApi.getById(institutionId).catch(() => institutionApi.getPublicById(institutionId)),
    enabled: !!institutionId,
  });

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <span className="eyebrow">Institution</span>
          <h1>Profil de l'institution</h1>
          <p className="muted">Informations de l'institution rattachée à votre compte (données backend).</p>
        </div>
        {institution?.statut && <StatusBadge status={institution.statut} />}
      </div>
      {isLoading && <p className="muted">Chargement...</p>}
      {error && <div className="alert error">{error?.normalized?.message || 'Impossible de charger le profil agent public.'}</div>}
      {!isLoading && !error && (
        <div className="grid grid-2">
          <section className="card card-pad">
            <div style={{display:'flex',justifyContent:'space-between',gap:'.5rem',alignItems:'center'}}><h2 style={{ fontSize: '1.05rem', marginBottom: 0 }}>Agent public</h2>{!editing && <button className="btn secondary small" type="button" onClick={()=>setEditing(true)}>Modifier</button>}</div>
            {!editing && (
              <dl className="grid" style={{ gap: '.6rem', marginTop:'.75rem' }}>
                {[['Email', adminProfile?.email], ['Fonction', adminProfile?.fonction], ['Service/Département', adminProfile?.serviceDepartement], ['Téléphone pro', adminProfile?.telephoneProfessionnel], ['Email pro', adminProfile?.emailProfessionnel], ['Statut', adminProfile?.statutProfessionnel]].map(([k,v]) => (
                  <div key={k}><dt className="muted" style={{ fontSize: '.8rem' }}>{k}</dt><dd style={{ fontWeight: 600 }}>{v || '-'}</dd></div>
                ))}
              </dl>
            )}
            {editing && adminProfile && <EditAgentForm profile={adminProfile} onDone={()=>setEditing(false)} />}
          </section>
          <section className="card card-pad">
            <h2 style={{ fontSize: '1.05rem', marginBottom: '.75rem' }}>Institution</h2>
            {!institutionId && <p className="muted">Aucune institution rattachée au profil.</p>}
            {institutionId && !institution && <p className="muted">Chargement des informations institution...</p>}
            {institution && (
              <dl className="grid" style={{ gap: '.6rem' }}>
                {[['Nom', institution.nomOfficiel || institution.nom || institution.nomInstitution], ['Type', institution.typeInstitution || institution.type], ['Province ID', institution.provinceId], ['Commune ID', institution.communeId], ['Adresse', institution.adresse], ['Téléphone', institution.telephone], ['Email', institution.adresseEmail || institution.email]].map(([k,v]) => (
                  <div key={k}><dt className="muted" style={{ fontSize: '.8rem' }}>{k}</dt><dd style={{ fontWeight: 600 }}>{v ?? '-'}</dd></div>
                ))}
              </dl>
            )}
            <p className="muted" style={{ fontSize: '.82rem', marginTop: '1rem' }}>Les modifications sensibles de l'institution sont gérées par le backend/super administrateur.</p>
          </section>
        </div>
      )}
    </div>
  );
}
