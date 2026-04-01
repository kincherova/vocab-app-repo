import { useEffect, useState } from 'react';
import { BookOpen } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useLesson } from '../contexts/LessonContext';
import type { Phrase } from '../types';
import WarmupReview from '../components/lesson/WarmupReview';
import PhraseDiscovery from '../components/lesson/PhraseDiscovery';
import PhraseLearning from '../components/lesson/PhraseLearning';
import CoreExercises from '../components/lesson/CoreExercises';
import OptionalExercises from '../components/lesson/OptionalExercises';
import CompletionScreen from '../components/lesson/CompletionScreen';

export function TodaysLesson() {
  const { lessonState, setCurrentStep, setWarmupPhrases, setDiscoveryPhrases, addPhraseToLearn, resetLesson } = useLesson();
  const [allPhrases, setAllPhrases] = useState<Phrase[]>([]);
  const [loading, setLoading] = useState(true);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    loadPhrases();
  }, []);

  async function loadPhrases() {
    try {
      const { data, error } = await supabase.from('phrases').select('*').limit(10);

      if (error) throw error;
      setAllPhrases(data || []);

      // Auto-start lesson immediately
      if (data && data.length > 0) {
        const warmup = [...data].slice(0, 7);
        const discovery = [...data];

        setWarmupPhrases(warmup);
        setDiscoveryPhrases(discovery);
        setStarted(true);
        setCurrentStep('warmup');
      }
    } catch (error) {
      console.error('Error loading phrases:', error);
    } finally {
      setLoading(false);
    }
  }

  const handleStartLesson = () => {
    const warmup = [...allPhrases].slice(0, 7);
    const discovery = [...allPhrases];

    setWarmupPhrases(warmup);
    setDiscoveryPhrases(discovery);
    setStarted(true);
    setCurrentStep('warmup');
  };

  const handleWarmupComplete = () => {
    setCurrentStep('discovery');
  };

  const handleSkipToLearning = () => {
    setCurrentStep('learning');
  };

  const handleDiscoveryComplete = async (learnPhrases: Phrase[], removePhrases: Phrase[]) => {
    learnPhrases.forEach(phrase => addPhraseToLearn(phrase));

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const today = new Date().toISOString().split('T')[0];
        const phraseIds = learnPhrases.map(p => p.id);

        const { data, error } = await supabase
          .from('daily_lesson_selections')
          .upsert({
            user_id: user.id,
            lesson_date: today,
            phrase_ids: phraseIds,
            completed: false,
          }, {
            onConflict: 'user_id,lesson_date'
          })
          .select();

        if (error) {
          console.error('Error saving daily lesson selection:', error);
        } else {
          console.log('Successfully saved daily lesson selection:', data);
        }
      }
    } catch (error) {
      console.error('Error saving daily lesson selection:', error);
    }

    setCurrentStep('learning');
  };

  const handleLearningComplete = () => {
    setCurrentStep('core-exercises');
  };

  const handleCoreExercisesComplete = () => {
    setCurrentStep('optional-exercises');
  };

  const handleOptionalExercisesComplete = async () => {
    await markLessonCompleted();
    setCurrentStep('completion');
  };

  const markLessonCompleted = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const today = new Date().toISOString().split('T')[0];

        await supabase
          .from('daily_lesson_selections')
          .update({
            completed: true,
            completed_at: new Date().toISOString(),
          })
          .eq('user_id', user.id)
          .eq('lesson_date', today);
      }
    } catch (error) {
      console.error('Error marking lesson as completed:', error);
    }
  };

  const handleReview = () => {
    setCurrentStep('learning');
  };

  const handleNextLesson = () => {
    resetLesson();
    setStarted(false);
  };

  const handleFinish = () => {
    resetLesson();
    setStarted(false);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-parchment-400 font-sans">Loading lesson...</div>
      </div>
    );
  }

  if (allPhrases.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12 bg-charcoal min-h-screen">
        <div className="text-center">
          <BookOpen className="w-16 h-16 text-parchment-400 mx-auto mb-4" strokeWidth={1.5} />
          <h2 className="text-3xl font-serif font-semibold text-parchment-100 mb-3">No phrases available</h2>
          <p className="text-parchment-300 font-sans">Check back later for new phrases to learn.</p>
        </div>
      </div>
    );
  }

  if (!started) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12 bg-charcoal min-h-screen">
        <div className="text-center mb-12">
          <div className="bg-gradient-to-br from-gold-antique to-gold p-4 rounded-sm w-20 h-20 mx-auto mb-6 shadow-lg">
            <BookOpen className="w-12 h-12 text-charcoal-dark" strokeWidth={1.5} />
          </div>
          <h1 className="text-5xl font-serif font-semibold text-parchment-100 mb-4 tracking-tight">Today's Lesson</h1>
          <p className="text-lg text-parchment-300 font-sans leading-relaxed">Ready to learn 5 new phrases today?</p>
        </div>

        <div className="bg-sepia rounded-sm border border-gold/20 shadow-xl p-8 mb-8">
          <h2 className="text-2xl font-serif font-semibold text-parchment-100 mb-6">What you'll do today:</h2>
          <ul className="space-y-4 text-parchment-300 font-sans">
            <li className="flex items-start">
              <span className="text-gold font-mono font-medium mr-4 text-lg">1.</span>
              <span className="leading-relaxed">Warm-up review with quick exercises</span>
            </li>
            <li className="flex items-start">
              <span className="text-gold font-mono font-medium mr-4 text-lg">2.</span>
              <span className="leading-relaxed">Discover and select 5 phrases to learn</span>
            </li>
            <li className="flex items-start">
              <span className="text-gold font-mono font-medium mr-4 text-lg">3.</span>
              <span className="leading-relaxed">Study each phrase with examples and tips</span>
            </li>
            <li className="flex items-start">
              <span className="text-gold font-mono font-medium mr-4 text-lg">4.</span>
              <span className="leading-relaxed">Practice with interactive exercises</span>
            </li>
            <li className="flex items-start">
              <span className="text-gold font-mono font-medium mr-4 text-lg">5.</span>
              <span className="leading-relaxed">Optional extra practice</span>
            </li>
          </ul>
        </div>

        <button
          onClick={handleStartLesson}
          className="w-full py-4 px-6 bg-gradient-to-r from-gold-antique to-gold text-charcoal-dark rounded-sm text-lg font-sans font-semibold hover:from-gold hover:to-gold-light transition-all shadow-lg hover:shadow-xl tracking-wide"
        >
          Start Today's Lesson
        </button>
      </div>
    );
  }

  return (
    <div className="px-4 py-12 bg-charcoal min-h-screen">
      {lessonState.currentStep === 'warmup' && (
        <WarmupReview
          phrases={lessonState.warmupPhrases}
          onComplete={handleWarmupComplete}
          onSkipToLearning={handleSkipToLearning}
        />
      )}

      {lessonState.currentStep === 'discovery' && (
        <PhraseDiscovery phrases={lessonState.discoveryPhrases} onComplete={handleDiscoveryComplete} />
      )}

      {lessonState.currentStep === 'learning' && (
        <PhraseLearning phrases={lessonState.phrasesToLearn} onComplete={handleLearningComplete} />
      )}

      {lessonState.currentStep === 'core-exercises' && (
        <CoreExercises phrases={lessonState.phrasesToLearn} onComplete={handleCoreExercisesComplete} />
      )}

      {lessonState.currentStep === 'optional-exercises' && (
        <OptionalExercises phrases={lessonState.phrasesToLearn} onComplete={handleOptionalExercisesComplete} />
      )}

      {lessonState.currentStep === 'completion' && (
        <CompletionScreen
          phrases={lessonState.phrasesToLearn}
          totalPhrases={allPhrases.length}
          onReview={handleReview}
          onNextLesson={handleNextLesson}
          onFinish={handleFinish}
        />
      )}
    </div>
  );
}
