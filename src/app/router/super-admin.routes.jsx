import { ProtectedRoute } from '@/guards/ProtectedRoute';
import { RoleGuard } from '@/guards/RoleGuard';
import { SuperAdminLayout } from '@/layouts/SuperAdminLayout/SuperAdminLayout';
import { ROLES } from '@/config/permissionsConfig';
import { ROUTES } from './routePaths';
import SuperAdminDashboardPage from '@/features/administration/pages/SuperAdminDashboardPage';
import UsersManagementPage from '@/features/administration/pages/UsersManagementPage';
import InstitutionsManagementPage from '@/features/administration/pages/InstitutionsManagementPage';
import BusinessVerificationAdminPage from '@/features/administration/pages/BusinessVerificationAdminPage';
import MarketModerationPage from '@/features/administration/pages/MarketModerationPage';
import PlansPage from '@/features/abonnements/pages/PlansPage';
import PaymentHistoryPage from '@/features/paiements/pages/PaymentHistoryPage';
import PagesManagementPage from '@/features/cms/pages/PagesManagementPage';
import AuditLogsPage from '@/features/audit/pages/AuditLogsPage';
import StatisticsDashboardPage from '@/features/statistiques/pages/StatisticsDashboardPage';

export const superAdminRoutes = [
  { element: <ProtectedRoute />, children: [{ element: <RoleGuard roles={[ROLES.SUPER_ADMIN]} />, children: [{ element: <SuperAdminLayout />, children: [
    { path: ROUTES.superAdmin.dashboard, element: <SuperAdminDashboardPage /> },
    { path: ROUTES.admin.users, element: <UsersManagementPage /> },
    { path: ROUTES.admin.institutions, element: <InstitutionsManagementPage /> },
    { path: ROUTES.admin.businessVerifications, element: <BusinessVerificationAdminPage /> },
    { path: ROUTES.admin.market, element: <MarketModerationPage /> },
    { path: ROUTES.admin.plans, element: <PlansPage /> },
    { path: ROUTES.admin.payments, element: <PaymentHistoryPage /> },
    { path: ROUTES.cms.pages, element: <PagesManagementPage /> },
    { path: ROUTES.audit.logs, element: <AuditLogsPage /> },
    { path: ROUTES.statistiques.dashboard, element: <StatisticsDashboardPage /> },
  ] }] }] },
];
