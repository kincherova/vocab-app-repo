import { Phrase } from '../../types';
import { Award, BookOpen, RefreshCw } from 'lucide-react';

interface CompletionScreenProps {
  phrases: Phrase[];
  totalPhrases: number;
  onReview: () => void;
  onNextLesson: () => void;
  onFinish: () => void;
}

export default function CompletionScreen({
  phrases,
  totalPhrases,
  onReview,
  onNextLesson,
  onFinish,
}: CompletionScreenProps) {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4">
          <Award className="w-12 h-12 text-green-600" />
        </div>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Great work today!</h2>
        <p className="text-gray-600">You've completed today's lesson</p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-8 mb-6">
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-parchment-50 p-6 rounded-lg text-center">
            <div className="text-4xl font-bold text-gold mb-2">{phrases.length}</div>
            <div className="text-gray-700 font-medium">Phrases Practiced Today</div>
          </div>
          <div className="bg-green-50 p-6 rounded-lg text-center">
            <div className="text-4xl font-bold text-green-600 mb-2">{totalPhrases}</div>
            <div className="text-gray-700 font-medium">Total Phrases Learned</div>
          </div>
        </div>

        <div className="border-t pt-6">
          <h3 className="font-semibold text-gray-800 mb-4">Today's Phrases:</h3>
          <div className="space-y-3">
            {phrases.map(phrase => (
              <div key={phrase.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                <BookOpen className="w-5 h-5 text-gold mt-0.5" />
                <div>
                  <p className="font-semibold text-gray-800">{phrase.phrase}</p>
                  <p className="text-sm text-gray-600">{phrase.meaning}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <button
          onClick={onReview}
          className="w-full flex items-center justify-center gap-2 py-3 px-6 bg-parchment-100 hover:bg-parchment-200 text-gold-antique rounded-lg font-medium transition-colors"
        >
          <RefreshCw className="w-5 h-5" />
          Review Today's Phrases
        </button>

        <button
          onClick={onNextLesson}
          className="w-full py-3 px-6 bg-gold text-white rounded-lg font-medium hover:bg-gold-dark transition-colors"
        >
          Go to Next Lesson
        </button>

        <button
          onClick={onFinish}
          className="w-full py-3 px-6 bg-gray-200 hover:bg-gray-300 rounded-lg font-medium transition-colors"
        >
          Finish for Today
        </button>
      </div>

      <div className="mt-6 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
        <p className="text-sm text-gray-700">
          <strong>Tip:</strong> Review these phrases tomorrow to strengthen your memory. Spaced repetition is key to
          long-term retention!
        </p>
      </div>
    </div>
  );
}
