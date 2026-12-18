import { useCallback, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  ALL_QUESTIONS,
  UNIT_METADATA,
  getQuestionsByUnit,
} from '../data/questionBank';
import { useExamStore } from '../store/useExamStore';
import { ExamQuestionItem, OptionKey } from '../types/mcq';
import {
  buildOrderedExamItems,
  buildRandomizedExamItems,
  buildStratifiedMixedItems,
} from '../utils/examUtils';
import { ExamHeader } from './ExamHeader';
import { QuestionCard } from './QuestionCard';
import { QuestionPalette } from './QuestionPalette';
import { ResultDashboard } from './ResultDashboard';

interface ExamSessionProps {
  mode: 'unit-test' | 'mixed-practice' | 'mock-exam';
  unit?: 1 | 2 | 3 | 4 | 5;
  mixedCount?: number;
  onExit: () => void;
  onRetryIncorrect?: () => void;
}

export function ExamSession({
  mode,
  unit,
  mixedCount = 20,
  onExit,
  onRetryIncorrect,
}: ExamSessionProps) {
  const [sessionSeed, setSessionSeed] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, OptionKey | undefined>>({});
  const [visited, setVisited] = useState<Set<number>>(() => new Set([0]));
  const [markedForReview, setMarkedForReview] = useState<Set<number>>(() => new Set());
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    bookmarkedIds,
    toggleBookmark,
    recordAnswer,
    recordTestAttempt,
  } = useExamStore();

  const items: ExamQuestionItem[] = useMemo(() => {
    void sessionSeed;
    if (mode === 'mock-exam') {
      return buildRandomizedExamItems(ALL_QUESTIONS);
    }
    if (mode === 'mixed-practice') {
      const perUnit = Math.max(1, Math.floor(mixedCount / 5));
      return buildStratifiedMixedItems(ALL_QUESTIONS, perUnit);
    }
    const unitQs = getQuestionsByUnit(unit ?? 1);
    return buildOrderedExamItems(unitQs);
  }, [mode, unit, mixedCount, sessionSeed]);

  const unitMeta = unit ? UNIT_METADATA.find((u) => u.unit === unit) : undefined;
  const title =
    mode === 'mock-exam'
      ? 'Full Practice Bank'
      : mode === 'mixed-practice'
      ? `Mixed Practice (${items.length} Questions)`
      : `Unit 0${unit}: ${unitMeta?.shortTitle ?? ''}`;
  const subtitle =
    mode === 'mock-exam'
      ? '25CSE202 · 150 Questions · Self-Paced'
      : mode === 'mixed-practice'
      ? '25CSE202 · 4 Questions Per Unit · Self-Paced'
      : `25CSE202 · ${items.length} Questions · Self-Paced`;

  const goToQuestion = useCallback((idx: number) => {
    setCurrentIndex(idx);
    setVisited((prev) => {
      if (prev.has(idx)) return prev;
      const next = new Set(prev);
      next.add(idx);
      return next;
    });
  }, []);

  const handleSelectOption = (option: OptionKey) => {
    if (answers[currentIndex]) return; // Locked permanently for this session
    const item = items[currentIndex];
    if (!item) return;

    setAnswers((prev) => ({ ...prev, [currentIndex]: option }));
    recordAnswer(item.question.id, option);
  };

  const handleToggleMark = () => {
    setMarkedForReview((prev) => {
      const next = new Set(prev);
      if (next.has(currentIndex)) next.delete(currentIndex);
      else next.add(currentIndex);
      return next;
    });
  };

  const handleFinishSession = useCallback(() => {
    if (isSubmitted) return;
    setIsSubmitted(true);

    let correctCount = 0;
    let incorrectCount = 0;
    let unattemptedCount = 0;

    const unitBreakdown: Record<number, { correct: number; total: number }> = {
      1: { correct: 0, total: 0 },
      2: { correct: 0, total: 0 },
      3: { correct: 0, total: 0 },
      4: { correct: 0, total: 0 },
      5: { correct: 0, total: 0 },
    };

    items.forEach((item, idx) => {
      const ans = answers[idx];
      const u = item.question.unit;
      unitBreakdown[u].total += 1;

      if (!ans) {
        unattemptedCount += 1;
      } else if (ans === item.question.correctAnswer) {
        correctCount += 1;
        unitBreakdown[u].correct += 1;
      } else {
        incorrectCount += 1;
      }
    });

    recordTestAttempt({
      id: `${mode}-${Date.now()}`,
      mode,
      unit,
      timestamp: Date.now(),
      totalQuestions: items.length,
      correctCount,
      incorrectCount,
      unattemptedCount,
      percentage:
        items.length > 0 ? Math.round((correctCount / items.length) * 100) : 0,
      timeTakenSeconds: 0,
      unitBreakdown:
        mode === 'mock-exam' || mode === 'mixed-practice'
          ? unitBreakdown
          : undefined,
    });
  }, [isSubmitted, items, answers, mode, unit, recordTestAttempt]);

  const handleRetry = () => {
    setSessionSeed((s) => s + 1);
    setCurrentIndex(0);
    setAnswers({});
    setVisited(new Set([0]));
    setMarkedForReview(new Set());
    setIsSubmitted(false);
  };

  if (isSubmitted) {
    return (
      <ResultDashboard
        title={title}
        items={items}
        answers={answers}
        showUnitBreakdown={mode === 'mock-exam' || mode === 'mixed-practice'}
        onRetry={handleRetry}
        onRetryIncorrect={onRetryIncorrect}
        onBackToDashboard={onExit}
      />
    );
  }

  const currentItem = items[currentIndex];
  const attemptedCount = Object.values(answers).filter(Boolean).length;
  const correctCount = items.filter(
    (it, idx) => answers[idx] && answers[idx] === it.question.correctAnswer
  ).length;
  const incorrectCount = attemptedCount - correctCount;
  const remainingCount = items.length - attemptedCount;
  const accuracyPct =
    attemptedCount > 0 ? Math.round((correctCount / attemptedCount) * 100) : 0;

  return (
    <div className="min-h-screen bg-[var(--bg-ivory)] text-[var(--text-ink)]">
      <ExamHeader
        title={title}
        subtitle={subtitle}
        currentIndex={currentIndex}
        totalQuestions={items.length}
        onExit={onExit}
        onFinishClick={handleFinishSession}
      />

      {/* Live Progress Strip */}
      <div className="border-b border-[var(--border-warm)] bg-[var(--bg-surface)]/45">
        <div className="mx-auto flex max-w-[970px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-2.5 font-mono text-[11px] uppercase tracking-wider sm:px-6">
          <span>
            Attempted: <strong className="text-[var(--text-ink)]">{attemptedCount}</strong>
          </span>
          <span className="text-emerald-700 dark:text-emerald-400">
            Correct: <strong>{correctCount}</strong>
          </span>
          <span className="text-[#922E24]">
            Incorrect: <strong>{incorrectCount}</strong>
          </span>
          <span className="text-[var(--text-muted)]">
            Remaining: <strong className="text-[var(--text-ink)]">{remainingCount}</strong>
          </span>
          <span>
            Accuracy: <strong className="text-[var(--text-ink)]">{accuracyPct}%</strong>
          </span>
        </div>
      </div>

      <main className="mx-auto grid max-w-[970px] gap-6 px-5 py-8 sm:px-6 lg:grid-cols-[1fr_270px]">
        <div className="space-y-4">
          {currentItem && (
            <QuestionCard
              item={currentItem}
              questionNumber={currentIndex + 1}
              totalQuestions={items.length}
              selectedOption={answers[currentIndex]}
              onSelectOption={handleSelectOption}
              onNextQuestion={() => goToQuestion(currentIndex + 1)}
              hasNext={currentIndex < items.length - 1}
              isBookmarked={bookmarkedIds.includes(currentItem.question.id)}
              onToggleBookmark={() => toggleBookmark(currentItem.question.id)}
              isMarkedForReview={markedForReview.has(currentIndex)}
              onToggleMarkForReview={handleToggleMark}
            />
          )}

          {/* Bottom Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 border border-[var(--border-warm)] p-3.5">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => goToQuestion(currentIndex - 1)}
              className="inline-flex items-center gap-1.5 border border-[var(--border-warm)] px-4 py-2 font-mono text-xs uppercase tracking-wider text-[var(--text-ink)] transition-colors hover:border-[var(--text-ink)] disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              Previous
            </button>

            <div className="flex items-center gap-2">
              {currentIndex < items.length - 1 ? (
                <button
                  type="button"
                  onClick={() => goToQuestion(currentIndex + 1)}
                  className="inline-flex items-center gap-1.5 bg-[#922E24] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#F5F2E9] transition-colors hover:bg-[#7B251D]"
                >
                  Next
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleFinishSession}
                  className="bg-[#922E24] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#F5F2E9] transition-colors hover:bg-[#7B251D]"
                >
                  View Final Summary
                </button>
              )}
            </div>
          </div>
        </div>

        <aside className="lg:sticky lg:top-20 lg:self-start">
          <QuestionPalette
            items={items}
            currentIndex={currentIndex}
            visited={visited}
            answers={answers}
            markedForReview={markedForReview}
            onSelect={goToQuestion}
          />
        </aside>
      </main>
    </div>
  );
}
