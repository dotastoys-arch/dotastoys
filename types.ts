
export type AgeGroup = '3-5' | '6-7' | '8-9';
export type Language = 'nl' | 'en' | 'de' | 'fr' | 'es';

export interface LessonHistoryEntry {
  subjectId: string;
  points: number;
  timestamp: number;
  duration: number; // in seconds
}

export interface QuizQuestion {
  preExplanation: string;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  imagePrompt: string;
  visualHints?: string[];
}

export interface LessonContent {
  storyTitle: string;
  storyText: string;
  quiz: QuizQuestion[];
  imagePrompt: string;
}

export interface Challenge {
  id: string;
  name: string;
  story: string;
  task: string;
  reward: number;
  physicalTip: string;
  category: 'math' | 'language' | 'logic';
  icon: string;
}

export interface UserProfile {
  name: string;
  age: number;
  ageGroup: AgeGroup;
  language: Language;
  points: number;
  avatar: string;
  isSubscribed: boolean;
  dailyGoalTarget: number;
  dailyGoalProgress: number;
  completedSubjectIds: string[];
  history: LessonHistoryEntry[];
  totalPlayTime: number; // cumulative in seconds
}

export const AGE_GROUP_CONFIG = {
  '3-5': {
    label: { nl: 'Peuters & Kleuters', en: 'Toddlers', de: 'Kleinkinderen', fr: 'Tout-petits', es: 'Niños pequeños' },
    theme: 'bg-rose-50',
    accent: 'text-rose-500',
    description: { 
      nl: 'Focus op plaatjes en geluiden.', 
      en: 'Focus on images and sounds.',
      de: 'Fokus auf Bilder und Töne.',
      fr: 'Focus op plaatjes en geluiden.',
      es: 'Enfoque op plaatjes en geluiden.'
    },
    difficulty: {
      nl: 'GEEN tekst voor het kind. Gebruik enkel emoji\'s, kleuren of losse letters als antwoordopties.',
      en: 'NO text for the child. Use only emojis, colors or single letters as answer options.',
      de: 'KEIN Text für das Kind. Verwenden Sie nur Emojis, Farben oder einzelne Buchstaben.',
      fr: 'PAS de texte pour l\'enfant. Utilisez uniquement des emojis, des couleurs ou des lettres simples.',
      es: 'SIN texto para el niño. Use solo emojis, colores o letras sueltas.'
    }
  },
  '6-7': {
    label: { nl: 'Beginnende Lezers', en: 'Early Readers', de: 'Leseanfänger', fr: 'Lecteurs débutants', es: 'Lectores principiantes' },
    theme: 'bg-blue-50',
    accent: 'text-blue-500',
    description: { nl: 'Leren lezen en simpel rekenen.', en: 'Learning to read and basic math.' },
    difficulty: {
      nl: 'Eenvoudig, korte woorden en zinnen. Focus op begrijpend lezen.',
      en: 'Simple, short words and sentences. Focus on reading comprehension.',
      de: 'Einfache, kurze Wörter und Sätze. Fokus auf Leseverständnis.',
      fr: 'Mots et phrases simples. Focus sur la compréhension de lecture.',
      es: 'Palabras y frases sencillas. Foco en comprensión lectora.'
    }
  },
  '8-9': {
    label: { nl: 'Jonge Experts', en: 'Young Experts', de: 'Junge Experten', fr: 'Jeunes experts', es: 'Jóvenes expertos' },
    theme: 'bg-indigo-50',
    accent: 'text-indigo-500',
    description: { nl: 'Ontdek de wereld met feiten.', en: 'Discover the world with facts.' },
    difficulty: {
      nl: 'Uitdagend, rijkere woordenschat, focus op feiten en logica.',
      en: 'Challenging, richer vocabulary, focus on facts and logic.',
      de: 'Herausfordernd, reicher Wortschatz, Fokus auf Fakten und Logik.',
      fr: 'Défiant, vocabulaire riche, focus sur les faits et la logique.',
      es: 'Desafiante, vocabulario rico, foco en hechos en lógica.'
    }
  }
};
