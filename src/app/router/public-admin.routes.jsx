import { ProtectedRoute } from '@/guards/ProtectedRoute';
import { RoleGuard } from '@/guards/RoleGuard';
import { PublicAdminLayout } from '@/layouts/PublicAdminLayout/PublicAdminLayout';
import { ROLES } from '@/config/permissionsConfig';
import { ROUTES } from './routePaths';
import PublicAdminDashboardPage from '@/features/institution/pages/PublicAdminDashboardPage';
import InstitutionProfilePage from '@/features/institution/pages/InstitutionProfilePage';
import ServicesListPage from '@/features/services-publics/pages/ServicesListPage';
import ProceduresListPage from '@/features/procedures/pages/ProceduresListPage';
import MyRequestsPage from '@/features/demandes-administratives/pages/MyRequestsPage';
import TendersListPage from '@/features/appels-offres/pages/TendersListPage';
import CreateTenderPage from '@/features/appels-offres/pages/CreateTenderPage';
import StatisticsDashboardPage from '@/features/statistiques/pages/StatisticsDashboardPage';
import RequestDetailsPage from '@/features/demandes-administratives/pages/RequestDetailsPage';

export const publicAdminRoutes = [
  { element: <ProtectedRoute />, children: [{ element: <RoleGuard roles={[ROLES.PUBLIC_ADMIN]} />, children: [{ element: <PublicAdminLayout />, children: [
    { path: ROUTES.publicAdmin.dashboard, element: <PublicAdminDashboardPage /> },
    { path: ROUTES.institution.profile, element: <InstitutionProfilePage /> },
    { path: ROUTES.publicAdmin.services, element: <ServicesListPage /> },
    { path: ROUTES.publicAdmin.procedures, element: <ProceduresListPage /> },
    { path: ROUTES.publicAdmin.requests, element: <MyRequestsPage /> },
    { path: ROUTES.publicAdmin.requests + '/:id', element: <RequestDetailsPage /> },
    { path: ROUTES.publicAdmin.tenders, element: <TendersListPage /> },
    { path: ROUTES.appelsOffres.create, element: <CreateTenderPage /> },
    { path: ROUTES.statistiques.publicAdmin, element: <StatisticsDashboardPage /> },
  ] }] }] },
];
