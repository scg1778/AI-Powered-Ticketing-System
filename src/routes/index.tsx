import { lazy } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';

const MainLayout = lazy(() => import('../layouts/MainLayout'));
const AgentWorkspace = lazy(() => import('../pages/agent-workspace'));
const KnowledgeBase = lazy(() => import('../pages/knowledge-base'));
const AnalyticsDashboard = lazy(() => import('../pages/analytics-dashboard'));
const SystemConfig = lazy(() => import('../pages/system-config'));
const QualityControl = lazy(() => import('../pages/quality-control'));

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Navigate to="/agent-workspace" replace />,
      },
      {
        path: 'agent-workspace',
        element: <AgentWorkspace />,
      },
      {
        path: 'knowledge-base',
        element: <KnowledgeBase />,
      },
      {
        path: 'analytics-dashboard',
        element: <AnalyticsDashboard />,
      },
      {
        path: 'system-config',
        element: <SystemConfig />,
      },
      {
        path: 'quality-control',
        element: <QualityControl />,
      },
    ],
  },
]);