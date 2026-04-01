import { useState } from 'react';
import { Phrase } from '../../types';
import { CheckCircle2, XCircle, Copy, Check } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

interface OptionalExercisesProps {
  phrases: Phrase[];
  onComplete: () => void;
}

type ExerciseMode = 'menu' | 'matching' | 'comparison' | 'ai-writing';

export default function OptionalExercises({ phrases, onComplete }: OptionalExercisesProps) {
  const { t, language } = useLanguage();
  const [mode, setMode] = useState<ExerciseMode>('menu');
  const [matchingPairs, setMatchingPairs] = useState<{ phrase: Phrase; selected: boolean }[]>([]);
  const [matchingAnswers, setMatchingAnswers] = useState<{ phrase: Phrase; meaning: string }[]>([]);
  const [selectedPhrase, setSelectedPhrase] = useState<Phrase | null>(null);
  const [currentComparison, setCurrentComparison] = useState(0);
  const [copied, setCopied] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [attemptCount, setAttemptCount] = useState(0);
  const [showCorrectAnswer, setShowCorrectAnswer] = useState(false);

  const startMatching = () => {
    const pairs = phrases.map(p => ({ phrase: p, selected: false }));
    setMatchingPairs(pairs);
    setMatchingAnswers([]);
    setMode('matching');
  };

  const startComparison = () => {
    setCurrentComparison(0);
    setMode('comparison');
  };

  const getMeaning = (phrase: Phrase) => {
    return language === 'es' && phrase.meaning_es ? phrase.meaning_es : phrase.meaning;
  };

  const handleMatchPhrase = (phrase: Phrase) => {
    if (selectedPhrase === null) {
      setSelectedPhrase(phrase);
    } else {
      const selectedMeaning = getMeaning(selectedPhrase);
      const phraseMeaning = getMeaning(phrase);
      const correct = phraseMeaning === selectedMeaning;
      setIsCorrect(correct);
      setShowFeedback(true);

      if (correct) {
        setMatchingAnswers(prev => [...prev, { phrase: selectedPhrase, meaning: phraseMeaning }]);
        setMatchingPairs(prev => prev.map(p => (p.phrase.id === selectedPhrase.id ? { ...p, selected: true } : p)));
      }

      setTimeout(() => {
        setSelectedPhrase(null);
        setShowFeedback(false);
        if (correct && matchingAnswers.length + 1 === phrases.length) {
          setTimeout(() => setMode('menu'), 500);
        }
      }, 1500);
    }
  };

  const handleComparisonAnswer = (answer: string) => {
    const correctAnswer = getMeaning(phrases[currentComparison]);
    const correct = answer === correctAnswer;
    setIsCorrect(correct);

    if (correct) {
      setShowFeedback(true);
      setAttemptCount(0);
      setShowCorrectAnswer(false);
      setTimeout(() => {
        setShowFeedback(false);
        if (currentComparison < phrases.length - 1) {
          setCurrentComparison(prev => prev + 1);
        } else {
          setMode('menu');
        }
      }, 1500);
    } else {
      const newAttemptCount = attemptCount + 1;
      setAttemptCount(newAttemptCount);

      if (newAttemptCount >= 3) {
        setShowFeedback(true);
        setShowCorrectAnswer(true);
        setTimeout(() => {
          setShowFeedback(false);
          setAttemptCount(0);
          setShowCorrectAnswer(false);
          if (currentComparison < phrases.length - 1) {
            setCurrentComparison(prev => prev + 1);
          } else {
            setMode('menu');
          }
        }, 2500);
      }
    }
  };

  const generateAIPrompt = () => {
    const phraseList = phrases.map(p => `- ${p.phrase}`).join('\n');
    return `I'm learning English and I want to practice using these phrases in context:\n\n${phraseList}\n\nPlease create 3 short writing prompts or scenarios where I could naturally use these phrases. For each prompt, suggest which phrases would fit best. Then, I'll write responses using these phrases, and you can provide feedback on my usage.`;
  };

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(generateAIPrompt());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (mode === 'menu') {
    return (
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Optional Practice</h2>
          <p className="text-gray-600">Choose an exercise to continue practicing, or finish for today.</p>
        </div>

        <div className="grid gap-4 mb-6">
          <button
            onClick={startMatching}
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow text-left"
          >
            <h3 className="font-semibold text-lg text-gray-800 mb-2">Phrase Matching</h3>
            <p className="text-gray-600">Match phrases with their meanings</p>
          </button>

          <button
            onClick={startComparison}
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow text-left"
          >
            <h3 className="font-semibold text-lg text-gray-800 mb-2">Multiple Choice Review</h3>
            <p className="text-gray-600">Test your understanding with comparison questions</p>
          </button>

          <button
            onClick={() => setMode('ai-writing')}
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow text-left"
          >
            <h3 className="font-semibold text-lg text-gray-800 mb-2">AI Writing Exercise</h3>
            <p className="text-gray-600">Practice with ChatGPT or Claude</p>
          </button>
        </div>

        <button
          onClick={onComplete}
          className="w-full py-3 px-6 bg-gold text-white rounded-lg font-medium hover:bg-gold-dark transition-colors"
        >
          Finish Lesson
        </button>
      </div>
    );
  }

  if (mode === 'matching') {
    const unselectedPhrases = matchingPairs.filter(p => !p.selected);
    const meanings = [...phrases].sort(() => Math.random() - 0.5);

    return (
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold text-gray-800">Phrase Matching</h2>
            <button onClick={() => setMode('menu')} className="text-gray-600 hover:text-gray-800">
              Back to Menu
            </button>
          </div>
          <p className="text-gray-600 mb-4">Select a phrase, then select its meaning</p>
          <div className="text-sm text-gray-600">
            Matched: {matchingAnswers.length} / {phrases.length}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold text-gray-700 mb-3">Phrases</h3>
            <div className="space-y-2">
              {unselectedPhrases.map(({ phrase }) => (
                <button
                  key={phrase.id}
                  onClick={() => handleMatchPhrase(phrase)}
                  className={`w-full p-4 rounded-lg text-left font-medium transition-colors ${
                    selectedPhrase?.id === phrase.id
                      ? 'bg-parchment-200 border-2 border-gold'
                      : 'bg-gray-100 hover:bg-parchment-50'
                  }`}
                >
                  {phrase.phrase}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-gray-700 mb-3">Meanings</h3>
            <div className="space-y-2">
              {meanings.map(phrase => (
                <button
                  key={phrase.id}
                  onClick={() => handleMatchPhrase(phrase)}
                  disabled={!selectedPhrase || matchingAnswers.some(a => a.meaning === getMeaning(phrase))}
                  className="w-full p-4 bg-gray-100 hover:bg-parchment-50 rounded-lg text-left disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {getMeaning(phrase)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {showFeedback && (
          <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50">
            <div
              className={`flex items-center gap-3 px-6 py-4 rounded-lg shadow-lg ${
                isCorrect ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
              }`}
            >
              {isCorrect ? <CheckCircle2 className="w-6 h-6" /> : <XCircle className="w-6 h-6" />}
              <span className="font-semibold">{isCorrect ? 'Correct!' : 'Try again'}</span>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (mode === 'comparison') {
    const currentPhrase = phrases[currentComparison];
    const otherPhrases = phrases.filter(p => p.id !== currentPhrase.id);
    const correctAnswer = getMeaning(currentPhrase);
    const options = [correctAnswer];

    while (options.length < 4 && otherPhrases.length > 0) {
      const randomIndex = Math.floor(Math.random() * otherPhrases.length);
      const meaning = getMeaning(otherPhrases[randomIndex]);
      if (!options.includes(meaning)) {
        options.push(meaning);
      }
      otherPhrases.splice(randomIndex, 1);
    }

    options.sort(() => Math.random() - 0.5);

    return (
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold text-gray-800">Multiple Choice Review</h2>
            <button onClick={() => setMode('menu')} className="text-gray-600 hover:text-gray-800">
              Back to Menu
            </button>
          </div>
          <div className="text-sm text-gray-600">
            Question {currentComparison + 1} of {phrases.length}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8">
          <p className="text-lg font-medium text-gray-800 mb-6">{t.lesson.whatDoesItMean} "{currentPhrase.phrase}"?</p>

          {!showFeedback && (
            <>
              <div className="space-y-2">
                {options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleComparisonAnswer(option)}
                    className="w-full py-3 px-6 bg-gray-100 hover:bg-parchment-100 rounded-lg text-left font-medium transition-colors"
                  >
                    {option}
                  </button>
                ))}
              </div>
              {attemptCount > 0 && attemptCount < 3 && (
                <div className="mt-4 p-3 bg-yellow-50 text-yellow-800 rounded-lg text-sm">
                  {t.lesson.attempt} {attemptCount} {t.lesson.of} 3. {t.lesson.tryAgain}
                </div>
              )}
            </>
          )}

          {showFeedback && (
            <div
              className={`flex items-center gap-3 p-4 rounded-lg ${
                isCorrect ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'
              }`}
            >
              {isCorrect ? <CheckCircle2 className="w-6 h-6" /> : <XCircle className="w-6 h-6" />}
              <div>
                <p className="font-semibold">{isCorrect ? t.lesson.correct : t.lesson.notQuiteRight}</p>
                {!isCorrect && showCorrectAnswer && <p className="text-sm mt-1">{t.lesson.theCorrectAnswerIs}: {correctAnswer}</p>}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (mode === 'ai-writing') {
    return (
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold text-gray-800">AI Writing Exercise</h2>
            <button onClick={() => setMode('menu')} className="text-gray-600 hover:text-gray-800">
              Back to Menu
            </button>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="mb-6">
            <h3 className="font-semibold text-lg text-gray-800 mb-3">Practice with AI</h3>
            <p className="text-gray-600 mb-4">
              Copy this prompt and paste it into ChatGPT or Claude to get personalized writing practice with today's
              phrases.
            </p>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg mb-4 border border-gray-200">
            <pre className="whitespace-pre-wrap text-sm text-gray-700 font-mono">{generateAIPrompt()}</pre>
          </div>

          <div className="flex gap-3">
            <button
              onClick={handleCopyPrompt}
              className="flex-1 flex items-center justify-center gap-2 py-3 px-6 bg-gold text-white rounded-lg font-medium hover:bg-gold-dark transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-5 h-5" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-5 h-5" />
                  Copy Prompt
                </>
              )}
            </button>
            <button
              onClick={() => setMode('menu')}
              className="px-6 py-3 bg-gray-200 hover:bg-gray-300 rounded-lg font-medium transition-colors"
            >
              Back
            </button>
          </div>

          <div className="mt-6 p-4 bg-parchment-50 rounded-lg">
            <p className="text-sm text-gray-700">
              <strong>Tip:</strong> After pasting the prompt, engage in a conversation with the AI. Write sentences
              using the phrases, and ask for feedback on your grammar and usage.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
