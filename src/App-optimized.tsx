import { useState, useEffect, Suspense, lazy } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { Toaster } from './components/ui/sonner';

// Lazy load components for better performance
const LandingPage = lazy(() => import('./components/LandingPage'));
const AuthPage = lazy(() => import('./components/AuthPage'));
const Dashboard = lazy(() => import('./components/Dashboard'));
const FindRide = lazy(() => import('./components/FindRide'));
const OfferRide = lazy(() => import('./components/OfferRide'));
const PackageDelivery = lazy(() => import('./components/PackageDelivery'));
const RevenueOptimizer = lazy(() => import('./components/RevenueOptimizer'));

// Simple loading component
const Loading = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
  </div>
);

// Simplified sidebar
const Sidebar = ({ currentPage, onNavigate }: any) => (
  <div className="w-64 bg-white border-r h-screen p-4">
    <h1 className="text-xl font-bold mb-6">Wassel</h1>
    {[
      { id: 'dashboard', label: 'Dashboard' },
      { id: 'revenue-optimizer', label: 'Revenue Optimizer' },
      { id: 'find-ride', label: 'Find Ride' },
      { id: 'offer-ride', label: 'Offer Ride' },
      { id: 'package-delivery', label: 'Package Delivery' },
    ].map(item => (
      <button
        key={item.id}
        onClick={() => onNavigate(item.id)}
        className={`w-full text-left p-3 rounded mb-2 ${
          currentPage === item.id ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100'
        }`}
      >
        {item.label}
      </button>
    ))}
  </div>
);

function AppContent() {
  const { user, loading } = useAuth();
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [showAuth, setShowAuth] = useState(false);

  if (loading) return <Loading />;

  if (!user && !showAuth) {
    return <LandingPage onGetStarted={() => setShowAuth(true)} />;
  }

  if (!user && showAuth) {
    return <AuthPage onSuccess={() => setShowAuth(false)} onBack={() => setShowAuth(false)} />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard': return <Dashboard onNavigate={setCurrentPage} />;
      case 'revenue-optimizer': return <RevenueOptimizer />;
      case 'find-ride': return <FindRide />;
      case 'offer-ride': return <OfferRide />;
      case 'package-delivery': return <PackageDelivery />;
      default: return <Dashboard onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar currentPage={currentPage} onNavigate={setCurrentPage} />
      <main className="flex-1 overflow-auto p-6">
        <Suspense fallback={<Loading />}>
          {renderPage()}
        </Suspense>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <AppContent />
        <Toaster />
      </AuthProvider>
    </ErrorBoundary>
  );
}