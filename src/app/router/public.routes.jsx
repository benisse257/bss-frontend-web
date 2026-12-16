import { PublicLayout } from '@/layouts/PublicLayout/PublicLayout';
import { AuthLayout } from '@/layouts/AuthLayout/AuthLayout';
import { GuestRoute } from '@/guards/GuestRoute';
import { ROUTES } from './routePaths';
import HomePage from '@/features/home/pages/HomePage';
import LoginPage from '@/features/auth/pages/LoginPage';
import CitizenRegisterPage from '@/features/auth/pages/CitizenRegisterPage';
import BusinessRegisterPage from '@/features/auth/pages/BusinessRegisterPage';
import ForgotPasswordPage from '@/features/auth/pages/ForgotPasswordPage';
import ResetPasswordPage from '@/features/auth/pages/ResetPasswordPage';
import AccessDeniedPage from '@/features/auth/pages/AccessDeniedPage';
import RegisterChoicePage from '@/features/auth/pages/RegisterChoicePage';
import PublicAdminRegisterPage from '@/features/auth/pages/PublicAdminRegisterPage';
import ServicesListPage from '@/features/services-publics/pages/ServicesListPage';
import ServiceDetailsPage from '@/features/services-publics/pages/ServiceDetailsPage';
import ServiceCategoriesPage from '@/features/services-publics/pages/ServiceCategoriesPage';
import ProceduresListPage from '@/features/procedures/pages/ProceduresListPage';
import ProcedureDetailsPage from '@/features/procedures/pages/ProcedureDetailsPage';
import ProcedureStepsPage from '@/features/procedures/pages/ProcedureStepsPage';
import MarketHomePage from '@/features/marche/pages/MarketHomePage';
import ProductsListPage from '@/features/marche/pages/ProductsListPage';
import ProductDetailsPage from '@/features/marche/pages/ProductDetailsPage';
import OpportunitiesListPage from '@/features/opportunites/pages/OpportunitiesListPage';
import OpportunityDetailsPage from '@/features/opportunites/pages/OpportunityDetailsPage';
import TendersListPage from '@/features/appels-offres/pages/TendersListPage';
import TenderDetailsPage from '@/features/appels-offres/pages/TenderDetailsPage';
import InstitutionsListPage from '@/features/institution/pages/InstitutionsListPage';
import InstitutionDetailsPage from '@/features/institution/pages/InstitutionDetailsPage';
import MapSearchPage from '@/features/geolocalisation/pages/MapSearchPage';
import NearbyServicesPage from '@/features/geolocalisation/pages/NearbyServicesPage';
export const publicRoutes = [
    { element: <PublicLayout />, children: [
            { path: ROUTES.home, element: <HomePage /> },
            { path: ROUTES.servicesPublics.list, element: <ServicesListPage /> },
            { path: ROUTES.servicesPublics.details, element: <ServiceDetailsPage /> },
            { path: ROUTES.servicesPublics.categories, element: <ServiceCategoriesPage /> },
            { path: ROUTES.procedures.list, element: <ProceduresListPage /> },
            { path: ROUTES.procedures.details, element: <ProcedureDetailsPage /> },
            { path: ROUTES.procedures.steps, element: <ProcedureStepsPage /> },
            { path: ROUTES.marche.home, element: <MarketHomePage /> },
            { path: ROUTES.marche.list, element: <ProductsListPage /> },
            { path: ROUTES.marche.details, element: <ProductDetailsPage /> },
            { path: ROUTES.opportunites.list, element: <OpportunitiesListPage /> },
            { path: ROUTES.opportunites.details, element: <OpportunityDetailsPage /> },
            { path: ROUTES.appelsOffres.list, element: <TendersListPage /> },
            { path: ROUTES.appelsOffres.details, element: <TenderDetailsPage /> },
            { path: ROUTES.institution.list, element: <InstitutionsListPage /> },
            { path: ROUTES.institution.details, element: <InstitutionDetailsPage /> },
            { path: ROUTES.geolocalisation.map, element: <MapSearchPage /> },
            { path: ROUTES.geolocalisation.nearby, element: <NearbyServicesPage /> },
            { path: ROUTES.accessDenied, element: <AccessDeniedPage /> },
        ] },
    { element: <GuestRoute />, children: [{ element: <AuthLayout />, children: [
                    { path: ROUTES.login, element: <LoginPage /> },
                    { path: ROUTES.register, element: <RegisterChoicePage /> },
                    { path: ROUTES.registerPublicAdmin, element: <PublicAdminRegisterPage /> },
                    { path: ROUTES.registerCitizen, element: <CitizenRegisterPage /> },
                    { path: ROUTES.registerBusiness, element: <BusinessRegisterPage /> },
                    { path: ROUTES.forgotPassword, element: <ForgotPasswordPage /> },
                    { path: ROUTES.resetPassword, element: <ResetPasswordPage /> },
                ] }] },
];
