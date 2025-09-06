import { useState } from 'react';
import { AuthForm } from './components/AuthForm';
import { Dashboard } from './components/Dashboard';
import { HomeChefLandingSimple } from './components/HomeChefLandingSimple';

type AppView = 'landing' | 'auth' | 'dashboard';

export default function App() {
  const [partner, setPartner] = useState(null);
  const [currentView, setCurrentView] = useState<AppView>('landing');

  const handleLogin = (partnerData: any) => {
    setPartner(partnerData);
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    setPartner(null);
    setCurrentView('landing');
  };

  const handleShowAuth = () => {
    setCurrentView('auth');
  };

  const handleBackToLanding = () => {
    setCurrentView('landing');
  };

  return (
    <div className="min-h-screen">
      {currentView === 'landing' && (
        <HomeChefLandingSimple
          onLogin={handleShowAuth}
          onRegister={handleShowAuth}
        />
      )}

      {currentView === 'auth' && (
        <div className="min-h-screen bg-gradient-to-br from-orange-400 to-red-400 flex items-center justify-center">
          <div className="bg-white rounded-2xl p-8 shadow-2xl max-w-md w-full mx-4">
            <div className="text-center mb-6">
              <button
                onClick={handleBackToLanding}
                className="text-orange-600 hover:text-orange-700 mb-4 inline-flex items-center"
              >
                ← Back to Home
              </button>
            </div>
            <AuthForm onLogin={handleLogin} />
          </div>
        </div>
      )}

      {currentView === 'dashboard' && partner && (
        <Dashboard partner={partner} onLogout={handleLogout} />
      )}
    </div>
  );
}
