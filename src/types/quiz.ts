export interface Question {
  id: string;
  type: 'single-choice' | 'multiple-choice' | 'true-false' | 'fill-blank';
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
  question: string;
  options?: string[];
  correctAnswer: string | string[];
  explanation?: string;
  timeLimit?: number;
}

export interface QuizState {
  questions: Question[];
  currentQuestionIndex: number;
  selectedAnswers: Record<string, string | string[]>;
  score: number;
  timeRemaining: number;
  isActive: boolean;
  isCompleted: boolean;
  category: string;
}

export interface QuizResult {
  score: number;
  totalQuestions: number;
  percentage: number;
  timeSpent: number;
  category: string;
  correctAnswers: number;
  incorrectAnswers: number;
}