import { Suspense, lazy } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import { JourneyProvider } from './contexts/JourneyContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import AppContent from './AppContent'; // We will move the main logic to a new file

const PageLoader = () => (
    <div className="w-full h-screen flex items-center justify-center">
        <p>...تحميل واصل</p>
    </div>
);

export default function App() {
  return (
    <Suspense fallback={<PageLoader />}>
      <ErrorBoundary>
        <AuthProvider>
          <JourneyProvider>  {/* The new JourneyProvider wraps the app */}
            <AppContent />
          </JourneyProvider>
        </AuthProvider>
      </ErrorBoundary>
    </Suspense>
  );
}
