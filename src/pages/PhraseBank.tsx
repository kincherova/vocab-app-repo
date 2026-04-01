import { useEffect, useState } from 'react';
import { Search, BookOpen, Trash2 } from 'lucide-react';
import type { Phrase } from '../types';
import { useLesson } from '../contexts/LessonContext';
import { useLanguage } from '../contexts/LanguageContext';

export function PhraseBank() {
  const { lessonState, clearReviewedPhrases } = useLesson();
  const { t } = useLanguage();
  const [filteredPhrases, setFilteredPhrases] = useState<Phrase[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    filterPhrases();
  }, [searchQuery, lessonState.reviewedPhrases]);

  function filterPhrases() {
    let filtered = lessonState.reviewedPhrases;

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.phrase.toLowerCase().includes(query) ||
          p.meaning.toLowerCase().includes(query) ||
          (p.example && p.example.toLowerCase().includes(query))
      );
    }

    setFilteredPhrases(filtered);
  }

  const difficultyColors = {
    beginner: 'bg-sepia-light text-parchment-200 border-gold/30',
    intermediate: 'bg-gold/20 text-gold-light border-gold',
    advanced: 'bg-charcoal-light text-parchment-100 border-parchment-500',
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12 bg-charcoal min-h-screen">
      <div className="mb-10">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-5xl font-serif font-semibold text-parchment-100 mb-3 tracking-tight">{t.phraseBank.title}</h1>
            <p className="text-parchment-300 font-sans leading-relaxed">
              {t.phraseBank.subtitle}
            </p>
          </div>
          {lessonState.reviewedPhrases.length > 0 && (
            <button
              onClick={() => {
                if (confirm(t.language === 'es'
                  ? '¿Estás seguro de que deseas borrar todas las frases? Esta acción no se puede deshacer.'
                  : 'Are you sure you want to clear all phrases? This action cannot be undone.')) {
                  clearReviewedPhrases();
                }
              }}
              className="flex items-center gap-2 px-4 py-2 bg-red-900/80 hover:bg-red-900 text-parchment-50 font-sans font-semibold rounded-sm transition-colors shadow-lg"
            >
              <Trash2 className="w-4 h-4" />
              {t.language === 'es' ? 'Limpiar' : 'Clear All'}
            </button>
          )}
        </div>
      </div>

      <div className="mb-8">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gold w-5 h-5" strokeWidth={1.5} />
          <input
            type="text"
            placeholder={t.language === 'es' ? 'Buscar frases...' : 'Search phrases...'}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border border-gold/20 rounded-sm focus:outline-none focus:ring-1 focus:ring-gold focus:border-gold shadow-lg bg-sepia text-parchment-100 font-sans placeholder-parchment-400"
          />
        </div>
      </div>

      {filteredPhrases.length === 0 ? (
        <div className="text-center py-12">
          <BookOpen className="w-16 h-16 text-parchment-400 mx-auto mb-4" strokeWidth={1.5} />
          <h3 className="text-2xl font-serif font-semibold text-parchment-100 mb-2">
            {searchQuery ? (t.language === 'es' ? 'No se encontraron frases' : 'No phrases found') : t.phraseBank.noPhrasesYet}
          </h3>
          <p className="text-parchment-300 font-sans">
            {searchQuery
              ? (t.language === 'es' ? 'Intenta ajustar tu búsqueda' : 'Try adjusting your search')
              : t.phraseBank.startLearning}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filteredPhrases.map((phrase) => {
            const meaning = t.language === 'es' && phrase.meaning_es ? phrase.meaning_es : phrase.meaning;
            const example = t.language === 'es' && phrase.example_es ? phrase.example_es : phrase.example;

            return (
              <div
                key={phrase.id}
                className="bg-sepia rounded-sm border border-gold/20 p-6 hover:shadow-xl transition-all hover:border-gold/40 shadow-lg"
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-2xl font-serif font-semibold text-parchment-100">
                    "{phrase.phrase}"
                  </h3>
                  <span
                    className={`px-3 py-1 text-xs font-sans font-bold rounded-sm border shadow-sm uppercase tracking-wide ${
                      difficultyColors[phrase.difficulty]
                    }`}
                  >
                    {phrase.difficulty}
                  </span>
                </div>

                <p className="text-parchment-300 font-sans mb-4 leading-relaxed">{meaning}</p>

                {example && (
                  <div className="bg-charcoal-light rounded-sm p-4 border border-gold/20">
                    <div className="text-xs font-sans font-semibold text-parchment-400 mb-2 uppercase tracking-wider">
                      {t.language === 'es' ? 'Ejemplo:' : 'Example:'}
                    </div>
                    <p className="text-parchment-200 font-sans italic leading-relaxed">"{example}"</p>
                  </div>
                )}

                <div className="mt-4 flex items-center justify-between">
                  <span className="text-sm font-sans font-medium text-gold bg-gold/10 px-3 py-1 rounded-sm border border-gold/30">
                    {phrase.category}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
