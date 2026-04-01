import { useState } from 'react';
import { Phrase, ExerciseQuestion } from '../../types';
import { CheckCircle2, XCircle, HelpCircle } from 'lucide-react';

interface PhraseDiscoveryProps {
  phrases: Phrase[];
  onComplete: (learnPhrases: Phrase[], removePhrases: Phrase[]) => void;
}

function generateRecallQuestion(phrase: Phrase, allPhrases: Phrase[]): ExerciseQuestion {
  const options = [phrase.meaning];
  while (options.length < 4) {
    const randomPhrase = allPhrases[Math.floor(Math.random() * allPhrases.length)];
    if (!options.includes(randomPhrase.meaning)) {
      options.push(randomPhrase.meaning);
    }
  }
  options.sort(() => Math.random() - 0.5);

  return {
    id: `${phrase.id}-recall`,
    type: 'multiple-choice',
    phrase,
    question: `What does "${phrase.phrase}" mean?`,
    options,
    correctAnswer: phrase.meaning,
  };
}

export default function PhraseDiscovery({ phrases, onComplete }: PhraseDiscoveryProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [learnPhrases, setLearnPhrases] = useState<Phrase[]>([]);
  const [removePhrases, setRemovePhrases] = useState<Phrase[]>([]);
  const [showQuestion, setShowQuestion] = useState(true);
  const [question, setQuestion] = useState<ExerciseQuestion>(generateRecallQuestion(phrases[0], phrases));
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const currentPhrase = phrases[currentIndex];

  const handleDontKnow = () => {
    setLearnPhrases(prev => [...prev, currentPhrase]);
    moveToNext();
  };

  const handleAnswer = (answer: string) => {
    const correct = answer === question.correctAnswer;
    setIsCorrect(correct);
    setShowFeedback(true);

    if (!correct) {
      setLearnPhrases(prev => [...prev, currentPhrase]);
    } else {
      setRemovePhrases(prev => [...prev, currentPhrase]);
    }
  };

  const moveToNext = () => {
    if (learnPhrases.length >= 5) {
      onComplete(learnPhrases.slice(0, 5), removePhrases);
      return;
    }

    if (currentIndex < phrases.length - 1) {
      const nextIndex = currentIndex + 1;
      setCurrentIndex(nextIndex);
      setQuestion(generateRecallQuestion(phrases[nextIndex], phrases));
      setShowQuestion(true);
      setShowFeedback(false);
    } else {
      onComplete(learnPhrases, removePhrases);
    }
  };

  const handleNext = () => {
    moveToNext();
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-gray-800">Phrase Discovery</h2>
          <div className="text-sm text-gray-600">
            Phrases to learn: {learnPhrases.length} / 5
          </div>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-green-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${(learnPhrases.length / 5) * 100}%` }}
          />
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-8">
        {showQuestion && !showFeedback && (
          <>
            <div className="mb-6">
              <p className="text-lg font-medium text-gray-800 mb-4">{question.question}</p>
            </div>

            <div className="space-y-3 mb-6">
              {question.options?.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(option)}
                  className="w-full py-3 px-6 bg-gray-100 hover:bg-parchment-100 rounded-lg text-left font-medium transition-colors"
                >
                  {option}
                </button>
              ))}
            </div>

            <button
              onClick={handleDontKnow}
              className="w-full py-3 px-6 bg-gray-200 hover:bg-gray-300 rounded-lg font-medium flex items-center justify-center gap-2 transition-colors"
            >
              <HelpCircle className="w-5 h-5" />
              I don't know
            </button>
          </>
        )}

        {showFeedback && (
          <div className="space-y-4">
            <div
              className={`flex items-center gap-3 p-4 rounded-lg ${isCorrect ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}
            >
              {isCorrect ? <CheckCircle2 className="w-6 h-6" /> : <XCircle className="w-6 h-6" />}
              <div>
                <p className="font-semibold">
                  {isCorrect ? 'Correct! This phrase removed from today\'s lesson.' : 'This phrase added to today\'s lesson.'}
                </p>
                <p className="text-sm mt-1">{currentPhrase.phrase}: {currentPhrase.meaning}</p>
              </div>
            </div>

            <button
              onClick={handleNext}
              className="w-full py-3 px-6 bg-gold text-white rounded-lg font-medium hover:bg-gold-dark transition-colors"
            >
              {learnPhrases.length >= 5 ? 'Start Learning' : 'Next Phrase'}
            </button>
          </div>
        )}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-4 text-sm text-gray-600">
        <div className="bg-green-50 p-3 rounded-lg">
          <span className="font-semibold">Removed:</span> {removePhrases.length}
        </div>
        <div className="bg-parchment-50 p-3 rounded-lg">
          <span className="font-semibold">To learn:</span> {learnPhrases.length}
        </div>
      </div>
    </div>
  );
}
