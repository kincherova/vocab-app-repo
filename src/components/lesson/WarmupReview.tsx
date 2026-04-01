import { useState, useEffect } from 'react';
import { Phrase, ExerciseQuestion, ExerciseType } from '../../types';
import { CheckCircle2, XCircle } from 'lucide-react';
import { useLesson } from '../../contexts/LessonContext';
import { useLanguage } from '../../contexts/LanguageContext';

interface WarmupReviewProps {
  phrases: Phrase[];
  onComplete: () => void;
  onSkipToLearning?: () => void;
}

function generateWarmupQuestion(phrase: Phrase, allPhrases: Phrase[], t: any, language: string): ExerciseQuestion {
  const types: ExerciseType[] = ['fill-blank', 'multiple-choice'];
  const type = types[Math.floor(Math.random() * types.length)];

  switch (type) {
    case 'fill-blank': {
      const words = phrase.phrase.split(' ');
      const blankIndex = Math.floor(Math.random() * words.length);
      const correctWord = words[blankIndex];
      const questionPhrase = words.map((w, i) => (i === blankIndex ? '___' : w)).join(' ');
      return {
        id: `${phrase.id}-${type}`,
        type,
        phrase,
        question: `${t.lesson.completePhrase}: ${questionPhrase}`,
        correctAnswer: correctWord.toLowerCase(),
      };
    }
    case 'multiple-choice': {
      const meaning = language === 'es' && phrase.meaning_es ? phrase.meaning_es : phrase.meaning;
      const options = [meaning];
      while (options.length < 4) {
        const randomPhrase = allPhrases[Math.floor(Math.random() * allPhrases.length)];
        const randomMeaning = language === 'es' && randomPhrase.meaning_es ? randomPhrase.meaning_es : randomPhrase.meaning;
        if (!options.includes(randomMeaning)) {
          options.push(randomMeaning);
        }
      }
      options.sort(() => Math.random() - 0.5);
      return {
        id: `${phrase.id}-${type}`,
        type,
        phrase,
        question: `${t.lesson.whatDoesItMean} "${phrase.phrase}"?`,
        options,
        correctAnswer: meaning,
      };
    }
    default:
      throw new Error('Unknown exercise type');
  }
}

export default function WarmupReview({ phrases, onComplete, onSkipToLearning }: WarmupReviewProps) {
  const { lessonState, addPhraseToLearn, addReviewedPhrase } = useLesson();
  const { t, language } = useLanguage();

  const successMessages = [
    t.lesson.correct,
    t.lesson.wellDone,
    t.lesson.nailedIt,
    t.lesson.yes,
    t.lesson.perfect,
    t.lesson.excellent,
    t.lesson.greatJob,
    t.lesson.spotOn
  ];
  const [questions, setQuestions] = useState<ExerciseQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [score, setScore] = useState({ correct: 0, total: 0 });
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [showReadyMessage, setShowReadyMessage] = useState(false);
  const [waitingForNext, setWaitingForNext] = useState(false);

  useEffect(() => {
    const warmupQuestions = phrases.map(phrase => generateWarmupQuestion(phrase, phrases, t, language));
    setQuestions(warmupQuestions);
  }, [phrases, t, language]);

  useEffect(() => {
    if (lessonState.phrasesToLearn.length >= 5 && !showReadyMessage && onSkipToLearning) {
      setShowReadyMessage(true);
      setTimeout(() => {
        onSkipToLearning();
      }, 3000);
    }
  }, [lessonState.phrasesToLearn.length, showReadyMessage, onSkipToLearning]);

  const currentQuestion = questions[currentIndex];

  const handleAnswer = (answer: string) => {
    if (showFeedback || waitingForNext) return; // Prevent multiple submissions

    setSelectedOption(answer);
    const correct = answer.toLowerCase().trim() === currentQuestion.correctAnswer.toLowerCase().trim();
    setIsCorrect(correct);
    setShowFeedback(true);
    addReviewedPhrase(currentQuestion.phrase);

    if (correct) {
      // Show random success message
      const randomMessage = successMessages[Math.floor(Math.random() * successMessages.length)];
      setFeedbackMessage(randomMessage);
      setScore(prev => ({ correct: prev.correct + 1, total: prev.total + 1 }));

      // Auto-advance after 3 seconds
      setTimeout(() => {
        handleNext();
      }, 3000);
    } else {
      // Show error with correct answer, wait for user to click next
      addPhraseToLearn(currentQuestion.phrase);
      setFeedbackMessage(t.lesson.notQuiteRight);
      setScore(prev => ({ correct: prev.correct, total: prev.total + 1 }));
      setWaitingForNext(true);
    }
  };

  const handleDontKnow = () => {
    if (showFeedback || waitingForNext) return;

    addReviewedPhrase(currentQuestion.phrase);
    addPhraseToLearn(currentQuestion.phrase);
    setShowFeedback(true);
    setFeedbackMessage(t.lesson.addedToList);
    setScore(prev => ({ correct: prev.correct, total: prev.total + 1 }));

    // Auto-advance after 1 second
    setTimeout(() => {
      handleNext();
    }, 1000);
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setUserAnswer('');
      setSelectedOption(null);
      setShowFeedback(false);
      setIsCorrect(false);
      setFeedbackMessage('');
      setWaitingForNext(false);
    } else {
      onComplete();
    }
  };

  if (questions.length === 0) {
    return <div className="text-center py-8">{t.lesson.loading}</div>;
  }

  return (
    <div className="max-w-3xl mx-auto relative">
      {/* Success/Info Popup for correct answers and "I don't know" */}
      {showFeedback && (isCorrect || feedbackMessage === t.lesson.addedToList) && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-40">
          <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-xs mx-4">
            <div className="text-center">
              <div className="text-4xl mb-3">{isCorrect ? '✅' : '📚'}</div>
              <h3 className="text-xl font-bold text-emerald-600 mb-2">{feedbackMessage}</h3>
            </div>
          </div>
        </div>
      )}

      {showReadyMessage && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
          <div className="bg-white rounded-2xl shadow-2xl p-12 max-w-lg mx-4">
            <div className="text-center">
              <div className="text-6xl mb-6">🎯</div>
              <h3 className="text-3xl font-bold text-emerald-600 mb-4">{t.lesson.great}</h3>
              <p className="text-xl text-gray-700 mb-2">
                {t.lesson.readyToLearn}
              </p>
              <p className="text-gray-500 text-sm mt-4">
                {lessonState.phrasesToLearn.length} {t.lesson.phrasesSelected}
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-amber-100">{t.lesson.warmupReview}</h2>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-gold h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-8">
        <div className="mb-6">
          <p className="text-lg font-medium text-gray-800 mb-4">{currentQuestion.question}</p>
        </div>

        {currentQuestion.type === 'fill-blank' && (
          <div>
            <input
              type="text"
              value={userAnswer}
              onChange={e => setUserAnswer(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && userAnswer && !showFeedback && handleAnswer(userAnswer)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent"
              placeholder={t.lesson.typeYourAnswer}
              autoFocus
              disabled={showFeedback}
            />
            {!showFeedback && (
              <div className="flex gap-3 mt-3">
                <button
                  onClick={() => handleAnswer(userAnswer)}
                  disabled={!userAnswer}
                  className="flex-1 py-3 px-6 bg-gold text-white rounded-lg font-medium hover:bg-gold-dark disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                >
                  {t.lesson.submit}
                </button>
                <button
                  onClick={handleDontKnow}
                  className="py-3 px-6 text-gray-600 hover:text-gray-800 hover:bg-gray-50 rounded-lg font-medium transition-colors"
                >
                  {t.lesson.iDontKnow}
                </button>
              </div>
            )}
          </div>
        )}

        {currentQuestion.type === 'multiple-choice' && (
          <>
            <div className="space-y-2">
              {currentQuestion.options?.map((option, index) => {
                const isSelected = selectedOption === option;
                const isCorrectAnswer = option === currentQuestion.correctAnswer;
                const showAsCorrect = showFeedback && isCorrect && isSelected;
                const showAsIncorrect = showFeedback && !isCorrect && isSelected;

                return (
                  <button
                    key={index}
                    onClick={() => !showFeedback && handleAnswer(option)}
                    disabled={showFeedback}
                    className={`w-full py-3 px-6 rounded-lg text-left font-medium transition-colors ${
                      showAsCorrect
                        ? 'bg-green-100 border-2 border-green-500 text-green-900'
                        : showAsIncorrect
                        ? 'bg-red-100 border-2 border-red-500 text-red-900'
                        : showFeedback
                        ? 'bg-gray-100 text-gray-500 cursor-not-allowed'
                        : 'bg-gray-100 hover:bg-parchment-100'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
            {!showFeedback && (
              <button
                onClick={handleDontKnow}
                className="w-full py-2 px-4 text-gray-600 hover:text-gray-800 hover:bg-gray-50 rounded-lg font-medium transition-colors"
              >
                {t.lesson.iDontKnow}
              </button>
            )}
          </>
        )}

        {/* Error feedback with Next button */}
        {showFeedback && !isCorrect && feedbackMessage !== t.lesson.addedToList && waitingForNext && (
          <div className="mt-6 space-y-4">
            <div className="p-4 bg-red-50 border-2 border-red-200 rounded-lg">
              <p className="font-semibold text-red-900 mb-2">{feedbackMessage}</p>
              <p className="text-sm text-red-800 mb-3">
                {t.lesson.theCorrectAnswerIs}: <span className="font-bold">{currentQuestion.correctAnswer}</span>
              </p>
              <div className="flex items-center gap-2 text-sm text-emerald-700 bg-emerald-50 px-3 py-2 rounded border border-emerald-200">
                <span className="text-lg">✅</span>
                <span className="font-medium">{t.lesson.phraseAddedToLesson}</span>
              </div>
            </div>
            <button
              onClick={handleNext}
              className="w-full py-3 px-6 bg-gold text-white rounded-lg font-medium hover:bg-gold-dark transition-colors"
            >
              {t.lesson.nextPhrase}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
