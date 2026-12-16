import { useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { servicePublicApi } from '../services/servicePublicApi';
import { StatusBadge } from '@/components/common/StatusBadge/StatusBadge';
import { useAuth } from '@/hooks/useAuth';
import { ROLES } from '@/config/permissionsConfig';
import { useTranslation } from 'react-i18next';

const empty = { nom: '', institution: '', description: '' };

export default function ServicesListPage() {
  const { t } = useTranslation();
  const qc = useQueryClient();
  const { data = [], isLoading, error } = useQuery({
    queryKey: ['services-publics'],
    queryFn: () => servicePublicApi.listPublic().catch(() => servicePublicApi.list()),
  });
  const { user } = useAuth();
  const isPublicAdmin = (user?.roles || []).some((r) => r.code === ROLES.PUBLIC_ADMIN);
  const [q, setQ] = useState('');
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const [msg, setMsg] = useState('');
  const [actionError, setActionError] = useState('');

  const save = useMutation({
    mutationFn: (payload) => editingId ? servicePublicApi.update(editingId, payload) : servicePublicApi.create(payload),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['services-publics'] }); setForm(empty); setEditingId(null); setMsg(t('services.saved')); setActionError(''); },
    onError: (err) => setActionError(err?.normalized?.message || t('services.saveError')),
  });

  const items = useMemo(() => (data || []).filter((s) => (s.nom || s.name || '').toLowerCase().includes(q.toLowerCase())), [data, q]);
  const onSubmit = (e) => { e.preventDefault(); if (!form.nom) return; setMsg(''); save.mutate(form); };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <span className="eyebrow">{t('services.title')}</span>
          <h1>{t('services.title')}</h1>
          <p className="muted">{isPublicAdmin ? t('services.manageSubtitle') : t('services.subtitle')}</p>
        </div>
      </div>
      {msg && <div className="alert success" style={{ marginBottom: '1rem' }}>{msg}</div>}
      {actionError && <div className="alert error" style={{ marginBottom: '1rem' }}>{actionError}</div>}

      {isPublicAdmin && (
        <form className="card card-pad form-grid" style={{ marginBottom: '1rem' }} onSubmit={onSubmit}>
          <h2 style={{ fontSize: '1rem' }}>{editingId ? t('services.edit') : t('services.new')}</h2>
          <div className="form-row">
            <div className="field"><label>{t('services.name')} *</label><input className="input" value={form.nom} onChange={(e) => setForm({ ...form, nom: e.target.value })} required /></div>
            <div className="field"><label>{t('services.institution')}</label><input className="input" value={form.institution} onChange={(e) => setForm({ ...form, institution: e.target.value })} /></div>
          </div>
          <div className="field"><label>{t('services.description')}</label><textarea className="input" rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
          <div className="form-actions">
            <button className="btn" type="submit" disabled={save.isPending}>{save.isPending ? t('common.saving') : (editingId ? t('services.update') : t('services.save'))}</button>
            {editingId && <button className="btn secondary" type="button" onClick={() => { setEditingId(null); setForm(empty); }}>{t('common.cancel')}</button>}
          </div>
        </form>
      )}

      <div className="card card-pad" style={{ marginBottom: '1rem' }}>
        <div className="field" style={{ maxWidth: 420 }}><label htmlFor="sq">{t('services.search')}</label><input id="sq" className="input" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('services.searchPlaceholder')} /></div>
      </div>
      {isLoading ? <p className="muted">{t('common.loading')}</p> : error ? <div className="alert error">{error?.normalized?.message || t('services.loadError')}</div> : (
        <div className="card" style={{ overflowX: 'auto' }}>
          <table className="table">
            <thead><tr><th>{t('services.title')}</th><th>{t('services.institution')}</th><th>{t('services.status')}</th><th>{t('services.actions')}</th></tr></thead>
            <tbody>
              {items.map((s) => (
                <tr key={s.id}>
                  <td><strong>{s.nom || s.name}</strong><div className="muted" style={{ fontSize: '.82rem' }}>{s.description || ''}</div></td>
                  <td className="muted">{s.institutionNom || s.institution || '-'}</td>
                  <td><StatusBadge status={s.statut || 'ACTIVE'} /></td>
                  <td style={{display:'flex',gap:'.4rem',flexWrap:'wrap'}}>
                    <Link className="btn small secondary" to={`/services-publics/${s.id}`}>{t('services.view')}</Link>
                    {isPublicAdmin && <button className="btn small secondary" type="button" onClick={() => { setEditingId(s.id); setForm({ nom: s.nom || s.name || '', institution: s.institution || '', description: s.description || '' }); }}>{t('common.edit')}</button>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {items.length === 0 && <div className="empty-state"><h3>{t('services.none')}</h3><p>{t('services.noMatch')}</p></div>}
        </div>
      )}
    </div>
  );
}


