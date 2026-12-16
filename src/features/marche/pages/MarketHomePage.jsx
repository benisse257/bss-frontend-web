import { PagePlaceholder } from '@/components/common/PagePlaceholder';
import { useTranslation } from 'react-i18next';
export default function Page() { const { t } = useTranslation(); return <PagePlaceholder title="BSS Market" subtitle={t('market.homeSubtitle')} breadcrumbs={[t('market.eyebrow'), t('common.home')]}/>; }
