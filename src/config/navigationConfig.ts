import { ROUTES } from '@/app/router/routePaths'
import { ROLES, type Role } from './permissionsConfig'

export type NavItem = { label: string; path: string }

export const navigationByRole: Record<Role, NavItem[]> = {
  [ROLES.CITIZEN]: [
    { label: 'Tableau de bord', path: ROUTES.citizen.dashboard },
    { label: 'Mon profil', path: ROUTES.citizen.profile },
    { label: 'Services publics', path: ROUTES.servicesPublics.list },
    { label: 'Mes demandes', path: ROUTES.demandes.list },
    { label: 'Opportunités', path: ROUTES.opportunites.list },
    { label: 'BSS Market', path: ROUTES.marche.list },
    { label: 'Assistance', path: ROUTES.assistance.list },
    { label: 'Notifications', path: ROUTES.notifications.list },
  ],
  [ROLES.BUSINESS]: [
    { label: 'Tableau de bord', path: ROUTES.business.dashboard },
    { label: 'Mon entreprise', path: ROUTES.business.profile },
    { label: 'Mes produits', path: ROUTES.marche.myProducts },
    { label: 'Abonnements', path: ROUTES.abonnements.my },
    { label: 'Paiements', path: ROUTES.paiements.history },
    { label: 'Opportunités', path: ROUTES.opportunites.list },
    { label: "Appels d'offres", path: ROUTES.appelsOffres.list },
  ],
  [ROLES.PUBLIC_ADMIN]: [
    { label: 'Tableau de bord', path: ROUTES.publicAdmin.dashboard },
    { label: 'Institution', path: ROUTES.institution.profile },
    { label: 'Services publics', path: ROUTES.servicesPublics.list },
    { label: 'Procédures', path: ROUTES.procedures.list },
    { label: 'Demandes', path: ROUTES.demandes.list },
    { label: "Appels d'offres", path: ROUTES.appelsOffres.list },
  ],
  [ROLES.SUPER_ADMIN]: [
    { label: 'Tableau de bord', path: ROUTES.superAdmin.dashboard },
    { label: 'Utilisateurs', path: ROUTES.admin.users },
    { label: 'Institutions', path: ROUTES.admin.institutions },
    { label: 'Modération marché', path: ROUTES.admin.market },
    { label: 'Abonnements', path: ROUTES.abonnements.plans },
    { label: 'Paiements', path: ROUTES.paiements.history },
    { label: 'CMS', path: ROUTES.cms.pages },
    { label: 'Audit', path: ROUTES.audit.logs },
  ],
}
