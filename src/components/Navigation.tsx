import { BookOpen, Library, LogOut, LogIn, Shield } from 'lucide-react';
import type { Page } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';

interface NavigationProps {
  currentPage: Page;
  onPageChange: (page: Page) => void;
}

export function Navigation({ currentPage, onPageChange }: NavigationProps) {
  const { language, setLanguage, t } = useLanguage();
  const { user, isAdmin, signOut } = useAuth();
  const isAnonymous = user?.is_anonymous;

  const handleAuthAction = async () => {
    if (isAnonymous) {
      onPageChange('settings');
    } else {
      await signOut();
      onPageChange('home');
    }
  };

  return (
    <nav className="bg-sepia border-b border-gold/20 shadow-lg">
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <button
            onClick={() => onPageChange('home')}
            className="flex items-center space-x-3 hover:opacity-80 transition-all group"
          >
            <div className="bg-gradient-to-br from-gold-antique to-gold p-2.5 rounded-sm shadow-lg group-hover:shadow-xl transition-shadow">
              <BookOpen className="w-5 h-5 text-charcoal-dark" strokeWidth={1.5} />
            </div>
            <span className="text-2xl font-serif font-semibold text-parchment-100 tracking-wide">Give me 5</span>
          </button>

          <div className="flex items-center space-x-2">
            <div className="flex items-center space-x-1 mr-2">
              <button
                onClick={() => setLanguage('en')}
                className={`px-3 py-1.5 rounded-sm text-sm font-medium transition-all ${
                  language === 'en'
                    ? 'bg-gold text-charcoal shadow-md'
                    : 'text-parchment-300 hover:bg-sepia-light hover:text-parchment-100'
                }`}
                title="English"
              >
                EN
              </button>
              <button
                onClick={() => setLanguage('es')}
                className={`px-3 py-1.5 rounded-sm text-sm font-medium transition-all ${
                  language === 'es'
                    ? 'bg-gold text-charcoal shadow-md'
                    : 'text-parchment-300 hover:bg-sepia-light hover:text-parchment-100'
                }`}
                title="Español"
              >
                ES
              </button>
            </div>

            <button
              onClick={() => onPageChange('bank')}
              className={`flex items-center space-x-2 px-5 py-2.5 rounded-sm transition-all font-sans ${
                currentPage === 'bank'
                  ? 'bg-gold text-charcoal shadow-lg'
                  : 'text-parchment-300 hover:bg-sepia-light hover:text-parchment-100'
              }`}
            >
              <Library className="w-4 h-4" strokeWidth={1.5} />
              <span className="text-sm font-medium tracking-wide">{t.nav.phraseBank}</span>
            </button>

            {isAdmin && (
              <button
                onClick={() => onPageChange('admin')}
                className={`flex items-center space-x-2 px-5 py-2.5 rounded-sm transition-all font-sans ${
                  currentPage === 'admin'
                    ? 'bg-gold text-charcoal shadow-lg'
                    : 'text-parchment-300 hover:bg-sepia-light hover:text-parchment-100'
                }`}
              >
                <Shield className="w-4 h-4" strokeWidth={1.5} />
                <span className="text-sm font-medium tracking-wide">Admin</span>
              </button>
            )}

            <button
              onClick={handleAuthAction}
              className="flex items-center space-x-2 px-5 py-2.5 rounded-sm transition-all font-sans text-parchment-300 hover:bg-sepia-light hover:text-parchment-100"
            >
              {isAnonymous ? (
                <>
                  <LogIn className="w-4 h-4" strokeWidth={1.5} />
                  <span className="text-sm font-medium tracking-wide">{language === 'es' ? 'Iniciar Sesión' : 'Sign In'}</span>
                </>
              ) : (
                <>
                  <LogOut className="w-4 h-4" strokeWidth={1.5} />
                  <span className="text-sm font-medium tracking-wide">{language === 'es' ? 'Cerrar Sesión' : 'Sign Out'}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
