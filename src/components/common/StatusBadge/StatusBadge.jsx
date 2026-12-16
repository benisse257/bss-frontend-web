import { useTranslation } from 'react-i18next';

const MAP = {
  PENDING: { labelKey: 'status.PENDING', tone: 'warning' },
  EN_ATTENTE: { labelKey: 'status.EN_ATTENTE', tone: 'warning' },
  UNDER_REVIEW: { labelKey: 'status.UNDER_REVIEW', tone: 'warning' },
  EN_EXAMEN: { labelKey: 'status.EN_EXAMEN', tone: 'warning' },
  APPROVED: { labelKey: 'status.APPROVED', tone: 'success' },
  APPROUVEE: { labelKey: 'status.APPROUVEE', tone: 'success' },
  VERIFIED: { labelKey: 'status.VERIFIED', tone: 'success' },
  ACTIVE: { labelKey: 'status.ACTIVE', tone: 'success' },
  ACTIF: { labelKey: 'status.ACTIF', tone: 'success' },
  REJECTED: { labelKey: 'status.REJECTED', tone: 'danger' },
  REJETEE: { labelKey: 'status.REJETEE', tone: 'danger' },
  SUSPENDED: { labelKey: 'status.SUSPENDED', tone: 'neutral' },
  SUSPENDU: { labelKey: 'status.SUSPENDU', tone: 'neutral' },
  DESACTIVE: { labelKey: 'status.DESACTIVE', tone: 'neutral' },
  SUCCESS: { labelKey: 'status.SUCCESS', tone: 'success' },
  REUSSI: { labelKey: 'status.REUSSI', tone: 'success' },
  CONFIRME: { labelKey: 'status.CONFIRME', tone: 'success' },
  FAILED: { labelKey: 'status.FAILED', tone: 'danger' },
  ECHEC: { labelKey: 'status.ECHEC', tone: 'danger' },
  DRAFT: { labelKey: 'status.DRAFT', tone: 'neutral' },
  PUBLISHED: { labelKey: 'status.PUBLISHED', tone: 'success' },
  PUBLIE: { labelKey: 'status.PUBLIE', tone: 'success' },
  PUBLIEE: { labelKey: 'status.PUBLIEE', tone: 'success' },
  OFFICIEL: { labelKey: 'status.OFFICIEL', tone: 'info' },
  PRIVE: { labelKey: 'status.PRIVE', tone: 'neutral' },
};

export function StatusBadge({ status, label }) {
  const { t } = useTranslation();
  const key = String(status || '').toUpperCase();
  const conf = MAP[key];
  const resolved = label || (conf ? t(conf.labelKey) : (status || '-'));
  const tone = conf?.tone || 'neutral';
  return (
    <span className={'badge badge-' + tone} aria-label={resolved}>
      <span>{resolved}</span>
    </span>
  );
}
