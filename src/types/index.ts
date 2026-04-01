export interface Phrase {
  id: string;
  phrase: string;
  meaning: string;
  meaning_es?: string;
  example?: string;
  example_es?: string;
  definition?: string;
  example_sentence_1?: string;
  example_sentence_2?: string;
  common_mistake?: string;
  spanish_translation?: string;
  audio_url?: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  category: string;
  created_at: string;
}

export interface UserProgress {
  id: string;
  user_id: string;
  phrase_id: string;
  status: 'new' | 'learning' | 'mastered';
  last_reviewed: string;
  next_review: string;
  review_count: number;
  created_at: string;
}

export type Page = 'home' | 'lesson' | 'bank' | 'settings' | 'admin';

export type LessonStep = 'warmup' | 'discovery' | 'learning' | 'core-exercises' | 'optional-exercises' | 'completion';

export type ExerciseType =
  | 'true-false'
  | 'fill-blank'
  | 'multiple-choice'
  | 'cloze'
  | 'sentence-builder'
  | 'meaning-recognition'
  | 'correct-usage';

export interface ExerciseQuestion {
  id: string;
  type: ExerciseType;
  phrase: Phrase;
  question: string;
  options?: string[];
  correctAnswer: string;
  userAnswer?: string;
  isCorrect?: boolean;
}

export interface LessonState {
  currentStep: LessonStep;
  selectedPhrases: Phrase[];
  warmupPhrases: Phrase[];
  discoveryPhrases: Phrase[];
  phrasesToLearn: Phrase[];
  phrasesToRemove: Phrase[];
  completedExercises: string[];
  totalCorrect: number;
  totalQuestions: number;
  reviewedPhrases: Phrase[];
}
