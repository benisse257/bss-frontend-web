import { Outlet } from 'react-router-dom';
import { Navbar } from '@/components/navigation/Navbar/Navbar';
import { Footer } from '@/components/navigation/Footer/Footer';
export function PublicLayout() { return (<><Navbar /><main><Outlet /></main><Footer /></>); }
