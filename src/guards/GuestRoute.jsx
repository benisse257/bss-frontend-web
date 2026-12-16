import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { ROUTES } from '@/app/router/routePaths';
export function GuestRoute() {
    const { isAuthenticated } = useAuth();
    if (isAuthenticated)
        return <Navigate to={ROUTES.home} replace/>;
    return <Outlet />;
}
