import { useState } from 'react';
import { LogIn, UserPlus } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';

export function AuthForm() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signUp, signIn } = useAuth();
  const { t } = useLanguage();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');

    if (password.length !== 6 || !/^\d+$/.test(password)) {
      setError('Password must be exactly 6 digits');
      return;
    }

    if (isSignUp && !name.trim()) {
      setError('Name is required');
      return;
    }

    setLoading(true);

    const result = isSignUp
      ? await signUp(name, email, password)
      : await signIn(email, password);

    if (result.error) {
      setError(result.error);
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-charcoal flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-serif font-semibold text-parchment-100 mb-3 tracking-tight">
            Give me 5
          </h1>
          <p className="text-parchment-300 font-sans leading-relaxed">
            {isSignUp ? t.auth.createAccount : t.auth.welcomeBack}
          </p>
        </div>

        <div className="bg-sepia rounded-sm border border-gold/20 p-8 shadow-xl">
          <div className="flex mb-6 border-b border-gold/20">
            <button
              onClick={() => setIsSignUp(false)}
              className={`flex-1 pb-3 font-sans font-semibold transition-colors ${
                !isSignUp
                  ? 'text-gold border-b-2 border-gold'
                  : 'text-parchment-400 hover:text-parchment-300'
              }`}
            >
              {t.auth.signIn}
            </button>
            <button
              onClick={() => setIsSignUp(true)}
              className={`flex-1 pb-3 font-sans font-semibold transition-colors ${
                isSignUp
                  ? 'text-gold border-b-2 border-gold'
                  : 'text-parchment-400 hover:text-parchment-300'
              }`}
            >
              {t.auth.signUp}
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {isSignUp && (
              <div>
                <label className="block text-sm font-sans font-semibold text-parchment-200 mb-2">
                  Nombre
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 border border-gold/20 rounded-sm focus:outline-none focus:ring-1 focus:ring-gold focus:border-gold bg-charcoal-light text-parchment-100 font-sans"
                  required
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-sans font-semibold text-parchment-200 mb-2">
                {t.auth.email}
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-gold/20 rounded-sm focus:outline-none focus:ring-1 focus:ring-gold focus:border-gold bg-charcoal-light text-parchment-100 font-sans"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-sans font-semibold text-parchment-200 mb-2">
                {t.auth.password}
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value.slice(0, 6))}
                maxLength={6}
                pattern="\d{6}"
                className="w-full px-4 py-3 border border-gold/20 rounded-sm focus:outline-none focus:ring-1 focus:ring-gold focus:border-gold bg-charcoal-light text-parchment-100 font-sans text-2xl tracking-widest"
                placeholder="••••••"
                required
              />
            </div>

            {error && (
              <div className="bg-red-900/20 border border-red-500/30 rounded-sm p-3">
                <p className="text-red-400 text-sm font-sans">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gold hover:bg-gold-light text-charcoal font-sans font-bold py-3 px-6 rounded-sm transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                isSignUp ? t.auth.signingUp : t.auth.signingIn
              ) : isSignUp ? (
                <>
                  <UserPlus className="w-5 h-5" />
                  {t.auth.signUp}
                </>
              ) : (
                <>
                  <LogIn className="w-5 h-5" />
                  {t.auth.signIn}
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
