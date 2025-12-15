import { lazy, Suspense } from 'react';
import { useAuth } from './contexts/AuthContext';
import { useJourney } from './contexts/JourneyContext';
import { AnimatePresence, motion } from 'framer-motion';
import { Logo } from './components/Logo';

// --- Lazy-Loaded Views ---
const LandingPage = lazy(() => import('./views/LandingPage'));
const AuthPage = lazy(() => import('./views/AuthPage'));
const PlannerView = lazy(() => import('./views/PlannerView'));
const LiveTripView = lazy(() => import('./views/LiveTripView'));

const Loader = () => (
    <div className="w-full h-screen flex flex-col items-center justify-center bg-gray-900 text-white">
        <div className="w-48 h-48">
            <Logo animated={true} />
        </div>
        <p className="mt-4 text-lg">...جاري تحميل واصل</p>
    </div>
);

export default function AppContent() {
  const { user, loading } = useAuth();
  const { status, activeTripId } = useJourney();
  const [showAuth, setShowAuth] = useState(false);

  if (loading) {
    return <Loader />;
  }

  let view;
  if (!user) {
    if (showAuth) {
        view = <AuthPage onBack={() => setShowAuth(false)} onSuccess={() => { /* Handled by AuthProvider */ }} />;
    } else {
        view = <LandingPage onNavigate={() => setShowAuth(true)} />;
    }
  } else {
    switch (status) {
      case 'trip_live':
        view = <LiveTripView tripId={activeTripId} />;
        break;
      default:
        view = <PlannerView />;
        break;
    }
  }

  return (
    <Suspense fallback={<Loader />}>
        <AnimatePresence mode="wait">
        <motion.div 
            key={status + (showAuth ? '_auth' : '')} // Unique key for smooth transitions
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
        >
            {view}
        </motion.div>
        </AnimatePresence>
    </Suspense>
  );
}
