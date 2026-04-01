import { useState, useEffect } from 'react';
import { Phrase, ExerciseQuestion, ExerciseType } from '../../types';
import { CheckCircle2, XCircle } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

interface CoreExercisesProps {
  phrases: Phrase[];
  onComplete: () => void;
}

function generateClozeExercise(phrase: Phrase, t: any): ExerciseQuestion {
  const sentence = phrase.example_sentence_1 || phrase.example || '';
  const phraseText = phrase.phrase;
  const question = sentence.replace(phraseText, '___');

  return {
    id: `${phrase.id}-cloze`,
    type: 'cloze',
    phrase,
    question: `${t.lesson.fillInTheBlank}: ${question}`,
    correctAnswer: phraseText.toLowerCase(),
  };
}

function generateSentenceBuilder(phrase: Phrase, t: any): ExerciseQuestion {
  const sentence = phrase.example_sentence_2 || phrase.example || '';
  const words = sentence.split(' ');

  return {
    id: `${phrase.id}-sentence`,
    type: 'sentence-builder',
    phrase,
    question: `${t.lesson.buildThisSentence}: "${phrase.phrase}"`,
    options: [...words].sort(() => Math.random() - 0.5),
    correctAnswer: sentence,
  };
}

function generateMeaningRecognition(phrase: Phrase, allPhrases: Phrase[], t: any, language: string): ExerciseQuestion {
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
    id: `${phrase.id}-meaning`,
    type: 'meaning-recognition',
    phrase,
    question: `${t.lesson.selectCorrectMeaning} "${phrase.phrase}"`,
    options,
    correctAnswer: meaning,
  };
}

function generateCorrectUsage(phrase: Phrase, t: any, language: string): ExerciseQuestion {
  const correctSentence = phrase.example_sentence_1 || '';
  const words = phrase.phrase.split(' ');

  const wrongSentence1 = correctSentence.replace(phrase.phrase, words.reverse().join(' '));
  const wrongSentence2 = correctSentence.replace(phrase.phrase, words.map(w => w.toUpperCase()).join(' '));

  const options = [correctSentence, wrongSentence1, wrongSentence2];
  options.sort(() => Math.random() - 0.5);

  return {
    id: `${phrase.id}-usage`,
    type: 'correct-usage',
    phrase,
    question: `${t.lesson.whichSentenceCorrect} "${phrase.phrase}" ${language === 'es' ? 'correctamente' : 'correctly'}?`,
    options,
    correctAnswer: correctSentence,
  };
}

export default function CoreExercises({ phrases, onComplete }: CoreExercisesProps) {
  const { t, language } = useLanguage();
  const [exercises, setExercises] = useState<ExerciseQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [sentenceWords, setSentenceWords] = useState<string[]>([]);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [score, setScore] = useState({ correct: 0, total: 0 });
  const [attemptCount, setAttemptCount] = useState(0);
  const [showCorrectAnswer, setShowCorrectAnswer] = useState(false);

  useEffect(() => {
    const exerciseTypes: ((phrase: Phrase, allPhrases?: Phrase[]) => ExerciseQuestion)[] = [
      (p) => generateClozeExercise(p, t),
      (p) => generateSentenceBuilder(p, t),
      (p, all) => generateMeaningRecognition(p, all || phrases, t, language),
      (p) => generateCorrectUsage(p, t, language),
    ];

    const selectedExercises: ExerciseQuestion[] = [];
    const usedTypes = new Set<number>();

    while (selectedExercises.length < 3 && usedTypes.size < exerciseTypes.length) {
      const typeIndex = Math.floor(Math.random() * exerciseTypes.length);
      if (!usedTypes.has(typeIndex)) {
        usedTypes.add(typeIndex);
        const randomPhrase = phrases[Math.floor(Math.random() * phrases.length)];
        const exercise = exerciseTypes[typeIndex](randomPhrase, phrases);
        selectedExercises.push(exercise);
      }
    }

    setExercises(selectedExercises);
  }, [phrases, t, language]);

  const currentExercise = exercises[currentIndex];

  const handleAnswer = (answer: string) => {
    setUserAnswer(answer);
    const correct =
      answer.toLowerCase().trim() === currentExercise.correctAnswer.toLowerCase().trim();
    setIsCorrect(correct);

    if (correct) {
      setShowFeedback(true);
      setScore(prev => ({ correct: prev.correct + 1, total: prev.total + 1 }));
      setAttemptCount(0);
      setShowCorrectAnswer(false);
    } else {
      const newAttemptCount = attemptCount + 1;
      setAttemptCount(newAttemptCount);

      if (newAttemptCount >= 3) {
        setShowFeedback(true);
        setShowCorrectAnswer(true);
        setScore(prev => ({ correct: prev.correct, total: prev.total + 1 }));
      } else {
        setUserAnswer('');
        setSentenceWords([]);
      }
    }
  };

  const handleSentenceBuilderWord = (word: string) => {
    setSentenceWords(prev => [...prev, word]);
  };

  const handleSentenceBuilderSubmit = () => {
    const answer = sentenceWords.join(' ');
    handleAnswer(answer);
  };

  const handleSentenceBuilderClear = () => {
    setSentenceWords([]);
  };

  const handleNext = () => {
    if (currentIndex < exercises.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setUserAnswer('');
      setSentenceWords([]);
      setShowFeedback(false);
      setAttemptCount(0);
      setShowCorrectAnswer(false);
    } else {
      onComplete();
    }
  };

  if (exercises.length === 0) {
    return <div className="text-center py-8">{t.lesson.loading}</div>;
  }

  const availableWords =
    currentExercise.type === 'sentence-builder'
      ? currentExercise.options?.filter(word => !sentenceWords.includes(word)) || []
      : [];

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-gray-800">{t.lesson.coreExercises}</h2>
          <div className="text-sm text-gray-600">
            {t.lesson.exercise} {currentIndex + 1} {t.lesson.of} {exercises.length}
          </div>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-gold h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentIndex + 1) / exercises.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-8">
        <div className="mb-6">
          <p className="text-lg font-medium text-gray-800 mb-4">{currentExercise.question}</p>
        </div>

        {!showFeedback && (
          <div className="space-y-3">
            {currentExercise.type === 'cloze' && (
              <div>
                <input
                  type="text"
                  value={userAnswer}
                  onChange={e => setUserAnswer(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && userAnswer && handleAnswer(userAnswer)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent"
                  placeholder={t.lesson.typeYourAnswer}
                  autoFocus
                />
                <button
                  onClick={() => handleAnswer(userAnswer)}
                  disabled={!userAnswer}
                  className="mt-3 w-full py-3 px-6 bg-gold text-white rounded-lg font-medium hover:bg-gold-dark disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                >
                  {t.lesson.submit}
                </button>
              </div>
            )}

            {currentExercise.type === 'sentence-builder' && (
              <div>
                <div className="bg-gray-50 p-4 rounded-lg mb-4 min-h-[60px]">
                  {sentenceWords.length > 0 ? (
                    <p className="text-lg">{sentenceWords.join(' ')}</p>
                  ) : (
                    <p className="text-gray-400">{t.lesson.selectWords}</p>
                  )}
                </div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {availableWords.map((word, index) => (
                    <button
                      key={index}
                      onClick={() => handleSentenceBuilderWord(word)}
                      className="px-4 py-2 bg-parchment-100 hover:bg-parchment-200 rounded-lg font-medium transition-colors"
                    >
                      {word}
                    </button>
                  ))}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={handleSentenceBuilderClear}
                    className="flex-1 py-2 px-4 bg-gray-200 hover:bg-gray-300 rounded-lg font-medium transition-colors"
                  >
                    {t.lesson.clear}
                  </button>
                  <button
                    onClick={handleSentenceBuilderSubmit}
                    disabled={sentenceWords.length === 0}
                    className="flex-1 py-2 px-4 bg-gold text-white rounded-lg font-medium hover:bg-gold-dark disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                  >
                    {t.lesson.submit}
                  </button>
                </div>
              </div>
            )}

            {(currentExercise.type === 'meaning-recognition' || currentExercise.type === 'correct-usage') && (
              <div className="space-y-2">
                {currentExercise.options?.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswer(option)}
                    className="w-full py-3 px-6 bg-gray-100 hover:bg-parchment-100 rounded-lg text-left font-medium transition-colors"
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {!showFeedback && attemptCount > 0 && attemptCount < 3 && (
          <div className="mt-4 p-3 bg-yellow-50 text-yellow-800 rounded-lg text-sm">
            {t.lesson.attempt} {attemptCount} {t.lesson.of} 3. {t.lesson.tryAgain}
          </div>
        )}

        {showFeedback && (
          <div className="space-y-4">
            <div
              className={`flex items-center gap-3 p-4 rounded-lg ${isCorrect ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}
            >
              {isCorrect ? <CheckCircle2 className="w-6 h-6" /> : <XCircle className="w-6 h-6" />}
              <div>
                <p className="font-semibold">{isCorrect ? t.lesson.excellent : t.lesson.notQuiteRight}</p>
                {!isCorrect && showCorrectAnswer && <p className="text-sm mt-1">{t.lesson.theCorrectAnswerIs}: {currentExercise.correctAnswer}</p>}
              </div>
            </div>

            <button
              onClick={handleNext}
              className="w-full py-3 px-6 bg-gold text-white rounded-lg font-medium hover:bg-gold-dark transition-colors"
            >
              {currentIndex < exercises.length - 1 ? t.lesson.nextExercise : t.lesson.continueBtn}
            </button>
          </div>
        )}
      </div>

      <div className="mt-4 text-center text-sm text-gray-600">
        {t.lesson.score}: {score.correct} / {score.total}
      </div>
    </div>
  );
}
