import { useState } from 'react';
import { Phrase } from '../../types';
import { Volume2, ChevronLeft, ChevronRight, Eye, EyeOff, AlertTriangle } from 'lucide-react';

interface PhraseLearningProps {
  phrases: Phrase[];
  onComplete: () => void;
}

export default function PhraseLearning({ phrases, onComplete }: PhraseLearningProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showTranslation, setShowTranslation] = useState(false);

  const currentPhrase = phrases[currentIndex];

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
      setShowTranslation(false);
    }
  };

  const handleNext = () => {
    if (currentIndex < phrases.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setShowTranslation(false);
    }
  };

  const handlePlayAudio = () => {
    const utterance = new SpeechSynthesisUtterance(currentPhrase.phrase);
    utterance.lang = 'en-US';
    utterance.rate = 0.8;
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-gray-800">Learn These Phrases</h2>
          <div className="text-sm text-gray-600">
            Phrase {currentIndex + 1} of {phrases.length}
          </div>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-gold h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentIndex + 1) / phrases.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
        <div className="mb-6 text-center">
          <div className="flex items-center justify-center gap-4 mb-4">
            <h3 className="text-3xl font-bold text-gray-900">{currentPhrase.phrase}</h3>
            <button
              onClick={handlePlayAudio}
              className="p-3 bg-parchment-100 hover:bg-parchment-200 rounded-full transition-colors"
              title="Play pronunciation"
            >
              <Volume2 className="w-6 h-6 text-gold" />
            </button>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-parchment-50 p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800 mb-2">Definition</h4>
            <p className="text-gray-700">{currentPhrase.definition || currentPhrase.meaning}</p>
          </div>

          <div className="bg-green-50 p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800 mb-2">Examples</h4>
            <ul className="space-y-2 text-gray-700 list-disc list-inside">
              <li>{currentPhrase.example_sentence_1}</li>
              <li>{currentPhrase.example_sentence_2}</li>
            </ul>
          </div>

          {currentPhrase.common_mistake && (
            <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-red-900 mb-1">Common Mistake</h4>
                  <p className="text-red-800">{currentPhrase.common_mistake}</p>
                </div>
              </div>
            </div>
          )}

          {currentPhrase.spanish_translation && (
            <div className="bg-gray-50 p-4 rounded-lg">
              <button
                onClick={() => setShowTranslation(!showTranslation)}
                className="flex items-center gap-2 font-semibold text-gray-800 mb-2 hover:text-gold transition-colors"
              >
                {showTranslation ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                Spanish Translation
              </button>
              {showTranslation && <p className="text-gray-700 ml-7">{currentPhrase.spanish_translation}</p>}
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between gap-4">
        <button
          onClick={handlePrevious}
          disabled={currentIndex === 0}
          className="flex items-center gap-2 px-6 py-3 bg-gray-200 hover:bg-gray-300 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
          Previous
        </button>

        {currentIndex === phrases.length - 1 ? (
          <button
            onClick={onComplete}
            className="px-8 py-3 bg-gold text-white rounded-lg font-medium hover:bg-gold-dark transition-colors"
          >
            Let's Practice
          </button>
        ) : (
          <button
            onClick={handleNext}
            className="flex items-center gap-2 px-6 py-3 bg-gold text-white rounded-lg font-medium hover:bg-gold-dark transition-colors"
          >
            Next
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>
    </div>
  );
}
