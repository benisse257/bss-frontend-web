import { ROUTES } from '@/app/router/routePaths';
import { ROLES } from './permissionsConfig';

export const navigationByRole = {
  [ROLES.CITIZEN]: [
    { labelKey: 'nav.dashboard', path: ROUTES.citizen.dashboard },
    { labelKey: 'nav.myProfile', path: ROUTES.citizen.profile },
    { labelKey: 'nav.services', path: ROUTES.servicesPublics.list },
    { labelKey: 'nav.myRequests', path: ROUTES.demandes.list },
    { labelKey: 'nav.opportunities', path: ROUTES.opportunites.list },
    { labelKey: 'nav.myApplications', path: ROUTES.candidatures.list },
    { labelKey: 'nav.market', path: ROUTES.marche.list },
    { labelKey: 'nav.assistance', path: ROUTES.assistance.list },
    { labelKey: 'nav.notifications', path: ROUTES.notifications.list },
  ],
  [ROLES.BUSINESS]: [
    { labelKey: 'nav.dashboard', path: ROUTES.business.dashboard },
    { labelKey: 'nav.myBusiness', path: ROUTES.business.profile },
    { labelKey: 'nav.myProducts', path: ROUTES.marche.myProducts },
    { labelKey: 'nav.subscription', path: ROUTES.abonnements.my },
    { labelKey: 'nav.payments', path: ROUTES.paiements.history },
    { labelKey: 'nav.opportunities', path: ROUTES.opportunites.list },
    { labelKey: 'nav.tenders', path: ROUTES.appelsOffres.list },
    { labelKey: 'nav.statistics', path: ROUTES.statistiques.business },
  ],
  [ROLES.PUBLIC_ADMIN]: [
    { labelKey: 'nav.dashboard', path: ROUTES.publicAdmin.dashboard },
    { labelKey: 'nav.institution', path: ROUTES.institution.profile },
    { labelKey: 'nav.services', path: ROUTES.publicAdmin.services },
    { labelKey: 'nav.procedures', path: ROUTES.publicAdmin.procedures },
    { labelKey: 'nav.requests', path: ROUTES.publicAdmin.requests },
    { labelKey: 'nav.tenders', path: ROUTES.publicAdmin.tenders },
    { labelKey: 'nav.statistics', path: ROUTES.statistiques.publicAdmin },
  ],
  [ROLES.SUPER_ADMIN]: [
    { labelKey: 'nav.dashboard', path: ROUTES.superAdmin.dashboard },
    { labelKey: 'nav.users', path: ROUTES.admin.users },
    { labelKey: 'nav.institutions', path: ROUTES.admin.institutions },
    { labelKey: 'nav.businessVerifications', path: ROUTES.admin.businessVerifications },
    { labelKey: 'nav.marketModeration', path: ROUTES.admin.market },
    { labelKey: 'nav.subscriptions', path: ROUTES.admin.plans },
    { labelKey: 'nav.payments', path: ROUTES.admin.payments },
    { labelKey: 'nav.cms', path: ROUTES.cms.pages },
    { labelKey: 'nav.audit', path: ROUTES.audit.logs },
  ],
};
