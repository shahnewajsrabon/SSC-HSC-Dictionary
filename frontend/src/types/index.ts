export type Category = 'SSC' | 'HSC';

export interface Word {
  id: number;
  word: string;
  definition?: string;
  category: Category;
  subject: string;
  chapter: string;
  synonyms?: string;
  antonyms?: string;
  contextual_sentence?: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  // SRS Fields
  interval?: number;
  repetition?: number;
  efactor?: number;
  next_review?: number; // timestamp
}

export interface QuizQuestion {
  id: number;
  word: string;
  options: string[];
  correctAnswer: string;
  type: 'meaning' | 'synonym' | 'antonym';
}
