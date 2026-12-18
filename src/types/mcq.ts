export type OptionKey = 'A' | 'B' | 'C' | 'D';

export interface QuestionOptions {
  A: string;
  B: string;
  C?: string;
  D?: string;
}

export interface MCQQuestion {
  id: string;
  unit: 1 | 2 | 3 | 4 | 5;
  question: string;
  options: QuestionOptions;
  correctAnswer: OptionKey;
  explanation: string;
  verified: boolean;
  reviewNote?: string;
}

export interface AnswerKeyEntry {
  correctAnswer: OptionKey;
  explanation: string;
  verified: boolean;
  reviewNote?: string;
}

export interface UnitMeta {
  unit: 1 | 2 | 3 | 4 | 5;
  title: string;
  shortTitle: string;
  description: string;
  totalQuestions: number;
}

export type PracticeMode =
  | 'dashboard'
  | 'unit-test'
  | 'mixed-practice'
  | 'mock-exam'
  | 'practice-all'
  | 'incorrect'
  | 'bookmarks'
  | 'quick-revision'
  | 'audit';

export interface TestAttemptRecord {
  id: string;
  mode: 'unit-test' | 'mixed-practice' | 'mock-exam';
  unit?: number;
  timestamp: number;
  totalQuestions: number;
  correctCount: number;
  incorrectCount: number;
  unattemptedCount: number;
  percentage: number;
  timeTakenSeconds: number;
  unitBreakdown?: Record<number, { correct: number; total: number }>;
}

export interface ExamQuestionItem {
  question: MCQQuestion;
  /** Maps displayed option key (A/B/C/D) -> original option key in question.options */
  optionOrder: OptionKey[];
}
