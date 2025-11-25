import { createBrowserRouter } from 'react-router-dom';
import { AuthGuard } from '@/features/auth/components/AuthGuard';
import { MainLayout } from '@/layouts/MainLayout';
import { HomePage } from '@/pages/HomePage';
import { LoginPage } from '@/pages/LoginPage';
import { DashboardPage } from '@/pages/DashboardPage';
import { MapPage } from '@/pages/MapPage';
import { FleetPage } from '@/pages/FleetPage';
import { IncidentsPage } from '@/pages/IncidentsPage';
import { NotFoundPage } from '@/pages/NotFoundPage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <HomePage />
  },
  {
    path: '/login',
    element: <LoginPage />
  },
  {
    path: '/',
    element: (
      <AuthGuard>
        <MainLayout />
      </AuthGuard>
    ),
    children: [
      {
        path: 'dashboard',
        element: <DashboardPage />
      },
      {
        path: 'map',
        element: <MapPage />
      },
      {
        path: 'fleet',
        element: <FleetPage />
      },
      {
        path: 'incidents',
        element: <IncidentsPage />
      }
    ]
  },
  {
    path: '*',
    element: <NotFoundPage />
  }
]);

export default router;
