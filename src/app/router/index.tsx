import { createBrowserRouter } from 'react-router-dom';
import { RootLayout } from '../layouts/RootLayout';
import { LandingPage } from '../../pages/LandingPage';
import { ProductsPage } from '../../pages/ProductsPage';
import LoginPage from '../../pages/LoginPage';
import DashboardPage from '../../pages/DashboardPage';
import NotFoundPage from '../../pages/NotFoundPage';
import InterviewAnalyzerDashboard from '../../modules/InterviewAnalyzer/pages/InterviewAnalyzerDashboard';
import ResumeIntelligenceDashboard from '../../modules/ResumeIntelligence/pages/ResumeIntelligenceDashboard';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { path: '/', element: <LandingPage /> },
      { path: '/products', element: <ProductsPage /> },
      { path: '/login', element: <LoginPage /> },
      { path: '/dashboard', element: <DashboardPage /> },
      { path: '/interview-analyzer', element: <InterviewAnalyzerDashboard /> },
      { path: '/resume-intelligence', element: <ResumeIntelligenceDashboard /> },
      { path: '*', element: <NotFoundPage /> }
    ]
  }
]);