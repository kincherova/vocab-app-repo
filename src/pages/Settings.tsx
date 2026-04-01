import { Bell, Globe, Moon, User, LogOut } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';

export function Settings() {
  const { profile, signOut } = useAuth();
  const { t } = useLanguage();
  return (
    <div className="max-w-3xl mx-auto px-4 py-12 bg-charcoal min-h-screen">
      <div className="mb-10">
        <h1 className="text-5xl font-serif font-semibold text-parchment-100 mb-3 tracking-tight">{t.settings.title}</h1>
        <p className="text-parchment-300 font-sans leading-relaxed">{t.language === 'es' ? 'Administra tus preferencias de aprendizaje' : 'Manage your learning preferences'}</p>
      </div>

      <div className="space-y-6">
        <div className="bg-sepia rounded-sm border border-gold/20 p-6 shadow-lg hover:shadow-xl transition-shadow">
          <div className="flex items-start space-x-4">
            <div className="bg-gradient-to-br from-gold-antique to-gold p-3 rounded-sm shadow-lg">
              <User className="w-6 h-6 text-charcoal-dark" strokeWidth={1.5} />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-serif font-semibold text-parchment-100 mb-1">
                {t.language === 'es' ? 'Perfil' : 'Profile'}
              </h3>
              <p className="text-parchment-300 font-sans mb-2">
                {profile?.name}
              </p>
              <p className="text-parchment-400 font-sans text-sm mb-4">
                {profile?.email}
              </p>
              <button
                onClick={() => signOut()}
                className="text-sm text-gold font-sans font-semibold hover:text-gold-light transition-colors flex items-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                {t.settings.signOut}
              </button>
            </div>
          </div>
        </div>

        <div className="bg-sepia rounded-sm border border-gold/20 p-6 shadow-lg hover:shadow-xl transition-shadow">
          <div className="flex items-start space-x-4">
            <div className="bg-gradient-to-br from-parchment-600 to-parchment-700 p-3 rounded-sm shadow-lg">
              <Bell className="w-6 h-6 text-parchment-50" strokeWidth={1.5} />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-serif font-semibold text-parchment-100 mb-1">
                Notifications
              </h3>
              <p className="text-parchment-300 font-sans mb-4">
                Get reminded to practice daily
              </p>
              <div className="space-y-3">
                <label className="flex items-center justify-between">
                  <span className="text-sm font-sans text-parchment-300">Daily reminders</span>
                  <input
                    type="checkbox"
                    className="w-4 h-4 text-gold accent-gold rounded focus:ring-gold"
                    defaultChecked
                  />
                </label>
                <label className="flex items-center justify-between">
                  <span className="text-sm font-sans text-parchment-300">Review alerts</span>
                  <input
                    type="checkbox"
                    className="w-4 h-4 text-gold accent-gold rounded focus:ring-gold"
                  />
                </label>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-sepia rounded-sm border border-gold/20 p-6 shadow-lg hover:shadow-xl transition-shadow">
          <div className="flex items-start space-x-4">
            <div className="bg-gradient-to-br from-gold-dark to-gold-antique p-3 rounded-sm shadow-lg">
              <Globe className="w-6 h-6 text-charcoal-dark" strokeWidth={1.5} />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-serif font-semibold text-parchment-100 mb-1">
                Language
              </h3>
              <p className="text-parchment-300 font-sans mb-4">
                Choose your preferred language
              </p>
              <select className="w-full px-4 py-2 border border-gold/20 rounded-sm focus:outline-none focus:ring-1 focus:ring-gold focus:border-gold bg-charcoal-light text-parchment-100 font-sans">
                <option>English</option>
                <option>Spanish</option>
                <option>French</option>
                <option>German</option>
              </select>
            </div>
          </div>
        </div>

        <div className="bg-sepia rounded-sm border border-gold/20 p-6 shadow-lg hover:shadow-xl transition-shadow">
          <div className="flex items-start space-x-4">
            <div className="bg-gradient-to-br from-parchment-700 to-parchment-800 p-3 rounded-sm shadow-lg">
              <Moon className="w-6 h-6 text-parchment-50" strokeWidth={1.5} />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-serif font-semibold text-parchment-100 mb-1">
                Appearance
              </h3>
              <p className="text-parchment-300 font-sans mb-4">
                Customize how the app looks
              </p>
              <select className="w-full px-4 py-2 border border-gold/20 rounded-sm focus:outline-none focus:ring-1 focus:ring-gold focus:border-gold bg-charcoal-light text-parchment-100 font-sans">
                <option>Light</option>
                <option>Dark</option>
                <option>System</option>
              </select>
            </div>
          </div>
        </div>

        <div className="bg-sepia rounded-sm border border-gold/30 p-6 shadow-xl">
          <h3 className="text-xl font-serif font-semibold text-parchment-100 mb-4">
            Learning Goals
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-sans font-medium text-parchment-300 mb-2">
                Daily phrase goal
              </label>
              <select className="w-full px-4 py-2 border border-gold/20 rounded-sm focus:outline-none focus:ring-1 focus:ring-gold focus:border-gold bg-charcoal-light text-parchment-100 font-sans">
                <option>3 phrases per day</option>
                <option selected>5 phrases per day</option>
                <option>7 phrases per day</option>
                <option>10 phrases per day</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-sans font-medium text-parchment-300 mb-2">
                Difficulty level
              </label>
              <select className="w-full px-4 py-2 border border-gold/20 rounded-sm focus:outline-none focus:ring-1 focus:ring-gold focus:border-gold bg-charcoal-light text-parchment-100 font-sans">
                <option>Beginner</option>
                <option selected>Mixed</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
