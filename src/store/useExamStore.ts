import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { OptionKey, TestAttemptRecord } from '../types/mcq';
import { QUESTIONS_BY_ID } from '../data/questionBank';

export interface QuestionProgress {
  selectedAnswer: OptionKey;
  isCorrect: boolean;
  attempts: number;
  lastAttemptAt: number;
}

interface ExamProgressState {
  /** Tracks latest outcome for every attempted question ID */
  questionProgress: Record<string, QuestionProgress>;
  /** Question IDs currently in the incorrect queue (auto-added on wrong, removed when answered right) */
  incorrectIds: string[];
  /** Bookmarked question IDs */
  bookmarkedIds: string[];
  /** Completed unit tests and full mock exams */
  testHistory: TestAttemptRecord[];

  recordAnswer: (questionId: string, selectedAnswer: OptionKey) => boolean;
  recordBatchAnswers: (answers: Record<string, OptionKey>) => void;
  recordTestAttempt: (record: TestAttemptRecord) => void;
  toggleBookmark: (questionId: string) => void;
  removeIncorrect: (questionId: string) => void;
  resetProgress: () => void;
}

export const useExamStore = create<ExamProgressState>()(
  persist(
    (set) => ({
      questionProgress: {},
      incorrectIds: [],
      bookmarkedIds: [],
      testHistory: [],

      recordAnswer: (questionId, selectedAnswer) => {
        const question = QUESTIONS_BY_ID[questionId];
        if (!question) return false;
        const isCorrect = question.correctAnswer === selectedAnswer;

        set((state) => {
          const prev = state.questionProgress[questionId];
          const nextProgress: Record<string, QuestionProgress> = {
            ...state.questionProgress,
            [questionId]: {
              selectedAnswer,
              isCorrect,
              attempts: (prev?.attempts ?? 0) + 1,
              lastAttemptAt: Date.now(),
            },
          };

          let nextIncorrect = state.incorrectIds;
          if (!isCorrect && !nextIncorrect.includes(questionId)) {
            nextIncorrect = [...nextIncorrect, questionId];
          } else if (isCorrect && nextIncorrect.includes(questionId)) {
            nextIncorrect = nextIncorrect.filter((id) => id !== questionId);
          }

          return {
            questionProgress: nextProgress,
            incorrectIds: nextIncorrect,
          };
        });

        return isCorrect;
      },

      recordBatchAnswers: (answers) => {
        const now = Date.now();
        set((state) => {
          const nextProgress = { ...state.questionProgress };
          const incorrectSet = new Set(state.incorrectIds);

          for (const [questionId, selectedAnswer] of Object.entries(answers)) {
            const question = QUESTIONS_BY_ID[questionId];
            if (!question) continue;
            const isCorrect = question.correctAnswer === selectedAnswer;
            const prev = nextProgress[questionId];

            nextProgress[questionId] = {
              selectedAnswer,
              isCorrect,
              attempts: (prev?.attempts ?? 0) + 1,
              lastAttemptAt: now,
            };

            if (isCorrect) {
              incorrectSet.delete(questionId);
            } else {
              incorrectSet.add(questionId);
            }
          }

          return {
            questionProgress: nextProgress,
            incorrectIds: Array.from(incorrectSet),
          };
        });
      },

      recordTestAttempt: (record) => {
        set((state) => ({
          testHistory: [record, ...state.testHistory].slice(0, 50),
        }));
      },

      toggleBookmark: (questionId) => {
        set((state) => {
          const exists = state.bookmarkedIds.includes(questionId);
          return {
            bookmarkedIds: exists
              ? state.bookmarkedIds.filter((id) => id !== questionId)
              : [...state.bookmarkedIds, questionId],
          };
        });
      },

      removeIncorrect: (questionId) => {
        set((state) => ({
          incorrectIds: state.incorrectIds.filter((id) => id !== questionId),
        }));
      },

      resetProgress: () => {
        set({
          questionProgress: {},
          incorrectIds: [],
          bookmarkedIds: [],
          testHistory: [],
        });
      },
    }),
    {
      name: 'oop-mcq-25cse202-storage',
    }
  )
);
