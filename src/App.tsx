import { useState } from 'react';
import { Navigation } from './components/Navigation';
import { AuthForm } from './components/AuthForm';
import { Home } from './pages/Home';
import { TodaysLesson } from './pages/TodaysLesson';
import { PhraseBank } from './pages/PhraseBank';
import { Settings } from './pages/Settings';
import Admin from './pages/Admin';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { LessonProvider } from './contexts/LessonContext';
import { LanguageProvider } from './contexts/LanguageContext';
import type { Page } from './types';

function AppContent() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [homeRefreshKey, setHomeRefreshKey] = useState(0);
  const { user, loading } = useAuth();

  const handleNavigate = (page: Page) => {
    if (page === 'home') {
      setHomeRefreshKey(prev => prev + 1);
    }
    setCurrentPage(page);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-charcoal flex items-center justify-center">
        <div className="text-parchment-300 font-sans">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return <AuthForm />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home key={homeRefreshKey} onNavigate={handleNavigate} />;
      case 'lesson':
        return <TodaysLesson />;
      case 'bank':
        return <PhraseBank />;
      case 'settings':
        return <Settings />;
      case 'admin':
        return <Admin />;
      default:
        return <Home key={homeRefreshKey} onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-charcoal">
      <Navigation currentPage={currentPage} onPageChange={handleNavigate} />
      <main>{renderPage()}</main>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <LanguageProvider>
        <LessonProvider>
          <AppContent />
        </LessonProvider>
      </LanguageProvider>
    </AuthProvider>
  );
}

export default App;
