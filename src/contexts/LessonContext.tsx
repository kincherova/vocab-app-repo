import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { LessonState, LessonStep, Phrase } from '../types';

interface LessonContextType {
  lessonState: LessonState;
  setCurrentStep: (step: LessonStep) => void;
  setSelectedPhrases: (phrases: Phrase[]) => void;
  setWarmupPhrases: (phrases: Phrase[]) => void;
  setDiscoveryPhrases: (phrases: Phrase[]) => void;
  addPhraseToLearn: (phrase: Phrase) => void;
  addPhraseToRemove: (phrase: Phrase) => void;
  markExerciseCompleted: (exerciseId: string) => void;
  updateScore: (correct: number, total: number) => void;
  addReviewedPhrase: (phrase: Phrase) => void;
  resetLesson: () => void;
  clearReviewedPhrases: () => void;
}

const LessonContext = createContext<LessonContextType | undefined>(undefined);

const initialState: LessonState = {
  currentStep: 'warmup',
  selectedPhrases: [],
  warmupPhrases: [],
  discoveryPhrases: [],
  phrasesToLearn: [],
  phrasesToRemove: [],
  completedExercises: [],
  totalCorrect: 0,
  totalQuestions: 0,
  reviewedPhrases: [],
};

export function LessonProvider({ children }: { children: ReactNode }) {
  const [lessonState, setLessonState] = useState<LessonState>(() => {
    const saved = localStorage.getItem('reviewedPhrases');
    if (saved) {
      try {
        const reviewedPhrases = JSON.parse(saved);
        return { ...initialState, reviewedPhrases };
      } catch {
        return initialState;
      }
    }
    return initialState;
  });

  const setCurrentStep = (step: LessonStep) => {
    setLessonState(prev => ({ ...prev, currentStep: step }));
  };

  const setSelectedPhrases = (phrases: Phrase[]) => {
    setLessonState(prev => ({ ...prev, selectedPhrases: phrases }));
  };

  const setWarmupPhrases = (phrases: Phrase[]) => {
    setLessonState(prev => ({ ...prev, warmupPhrases: phrases }));
  };

  const setDiscoveryPhrases = (phrases: Phrase[]) => {
    setLessonState(prev => ({ ...prev, discoveryPhrases: phrases }));
  };

  const addPhraseToLearn = (phrase: Phrase) => {
    setLessonState(prev => ({
      ...prev,
      phrasesToLearn: [...prev.phrasesToLearn.filter(p => p.id !== phrase.id), phrase],
    }));
  };

  const addPhraseToRemove = (phrase: Phrase) => {
    setLessonState(prev => ({
      ...prev,
      phrasesToRemove: [...prev.phrasesToRemove.filter(p => p.id !== phrase.id), phrase],
    }));
  };

  const markExerciseCompleted = (exerciseId: string) => {
    setLessonState(prev => ({
      ...prev,
      completedExercises: [...prev.completedExercises, exerciseId],
    }));
  };

  const updateScore = (correct: number, total: number) => {
    setLessonState(prev => ({
      ...prev,
      totalCorrect: prev.totalCorrect + correct,
      totalQuestions: prev.totalQuestions + total,
    }));
  };

  const addReviewedPhrase = (phrase: Phrase) => {
    setLessonState(prev => {
      const exists = prev.reviewedPhrases.some(p => p.id === phrase.id);
      if (exists) return prev;
      const updated = {
        ...prev,
        reviewedPhrases: [...prev.reviewedPhrases, phrase],
      };
      localStorage.setItem('reviewedPhrases', JSON.stringify(updated.reviewedPhrases));
      return updated;
    });
  };

  const resetLesson = () => {
    setLessonState(prev => ({
      ...initialState,
      reviewedPhrases: prev.reviewedPhrases,
    }));
  };

  const clearReviewedPhrases = () => {
    localStorage.removeItem('reviewedPhrases');
    setLessonState(prev => ({
      ...prev,
      reviewedPhrases: [],
    }));
  };

  return (
    <LessonContext.Provider
      value={{
        lessonState,
        setCurrentStep,
        setSelectedPhrases,
        setWarmupPhrases,
        setDiscoveryPhrases,
        addPhraseToLearn,
        addPhraseToRemove,
        markExerciseCompleted,
        updateScore,
        addReviewedPhrase,
        resetLesson,
        clearReviewedPhrases,
      }}
    >
      {children}
    </LessonContext.Provider>
  );
}

export function useLesson() {
  const context = useContext(LessonContext);
  if (context === undefined) {
    throw new Error('useLesson must be used within a LessonProvider');
  }
  return context;
}
