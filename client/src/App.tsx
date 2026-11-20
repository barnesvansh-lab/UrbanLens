import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { Navigation } from './components/layout/Navigation';
import { LoadingSpinner } from './components/ui/LoadingSpinner';

const Login = lazy(() => import('./pages/Login').then(m => ({ default: m.Login })));
const Overview = lazy(() => import('./pages/Overview').then(m => ({ default: m.Overview })));
const MarketTrends = lazy(() => import('./pages/MarketTrends').then(m => ({ default: m.MarketTrends })));
const Forecasting = lazy(() => import('./pages/Forecasting').then(m => ({ default: m.Forecasting })));
const NeighborhoodIntelligence = lazy(() => import('./pages/NeighborhoodIntelligence').then(m => ({ default: m.NeighborhoodIntelligence })));
const NeighborhoodComparison = lazy(() => import('./pages/NeighborhoodComparison').then(m => ({ default: m.NeighborhoodComparison })));
const UrbanTransformation = lazy(() => import('./pages/UrbanTransformation').then(m => ({ default: m.UrbanTransformation })));
const Affordability = lazy(() => import('./pages/Affordability').then(m => ({ default: m.Affordability })));
const DataSources = lazy(() => import('./pages/DataSources').then(m => ({ default: m.DataSources })));
const Methodology = lazy(() => import('./pages/Methodology').then(m => ({ default: m.Methodology })));

/** Layout wrapper that shows Navigation + Footer on all pages except /login */
const AppLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const isLoginPage = location.pathname === '/login';

  if (isLoginPage) {
    // Login page renders its own full-screen layout — no nav/footer
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-ivory font-sans text-charcoal antialiased flex flex-col">
      {/* Editorial Top Navigation */}
      <Navigation />

      {/* Main Content */}
      <main className="flex-1 w-full">{children}</main>

      {/* Minimal Editorial Footer */}
      <footer className="border-t border-stone bg-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="font-serif font-semibold text-forest text-sm">UrbanLens</span>
              <span className="text-sage text-xs">© {new Date().getFullYear()}</span>
            </div>
            <p className="text-xs text-sage text-center sm:text-right max-w-md leading-relaxed">
              Urban Intelligence Atlas · RBI HPI & OSM data integrated with documented synthetic test demarcation
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppLayout>
          <Suspense fallback={<LoadingSpinner size="lg" label="Loading module..." className="min-h-[50vh]" />}>
            <Routes>
              {/* Public route */}
              <Route path="/login" element={<Login />} />

              {/* Protected routes */}
              <Route path="/" element={<ProtectedRoute><Overview /></ProtectedRoute>} />
              <Route path="/market-trends" element={<ProtectedRoute><MarketTrends /></ProtectedRoute>} />
              <Route path="/forecasting" element={<ProtectedRoute><Forecasting /></ProtectedRoute>} />
              <Route path="/neighborhood" element={<ProtectedRoute><NeighborhoodIntelligence /></ProtectedRoute>} />
              <Route path="/neighborhoods" element={<ProtectedRoute><NeighborhoodIntelligence /></ProtectedRoute>} />
              <Route path="/neighborhood/compare" element={<ProtectedRoute><NeighborhoodComparison /></ProtectedRoute>} />
              <Route path="/neighborhoods/compare" element={<ProtectedRoute><NeighborhoodComparison /></ProtectedRoute>} />
              <Route path="/transformation" element={<ProtectedRoute><UrbanTransformation /></ProtectedRoute>} />
              <Route path="/urban-transformation" element={<ProtectedRoute><UrbanTransformation /></ProtectedRoute>} />
              <Route path="/affordability" element={<ProtectedRoute><Affordability /></ProtectedRoute>} />
              <Route path="/data-sources" element={<ProtectedRoute><DataSources /></ProtectedRoute>} />
              <Route path="/methodology" element={<ProtectedRoute><Methodology /></ProtectedRoute>} />

              {/* Fallback route */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </AppLayout>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;
