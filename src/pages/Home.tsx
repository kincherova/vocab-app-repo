import { useEffect, useState } from 'react';
import { BookOpen, CheckCircle2, Clock, TrendingUp, Timer, Calendar } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { WeeklyRecallTest } from '../components/WeeklyRecallTest';
import { useLanguage } from '../contexts/LanguageContext';
import { useLesson } from '../contexts/LessonContext';
import type { Page, Phrase } from '../types';

interface HomeProps {
  onNavigate: (page: Page) => void;
  key?: string;
}

interface Stats {
  totalPhrases: number;
  masteredPhrases: number;
  learningPhrases: number;
  todaysPhrases: number;
}

export function Home({ onNavigate }: HomeProps) {
  const { t } = useLanguage();
  const { setSelectedPhrases, setCurrentStep, addPhraseToLearn } = useLesson();
  const [stats, setStats] = useState<Stats>({
    totalPhrases: 0,
    masteredPhrases: 0,
    learningPhrases: 0,
    todaysPhrases: 5,
  });
  const [loading, setLoading] = useState(true);
  const [showRecallTest, setShowRecallTest] = useState(false);
  const [todaysPhrases, setTodaysPhrases] = useState<Phrase[] | null>(null);
  const [loadingTodaysLesson, setLoadingTodaysLesson] = useState(false);

  useEffect(() => {
    loadStats();
    loadTodaysLesson();
  }, []);

  async function loadStats() {
    try {
      const { data: phrases } = await supabase.from('phrases').select('id');

      setStats({
        totalPhrases: phrases?.length || 0,
        masteredPhrases: 0,
        learningPhrases: 0,
        todaysPhrases: 5,
      });
    } catch (error) {
      console.error('Error loading stats:', error);
    } finally {
      setLoading(false);
    }
  }

  async function loadTodaysLesson() {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const today = new Date().toISOString().split('T')[0];

      const { data: dailySelection } = await supabase
        .from('daily_lesson_selections')
        .select('phrase_ids, completed')
        .eq('user_id', user.id)
        .eq('lesson_date', today)
        .maybeSingle();

      if (dailySelection && !dailySelection.completed) {
        const { data: phrases } = await supabase
          .from('phrases')
          .select('*')
          .in('id', dailySelection.phrase_ids);

        if (phrases) {
          setTodaysPhrases(phrases as Phrase[]);
        }
      }
    } catch (error) {
      console.error('Error loading today\'s lesson:', error);
    }
  }

  async function startTodaysLesson() {
    if (!todaysPhrases) return;

    setLoadingTodaysLesson(true);
    setSelectedPhrases(todaysPhrases);
    todaysPhrases.forEach(phrase => addPhraseToLearn(phrase));
    setCurrentStep('learning');
    onNavigate('lesson');
  }

  const statCards = [
    {
      icon: BookOpen,
      label: 'Total Phrases',
      value: stats.totalPhrases,
      color: 'text-gold',
      bgColor: 'bg-parchment-50',
      iconBg: 'bg-gradient-to-br from-gold-antique to-gold',
    },
    {
      icon: CheckCircle2,
      label: 'Mastered',
      value: stats.masteredPhrases,
      color: 'text-parchment-700',
      bgColor: 'bg-parchment-50',
      iconBg: 'bg-gradient-to-br from-parchment-600 to-parchment-700',
    },
    {
      icon: Clock,
      label: 'Learning',
      value: stats.learningPhrases,
      color: 'text-gold-dark',
      bgColor: 'bg-parchment-50',
      iconBg: 'bg-gradient-to-br from-gold-dark to-gold-antique',
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-parchment-400 font-sans">{t.common.loading}</div>
      </div>
    );
  }

  const canTakeRecallTest = stats.totalPhrases >= 30;

  return (
    <>
      {showRecallTest && <WeeklyRecallTest onClose={() => setShowRecallTest(false)} />}

      <div className="max-w-4xl mx-auto px-4 py-6 bg-charcoal min-h-screen">
        <div className="mb-6">
          <h1 className="text-3xl md:text-4xl font-serif font-semibold text-parchment-100 mb-2 tracking-tight leading-tight">
            {t.home.title}
          </h1>
          <p className="text-sm md:text-base text-parchment-300 font-sans leading-relaxed">
            {t.home.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3 md:gap-4 mb-6">
          {statCards.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="bg-sepia rounded-sm border border-gold/20 p-3 md:p-4 shadow-lg hover:shadow-xl transition-all hover:border-gold/40"
              >
                <div className={`${stat.iconBg} w-8 h-8 md:w-10 md:h-10 rounded-sm flex items-center justify-center mb-2 md:mb-3 shadow-lg`}>
                  <Icon className="w-4 h-4 md:w-5 md:h-5 text-charcoal-dark" strokeWidth={1.5} />
                </div>
                <div className="text-2xl md:text-3xl font-mono font-medium text-parchment-100 mb-1">
                  {stat.value}
                </div>
                <div className="text-xs font-sans font-medium text-parchment-400 tracking-wide uppercase">{stat.label}</div>
              </div>
            );
          })}
        </div>

        <div className="bg-sepia rounded-sm border border-gold/30 p-4 md:p-6 shadow-xl">
          <div className="space-y-3">
            {todaysPhrases && (
              <button
                onClick={startTodaysLesson}
                disabled={loadingTodaysLesson}
                className="w-full bg-gradient-to-r from-green-600 to-green-500 text-white rounded-sm px-6 py-3 font-sans font-semibold hover:from-green-500 hover:to-green-400 transition-all shadow-lg hover:shadow-xl flex items-center justify-center space-x-2 tracking-wide disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Calendar className="w-5 h-5" strokeWidth={2} />
                <span>{t.language === 'es' ? 'Continuar Lección de Hoy' : 'Continue Today\'s Lesson'}</span>
              </button>
            )}

            <button
              onClick={() => onNavigate('lesson')}
              className="w-full bg-gradient-to-r from-gold-antique to-gold text-charcoal-dark rounded-sm px-6 py-3 font-sans font-semibold hover:from-gold hover:to-gold-light transition-all shadow-lg hover:shadow-xl flex items-center justify-center space-x-2 tracking-wide"
            >
              <TrendingUp className="w-5 h-5" strokeWidth={2} />
              <span>{t.home.startLesson}</span>
            </button>

            {canTakeRecallTest ? (
              <button
                onClick={() => setShowRecallTest(true)}
                className="w-full bg-charcoal-light border-2 border-gold/30 text-parchment-100 rounded-sm px-6 py-3 font-sans font-semibold hover:bg-charcoal hover:border-gold/50 transition-all shadow-lg flex items-center justify-center space-x-2 tracking-wide"
              >
                <Timer className="w-5 h-5" strokeWidth={2} />
                <span>{t.home.weeklyRecall}</span>
              </button>
            ) : (
              <div className="w-full bg-charcoal-light/50 border border-gold/10 text-parchment-500 rounded-sm px-6 py-3 font-sans text-sm text-center cursor-not-allowed">
                <div className="flex items-center justify-center space-x-2 mb-1">
                  <Timer className="w-4 h-4" />
                  <span className="font-semibold">{t.home.weeklyRecall}</span>
                </div>
                <div className="text-xs">
                  {t.language === 'es' ? 'Disponible cuando aprendas tus primeras 30 frases' : 'Available when you learn your first 30 phrases'}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
