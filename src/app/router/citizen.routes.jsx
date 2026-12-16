import { ProtectedRoute } from '@/guards/ProtectedRoute';
import { RoleGuard } from '@/guards/RoleGuard';
import { CitizenLayout } from '@/layouts/CitizenLayout/CitizenLayout';
import { ROLES } from '@/config/permissionsConfig';
import { ROUTES } from './routePaths';
import CitizenDashboardPage from '@/features/citoyen/pages/CitizenDashboardPage';
import CitizenProfilePage from '@/features/citoyen/pages/CitizenProfilePage';
import EditCitizenProfilePage from '@/features/citoyen/pages/EditCitizenProfilePage';
import CitizenSettingsPage from '@/features/citoyen/pages/CitizenSettingsPage';
import MyRequestsPage from '@/features/demandes-administratives/pages/MyRequestsPage';
import CreateRequestPage from '@/features/demandes-administratives/pages/CreateRequestPage';
import RequestDetailsPage from '@/features/demandes-administratives/pages/RequestDetailsPage';
import MyApplicationsPage from '@/features/candidatures/pages/MyApplicationsPage';
import ApplicationDetailsPage from '@/features/candidatures/pages/ApplicationDetailsPage';
import ApplicationTrackingPage from '@/features/candidatures/pages/ApplicationTrackingPage';
import RecommendationsPage from '@/features/recommandations/pages/RecommendationsPage';
import MyProductsPage from '@/features/marche/pages/MyProductsPage';
import MyFavoritesPage from '@/features/marche/pages/MyFavoritesPage';
import CreateProductPage from '@/features/marche/pages/CreateProductPage';
import MyTicketsPage from '@/features/assistance/pages/MyTicketsPage';
import CreateTicketPage from '@/features/assistance/pages/CreateTicketPage';
import TicketDetailsPage from '@/features/assistance/pages/TicketDetailsPage';
import NotificationsPage from '@/features/notifications/pages/NotificationsPage';
import ConversationsPage from '@/features/messagerie/pages/ConversationsPage';
import ConversationDetailsPage from '@/features/messagerie/pages/ConversationDetailsPage';
import ProfessionalProfilePage from '@/features/profil-professionnel/pages/ProfessionalProfilePage';
export const citizenRoutes = [
    { element: <ProtectedRoute />, children: [{ element: <RoleGuard roles={[ROLES.CITIZEN]}/>, children: [{ element: <CitizenLayout />, children: [
                            { path: ROUTES.citizen.dashboard, element: <CitizenDashboardPage /> },
                            { path: ROUTES.citizen.profile, element: <CitizenProfilePage /> },
                            { path: ROUTES.citizen.edit, element: <EditCitizenProfilePage /> },
                            { path: ROUTES.citizen.settings, element: <CitizenSettingsPage /> },
                            { path: ROUTES.demandes.list, element: <MyRequestsPage /> },
                            { path: ROUTES.demandes.create, element: <CreateRequestPage /> },
                            { path: ROUTES.demandes.details, element: <RequestDetailsPage /> },
                            { path: ROUTES.candidatures.list, element: <MyApplicationsPage /> },
                            { path: ROUTES.candidatures.details, element: <ApplicationDetailsPage /> },
                            { path: ROUTES.candidatures.tracking, element: <ApplicationTrackingPage /> },
                            { path: ROUTES.recommandations.list, element: <RecommendationsPage /> },
                            { path: ROUTES.marche.myProducts, element: <MyProductsPage /> },
                            { path: ROUTES.marche.create, element: <CreateProductPage /> },
                            { path: ROUTES.marche.favorites, element: <MyFavoritesPage /> },
                            { path: ROUTES.assistance.list, element: <MyTicketsPage /> },
                            { path: ROUTES.assistance.create, element: <CreateTicketPage /> },
                            { path: ROUTES.assistance.details, element: <TicketDetailsPage /> },
                            { path: ROUTES.notifications.list, element: <NotificationsPage /> },
                            { path: ROUTES.messagerie.list, element: <ConversationsPage /> },
                            { path: ROUTES.messagerie.details, element: <ConversationDetailsPage /> },
                            { path: ROUTES.profilProfessionnel.root, element: <ProfessionalProfilePage /> },
                        ] }] }] },
];
