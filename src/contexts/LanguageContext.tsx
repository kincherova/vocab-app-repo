import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Language = 'en' | 'es';

interface Translations {
  nav: {
    home: string;
    todaysLesson: string;
    phraseBank: string;
    settings: string;
  };
  home: {
    title: string;
    subtitle: string;
    startLesson: string;
    continueLesson: string;
    phrasesLearned: string;
    currentStreak: string;
    days: string;
    weeklyRecall: string;
    takeTest: string;
    viewResults: string;
  };
  lesson: {
    warmupReview: string;
    phraseDiscovery: string;
    learning: string;
    coreExercises: string;
    optionalExercises: string;
    completion: string;
    startLesson: string;
    nextPhrase: string;
    submit: string;
    iDontKnow: string;
    correct: string;
    wellDone: string;
    nailedIt: string;
    yes: string;
    perfect: string;
    excellent: string;
    greatJob: string;
    spotOn: string;
    notQuiteRight: string;
    addedToList: string;
    loading: string;
    completePhrase: string;
    whatDoesItMean: string;
    typeYourAnswer: string;
    fillInTheBlank: string;
    buildThisSentence: string;
    selectCorrectMeaning: string;
    whichSentenceCorrect: string;
    theCorrectAnswerIs: string;
    phraseAddedToLesson: string;
    attempt: string;
    of: string;
    tryAgain: string;
    nextExercise: string;
    continueBtn: string;
    score: string;
    exercise: string;
    clear: string;
    selectWords: string;
    great: string;
    readyToLearn: string;
    phrasesSelected: string;
    lessonSteps: {
      warmup: string;
      discover: string;
      study: string;
      practice: string;
      extra: string;
    };
  };
  phraseBank: {
    title: string;
    subtitle: string;
    noPhrasesYet: string;
    startLearning: string;
    phrasesReviewed: string;
  };
  settings: {
    title: string;
    accountSettings: string;
    signOut: string;
  };
  auth: {
    welcomeBack: string;
    createAccount: string;
    email: string;
    password: string;
    signIn: string;
    signUp: string;
    alreadyHaveAccount: string;
    needAccount: string;
    signingIn: string;
    signingUp: string;
  };
  common: {
    loading: string;
    error: string;
    success: string;
    cancel: string;
    continue: string;
    back: string;
    next: string;
    finish: string;
  };
}

const translations: Record<Language, Translations> = {
  en: {
    nav: {
      home: 'Home',
      todaysLesson: "Today's Lesson",
      phraseBank: 'Phrase Bank',
      settings: 'Settings',
    },
    home: {
      title: 'Your English Journey',
      subtitle: 'Learn 5 new phrases every day',
      startLesson: "Start Today's Lesson",
      continueLesson: 'Continue Lesson',
      phrasesLearned: 'Phrases Learned',
      currentStreak: 'Current Streak',
      days: 'days',
      weeklyRecall: 'Weekly Recall Test',
      takeTest: 'Take Test',
      viewResults: 'View Results',
    },
    lesson: {
      warmupReview: 'Warm-up Review',
      phraseDiscovery: 'Phrase Discovery',
      learning: 'Learning',
      coreExercises: 'Core Exercises',
      optionalExercises: 'Optional Exercises',
      completion: 'Completion',
      startLesson: "Start Today's Lesson",
      nextPhrase: 'Next phrase',
      submit: 'Submit',
      iDontKnow: "I don't know",
      correct: 'Correct!',
      wellDone: 'Well done!',
      nailedIt: 'Nailed it!',
      yes: 'Yes!',
      perfect: 'Perfect!',
      excellent: 'Excellent!',
      greatJob: 'Great job!',
      spotOn: 'Spot on!',
      notQuiteRight: 'Not quite right',
      addedToList: 'Added to the list',
      loading: 'Loading lesson...',
      completePhrase: 'Complete the phrase',
      whatDoesItMean: 'What does it mean?',
      typeYourAnswer: 'Type your answer...',
      fillInTheBlank: 'Fill in the blank',
      buildThisSentence: 'Build this sentence using',
      selectCorrectMeaning: 'Select the correct meaning of',
      whichSentenceCorrect: 'Which sentence uses',
      theCorrectAnswerIs: 'The correct answer is',
      phraseAddedToLesson: 'This phrase has been added to today\'s lesson',
      attempt: 'Attempt',
      of: 'of',
      tryAgain: 'Try again!',
      nextExercise: 'Next Exercise',
      continueBtn: 'Continue',
      score: 'Score',
      exercise: 'Exercise',
      clear: 'Clear',
      selectWords: 'Select words to build the sentence...',
      great: 'Great!',
      readyToLearn: 'Ok, we are ready to learn today\'s portion of English!',
      phrasesSelected: 'phrases selected',
      lessonSteps: {
        warmup: 'Warm-up review with quick exercises',
        discover: 'Discover and select 5 phrases to learn',
        study: 'Study each phrase with examples and tips',
        practice: 'Practice with interactive exercises',
        extra: 'Optional extra practice',
      },
    },
    phraseBank: {
      title: 'Phrase Bank',
      subtitle: 'All the phrases you have reviewed',
      noPhrasesYet: 'No phrases yet',
      startLearning: 'Complete a lesson to see your reviewed phrases here.',
      phrasesReviewed: 'phrases reviewed',
    },
    settings: {
      title: 'Settings',
      accountSettings: 'Account Settings',
      signOut: 'Sign Out',
    },
    auth: {
      welcomeBack: 'Welcome Back',
      createAccount: 'Create Account',
      email: 'Email',
      password: 'Password',
      signIn: 'Sign In',
      signUp: 'Sign Up',
      alreadyHaveAccount: 'Already have an account?',
      needAccount: "Don't have an account?",
      signingIn: 'Signing in...',
      signingUp: 'Signing up...',
    },
    common: {
      loading: 'Loading...',
      error: 'Error',
      success: 'Success',
      cancel: 'Cancel',
      continue: 'Continue',
      back: 'Back',
      next: 'Next',
      finish: 'Finish',
    },
  },
  es: {
    nav: {
      home: 'Inicio',
      todaysLesson: 'Lección de Hoy',
      phraseBank: 'Banco de Frases',
      settings: 'Configuración',
    },
    home: {
      title: 'Tu Viaje en Inglés',
      subtitle: 'Aprende 5 nuevas frases cada día',
      startLesson: 'Comenzar Lección de Hoy',
      continueLesson: 'Continuar Lección',
      phrasesLearned: 'Frases Aprendidas',
      currentStreak: 'Racha Actual',
      days: 'días',
      weeklyRecall: 'Prueba Semanal de Recordatorio',
      takeTest: 'Tomar Prueba',
      viewResults: 'Ver Resultados',
    },
    lesson: {
      warmupReview: '¿Sabes qué significa?',
      phraseDiscovery: 'Descubrimiento de Frases',
      learning: 'Aprendizaje',
      coreExercises: 'Ejercicios Principales',
      optionalExercises: 'Ejercicios Opcionales',
      completion: 'Finalización',
      startLesson: 'Comenzar Lección de Hoy',
      nextPhrase: 'Siguiente frase',
      submit: 'Enviar',
      iDontKnow: 'No lo sé',
      correct: '¡Correcto!',
      wellDone: '¡Bien hecho!',
      nailedIt: '¡Lo lograste!',
      yes: '¡Sí!',
      perfect: '¡Perfecto!',
      excellent: '¡Excelente!',
      greatJob: '¡Buen trabajo!',
      spotOn: '¡Exacto!',
      notQuiteRight: 'No es del todo correcto',
      addedToList: 'Agregado a la lista',
      loading: 'Cargando lección...',
      completePhrase: 'Completa la frase',
      whatDoesItMean: '¿Qué significa?',
      typeYourAnswer: 'Escribe tu respuesta...',
      fillInTheBlank: 'Completa el espacio',
      buildThisSentence: 'Construye esta oración usando',
      selectCorrectMeaning: 'Selecciona el significado correcto de',
      whichSentenceCorrect: '¿Qué oración usa',
      theCorrectAnswerIs: 'La respuesta correcta es',
      phraseAddedToLesson: 'Esta frase ha sido agregada a la lección de hoy',
      attempt: 'Intento',
      of: 'de',
      tryAgain: '¡Inténtalo de nuevo!',
      nextExercise: 'Siguiente Ejercicio',
      continueBtn: 'Continuar',
      score: 'Puntuación',
      exercise: 'Ejercicio',
      clear: 'Limpiar',
      selectWords: 'Selecciona palabras para construir la oración...',
      great: '¡Genial!',
      readyToLearn: '¡Ok, estamos listos para aprender la porción de inglés de hoy!',
      phrasesSelected: 'frases seleccionadas',
      lessonSteps: {
        warmup: 'Repaso de calentamiento con ejercicios rápidos',
        discover: 'Descubre y selecciona 5 frases para aprender',
        study: 'Estudia cada frase con ejemplos y consejos',
        practice: 'Practica con ejercicios interactivos',
        extra: 'Práctica extra opcional',
      },
    },
    phraseBank: {
      title: 'Banco de Frases',
      subtitle: 'Todas las frases que has repasado',
      noPhrasesYet: 'Aún no hay frases',
      startLearning: 'Completa una lección para ver tus frases repasadas aquí.',
      phrasesReviewed: 'frases repasadas',
    },
    settings: {
      title: 'Configuración',
      accountSettings: 'Configuración de Cuenta',
      signOut: 'Cerrar Sesión',
    },
    auth: {
      welcomeBack: 'Bienvenido de Nuevo',
      createAccount: 'Crear Cuenta',
      email: 'Correo Electrónico',
      password: 'Contraseña',
      signIn: 'Iniciar Sesión',
      signUp: 'Registrarse',
      alreadyHaveAccount: '¿Ya tienes una cuenta?',
      needAccount: '¿No tienes una cuenta?',
      signingIn: 'Iniciando sesión...',
      signingUp: 'Registrándose...',
    },
    common: {
      loading: 'Cargando...',
      error: 'Error',
      success: 'Éxito',
      cancel: 'Cancelar',
      continue: 'Continuar',
      back: 'Atrás',
      next: 'Siguiente',
      finish: 'Finalizar',
    },
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('language');
    return (saved as Language) || 'en';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('language', lang);
  };

  const value = {
    language,
    setLanguage,
    t: translations[language],
  };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}
