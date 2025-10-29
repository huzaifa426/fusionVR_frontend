import { useState } from 'react';
import { LandingPage } from './components/LandingPage';
import { LoginPage } from './components/LoginPage';
import { ModeSelection } from './components/ModeSelection';
import { AnalyticsDashboard } from './components/AnalyticsDashboard';

type Page = 'landing' | 'login' | 'modes' | 'analytics';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');

  return (
    <div className="size-full dark">
      {currentPage === 'landing' && (
        <LandingPage
          onGetStarted={() => setCurrentPage('login')}
          onSignIn={() => setCurrentPage('login')}
        />
      )}
      {currentPage === 'login' && (
        <LoginPage onLogin={() => setCurrentPage('modes')} />
      )}
      {currentPage === 'modes' && (
        <ModeSelection
          onSelectMode={(mode) => {
            // In a real app, you might navigate to specific mode pages
            // For now, we'll show the analytics dashboard
            setCurrentPage('analytics');
          }}
          onLogout={() => setCurrentPage('landing')}
        />
      )}
      {currentPage === 'analytics' && (
        <AnalyticsDashboard onBack={() => setCurrentPage('modes')} />
      )}
    </div>
  );
}