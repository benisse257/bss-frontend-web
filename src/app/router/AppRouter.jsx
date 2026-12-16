import { useRoutes } from 'react-router-dom';
import { publicRoutes } from './public.routes';
import { citizenRoutes } from './citizen.routes';
import { businessRoutes } from './business.routes';
import { publicAdminRoutes } from './public-admin.routes';
import { superAdminRoutes } from './super-admin.routes';
export function AppRouter() {
    return useRoutes([...publicRoutes, ...citizenRoutes, ...businessRoutes, ...publicAdminRoutes, ...superAdminRoutes, { path: '*', element: <div className='page'><h1>Page introuvable</h1></div> }]);
}
