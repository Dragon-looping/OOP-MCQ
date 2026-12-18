import { ExamQuestionItem, MCQQuestion, OptionKey } from '../types/mcq';

/** Fisher-Yates shuffle returning a new array */
export function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/** Build randomized exam items with randomized option order (only for non-empty options) */
export function buildRandomizedExamItems(questions: MCQQuestion[]): ExamQuestionItem[] {
  const shuffledQuestions = shuffleArray(questions);
  return shuffledQuestions.map((question) => {
    const availableKeys = (['A', 'B', 'C', 'D'] as OptionKey[]).filter(
      (k) => Boolean(question.options[k])
    );
    return {
      question,
      optionOrder: shuffleArray(availableKeys),
    };
  });
}

/** Build ordered exam items preserving A, B, C, D order */
export function buildOrderedExamItems(questions: MCQQuestion[]): ExamQuestionItem[] {
  return questions.map((question) => {
    const availableKeys = (['A', 'B', 'C', 'D'] as OptionKey[]).filter(
      (k) => Boolean(question.options[k])
    );
    return {
      question,
      optionOrder: availableKeys,
    };
  });
}

/**
 * Stratified Random Draw: picks `perUnit` random questions from each of the 5 units,
 * then shuffles the combined set and each question's options.
 */
export function buildStratifiedMixedItems(
  allQuestions: MCQQuestion[],
  perUnit: number
): ExamQuestionItem[] {
  const drawn: MCQQuestion[] = [];
  for (let u = 1; u <= 5; u++) {
    const unitPool = shuffleArray(allQuestions.filter((q) => q.unit === u));
    drawn.push(...unitPool.slice(0, perUnit));
  }
  return buildRandomizedExamItems(drawn);
}

export function formatDuration(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(clamped / 3600);
  const mins = Math.floor((clamped % 3600) / 60);
  const secs = clamped % 60;
  const pad = (n: number) => n.toString().padStart(2, '0');
  if (hrs > 0) {
    return `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
  }
  return `${pad(mins)}:${pad(secs)}`;
}
