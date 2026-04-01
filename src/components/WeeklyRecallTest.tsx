import { useState, useEffect } from 'react';
import { Timer, ArrowLeft, Trophy } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { Phrase } from '../types';

interface WeeklyRecallTestProps {
  onClose: () => void;
}

export function WeeklyRecallTest({ onClose }: WeeklyRecallTestProps) {
  const [phrases, setPhrases] = useState<Phrase[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [isComplete, setIsComplete] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPhrases();
  }, []);

  useEffect(() => {
    if (loading || isComplete) return;

    if (timeLeft === 0) {
      setIsComplete(true);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, loading, isComplete]);

  async function loadPhrases() {
    try {
      const { data } = await supabase
        .from('phrases')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(30);

      if (data && data.length >= 30) {
        setPhrases(data);
      }
    } catch (error) {
      console.error('Error loading phrases:', error);
    } finally {
      setLoading(false);
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userAnswer.trim()) return;

    const correctAnswer = phrases[currentIndex].english.toLowerCase().trim();
    const submittedAnswer = userAnswer.toLowerCase().trim();

    if (submittedAnswer === correctAnswer) {
      setScore(prev => prev + 1);
    }

    setUserAnswer('');

    if (currentIndex < phrases.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setIsComplete(true);
    }
  };

  if (loading) {
    return (
      <div className="fixed inset-0 bg-charcoal z-50 flex items-center justify-center">
        <div className="text-parchment-300">Loading...</div>
      </div>
    );
  }

  if (isComplete) {
    return (
      <div className="fixed inset-0 bg-charcoal z-50 flex items-center justify-center p-4">
        <div className="bg-sepia rounded-sm border border-gold/30 p-8 max-w-md w-full shadow-xl">
          <div className="text-center">
            <div className="bg-gradient-to-br from-gold-antique to-gold w-20 h-20 rounded-sm flex items-center justify-center mx-auto mb-6 shadow-lg">
              <Trophy className="w-10 h-10 text-charcoal-dark" />
            </div>
            <h2 className="text-3xl font-serif font-semibold text-parchment-100 mb-4">Test Complete!</h2>
            <div className="bg-charcoal-light rounded-sm p-6 mb-6 border border-gold/20">
              <div className="text-5xl font-mono font-medium text-gold mb-2">{score}/{currentIndex + 1}</div>
              <div className="text-sm font-sans text-parchment-400 uppercase tracking-wider">Phrases Recalled</div>
            </div>
            <button
              onClick={onClose}
              className="w-full bg-gradient-to-r from-gold-antique to-gold text-charcoal-dark rounded-sm px-6 py-3 font-sans font-semibold hover:from-gold hover:to-gold-light transition-all shadow-lg"
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentPhrase = phrases[currentIndex];

  return (
    <div className="fixed inset-0 bg-charcoal z-50 overflow-y-auto">
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={onClose}
            className="flex items-center space-x-2 text-parchment-300 hover:text-parchment-100 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-sans">Exit Test</span>
          </button>

          <div className="flex items-center space-x-6">
            <div className="text-right">
              <div className="text-xs font-sans text-parchment-400 uppercase tracking-wider mb-1">Score</div>
              <div className="text-2xl font-mono font-medium text-gold">{score}/{currentIndex}</div>
            </div>

            <div className={`flex items-center space-x-2 px-4 py-2 rounded-sm border ${
              timeLeft <= 10 ? 'bg-red-900/20 border-red-500/50 text-red-400' : 'bg-charcoal-light border-gold/20 text-gold'
            }`}>
              <Timer className="w-5 h-5" />
              <span className="text-2xl font-mono font-medium">{timeLeft}s</span>
            </div>
          </div>
        </div>

        <div className="bg-sepia rounded-sm border border-gold/30 p-8 shadow-xl">
          <div className="mb-8">
            <div className="text-sm font-sans text-parchment-400 uppercase tracking-wider mb-4">
              Phrase {currentIndex + 1} of {phrases.length}
            </div>
            <div className="bg-charcoal-light rounded-sm p-6 border border-gold/20 mb-6">
              <p className="text-2xl font-serif text-parchment-100 text-center leading-relaxed">
                {currentPhrase.russian}
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-sans text-parchment-400 uppercase tracking-wider mb-2">
                Your Answer
              </label>
              <input
                type="text"
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                className="w-full bg-charcoal-light border border-gold/20 rounded-sm px-4 py-3 text-parchment-100 font-sans focus:outline-none focus:border-gold/50 transition-colors"
                placeholder="Type the English phrase..."
                autoFocus
                disabled={timeLeft === 0}
              />
            </div>

            <button
              type="submit"
              disabled={!userAnswer.trim() || timeLeft === 0}
              className="w-full bg-gradient-to-r from-gold-antique to-gold text-charcoal-dark rounded-sm px-6 py-3 font-sans font-semibold hover:from-gold hover:to-gold-light transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Submit Answer
            </button>
          </form>

          <div className="mt-6 text-center text-xs font-sans text-parchment-500">
            Press Enter to submit your answer
          </div>
        </div>
      </div>
    </div>
  );
}
