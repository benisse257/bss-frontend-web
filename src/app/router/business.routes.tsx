import { RouteObject } from 'react-router-dom'
import { ProtectedRoute } from '@/guards/ProtectedRoute'
import { RoleGuard } from '@/guards/RoleGuard'
import { BusinessLayout } from '@/layouts/BusinessLayout/BusinessLayout'
import { ROLES } from '@/config/permissionsConfig'
import { ROUTES } from './routePaths'
import BusinessDashboardPage from '@/features/entreprise/pages/BusinessDashboardPage'
import BusinessProfilePage from '@/features/entreprise/pages/BusinessProfilePage'
import EditBusinessPage from '@/features/entreprise/pages/EditBusinessPage'
import BusinessActivitiesPage from '@/features/entreprise/pages/BusinessActivitiesPage'
import BusinessSpecialtiesPage from '@/features/entreprise/pages/BusinessSpecialtiesPage'
import BusinessLocationsPage from '@/features/entreprise/pages/BusinessLocationsPage'
import BusinessVerificationPage from '@/features/entreprise/pages/BusinessVerificationPage'
import MyProductsPage from '@/features/marche/pages/MyProductsPage'
import CreateProductPage from '@/features/marche/pages/CreateProductPage'
import EditProductPage from '@/features/marche/pages/EditProductPage'
import PlansPage from '@/features/abonnements/pages/PlansPage'
import MySubscriptionPage from '@/features/abonnements/pages/MySubscriptionPage'
import SubscriptionDetailsPage from '@/features/abonnements/pages/SubscriptionDetailsPage'
import SubscriptionHistoryPage from '@/features/abonnements/pages/SubscriptionHistoryPage'
import PaymentPage from '@/features/paiements/pages/PaymentPage'
import PaymentDetailsPage from '@/features/paiements/pages/PaymentDetailsPage'
import PaymentHistoryPage from '@/features/paiements/pages/PaymentHistoryPage'
import RefundDetailsPage from '@/features/paiements/pages/RefundDetailsPage'
import OpportunitiesListPage from '@/features/opportunites/pages/OpportunitiesListPage'
import CreateOpportunityPage from '@/features/opportunites/pages/CreateOpportunityPage'
import MyPublishedOpportunitiesPage from '@/features/opportunites/pages/MyPublishedOpportunitiesPage'
import TendersListPage from '@/features/appels-offres/pages/TendersListPage'
import StatisticsDashboardPage from '@/features/statistiques/pages/StatisticsDashboardPage'

export const businessRoutes: RouteObject[] = [
  { element: <ProtectedRoute />, children: [{ element: <RoleGuard roles={[ROLES.BUSINESS]} />, children: [{ element: <BusinessLayout />, children: [
    { path: ROUTES.business.dashboard, element: <BusinessDashboardPage /> },
    { path: ROUTES.business.profile, element: <BusinessProfilePage /> },
    { path: ROUTES.business.edit, element: <EditBusinessPage /> },
    { path: ROUTES.business.activities, element: <BusinessActivitiesPage /> },
    { path: ROUTES.business.specialties, element: <BusinessSpecialtiesPage /> },
    { path: ROUTES.business.locations, element: <BusinessLocationsPage /> },
    { path: ROUTES.business.verification, element: <BusinessVerificationPage /> },
    { path: ROUTES.marche.myProducts, element: <MyProductsPage /> },
    { path: ROUTES.marche.create, element: <CreateProductPage /> },
    { path: ROUTES.marche.edit, element: <EditProductPage /> },
    { path: ROUTES.abonnements.plans, element: <PlansPage /> },
    { path: ROUTES.abonnements.my, element: <MySubscriptionPage /> },
    { path: ROUTES.abonnements.details, element: <SubscriptionDetailsPage /> },
    { path: ROUTES.abonnements.history, element: <SubscriptionHistoryPage /> },
    { path: ROUTES.paiements.pay, element: <PaymentPage /> },
    { path: ROUTES.paiements.details, element: <PaymentDetailsPage /> },
    { path: ROUTES.paiements.history, element: <PaymentHistoryPage /> },
    { path: ROUTES.paiements.refund, element: <RefundDetailsPage /> },
    { path: ROUTES.opportunites.list, element: <OpportunitiesListPage /> },
    { path: ROUTES.opportunites.create, element: <CreateOpportunityPage /> },
    { path: ROUTES.opportunites.mine, element: <MyPublishedOpportunitiesPage /> },
    { path: ROUTES.appelsOffres.list, element: <TendersListPage /> },
    { path: ROUTES.statistiques.dashboard, element: <StatisticsDashboardPage /> },
  ]}]}]},
]
