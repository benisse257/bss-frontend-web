import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { ROLES } from '@/config/permissionsConfig';
import { StatusBadge } from '@/components/common/StatusBadge/StatusBadge';
import { procedureApi } from '../services/procedureApi';
import { useTranslation } from 'react-i18next';

const empty = { nom: '', description: '' };

export default function ProceduresListPage() {
  const { t } = useTranslation();
  const qc = useQueryClient();
  const { data = [], isLoading, error } = useQuery({ queryKey: ['procedures'], queryFn: () => procedureApi.listPublic().catch(() => procedureApi.list()) });
  const { user } = useAuth();
  const isPublicAdmin = (user?.roles || []).some((r) => r.code === ROLES.PUBLIC_ADMIN);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');
  const save = useMutation({
    mutationFn: (payload) => editingId ? procedureApi.update(editingId, payload) : procedureApi.create(payload),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['procedures'] }); setForm(empty); setEditingId(null); setMsg(t('procedures.saved')); setErr(''); },
    onError: (e) => setErr(e?.normalized?.message || t('procedures.saveError')),
  });
  const items = Array.isArray(data) ? data : (data?.content || []);
  return (
    <div className="page">
      <div className="page-header">
        <div>
          <span className="eyebrow">{t('procedures.eyebrow')}</span>
          <h1>{t('procedures.title')}</h1>
          <p className="muted">{isPublicAdmin ? t('procedures.manageSubtitle') : t('procedures.subtitle')}</p>
        </div>
      </div>
      {msg && <div className="alert success" style={{ marginBottom: '1rem' }}>{msg}</div>}
      {err && <div className="alert error" style={{ marginBottom: '1rem' }}>{err}</div>}
      {error && <div className="alert error" style={{ marginBottom: '1rem' }}>{error?.normalized?.message || t('procedures.loadError')}</div>}
      {isPublicAdmin && (
        <form className="card card-pad form-grid" style={{ marginBottom: '1rem' }} onSubmit={(e) => { e.preventDefault(); if (!form.nom) return; setMsg(''); save.mutate(form); }}>
          <h2 style={{ fontSize: '1rem' }}>{editingId ? t('procedures.edit') : t('procedures.new')}</h2>
          <div className="field"><label>{t('procedures.name')} *</label><input className="input" value={form.nom} onChange={(e) => setForm({ ...form, nom: e.target.value })} required /></div>
          <div className="field"><label>{t('procedures.description')}</label><textarea className="input" rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
          <div className="form-actions">
            <button className="btn" type="submit" disabled={save.isPending}>{save.isPending ? t('common.saving') : (editingId ? t('procedures.update') : t('procedures.save'))}</button>
            {editingId && <button className="btn secondary" type="button" onClick={() => { setEditingId(null); setForm(empty); }}>{t('common.cancel')}</button>}
          </div>
        </form>
      )}
      {isLoading ? <p className="muted">{t('common.loading')}</p> : (
        <div className="grid grid-2">
          {items.map((p) => (
            <article className="card card-pad" key={p.id}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '.75rem', marginBottom: '.5rem' }}>
                <h3>{p.nom || p.titre || t('procedures.fallbackTitle')}</h3>
                <StatusBadge status={p.statut || 'PUBLISHED'} />
              </div>
              <p className="muted" style={{ fontSize: '.9rem', marginBottom: '.75rem' }}>{p.description || t('procedures.fallbackDescription')}</p>
              <div style={{display:'flex', gap:'.5rem', flexWrap:'wrap'}}>
                <Link className="btn small secondary" to={`/procedures/${p.id}`}>{t('procedures.details')}</Link>
                <Link className="btn small secondary" to={`/procedures/${p.id}/etapes`}>{t('procedures.steps')}</Link>
                {isPublicAdmin && <button className="btn small secondary" type="button" onClick={() => { setEditingId(p.id); setForm({ nom: p.nom || p.titre || '', description: p.description || '' }); }}>{t('common.edit')}</button>}
              </div>
            </article>
          ))}
          {items.length === 0 && <div className="card empty-state"><h3>{t('procedures.none')}</h3><p>{t('procedures.publishedNone')}</p></div>}
        </div>
      )}
    </div>
  );
}

