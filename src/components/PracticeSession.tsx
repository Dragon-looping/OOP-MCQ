import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Shuffle,
} from 'lucide-react';
import { ALL_QUESTIONS, QUESTIONS_BY_ID } from '../data/questionBank';
import { useExamStore } from '../store/useExamStore';
import { ExamQuestionItem, MCQQuestion, OptionKey } from '../types/mcq';
import { buildOrderedExamItems, shuffleArray } from '../utils/examUtils';
import { QuestionCard } from './QuestionCard';

interface PracticeSessionProps {
  mode: 'practice-all' | 'incorrect' | 'quick-revision';
  onExit: () => void;
}

export function PracticeSession({ mode, onExit }: PracticeSessionProps) {
  const [unitFilter, setUnitFilter] = useState<number | 'all'>('all');
  const [seed, setSeed] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [sessionAnswers, setSessionAnswers] = useState<Record<string, OptionKey>>({});

  const { incorrectIds, bookmarkedIds, toggleBookmark, recordAnswer } =
    useExamStore();

  const items: ExamQuestionItem[] = useMemo(() => {
    void seed;
    let source: MCQQuestion[] = [];
    if (mode === 'practice-all') {
      source =
        unitFilter === 'all'
          ? ALL_QUESTIONS
          : ALL_QUESTIONS.filter((q) => q.unit === unitFilter);
      return buildOrderedExamItems(source);
    }
    if (mode === 'quick-revision') {
      source =
        unitFilter === 'all'
          ? ALL_QUESTIONS
          : ALL_QUESTIONS.filter((q) => q.unit === unitFilter);
      return buildOrderedExamItems(shuffleArray(source));
    }
    source = incorrectIds
      .map((id) => QUESTIONS_BY_ID[id])
      .filter((q): q is MCQQuestion => Boolean(q));
    return buildOrderedExamItems(source);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, unitFilter, seed]);

  const safeIndex = Math.min(currentIndex, Math.max(0, items.length - 1));
  const currentItem = items[safeIndex];

  const handleSelectOption = (option: OptionKey) => {
    if (!currentItem) return;
    const qId = currentItem.question.id;
    if (sessionAnswers[qId]) return;
    setSessionAnswers((prev) => ({ ...prev, [qId]: option }));
    recordAnswer(qId, option);
  };

  const handleReshuffle = () => {
    setSeed((s) => s + 1);
    setCurrentIndex(0);
    setSessionAnswers({});
  };

  const attemptedCount = items.filter((it) => Boolean(sessionAnswers[it.question.id])).length;
  const correctCount = items.filter(
    (it) => sessionAnswers[it.question.id] === it.question.correctAnswer
  ).length;
  const incorrectCount = attemptedCount - correctCount;
  const remainingCount = items.length - attemptedCount;
  const accuracyPct =
    attemptedCount > 0 ? Math.round((correctCount / attemptedCount) * 100) : 0;

  const modeTitle =
    mode === 'practice-all'
      ? 'Practice All Questions'
      : mode === 'quick-revision'
      ? 'Quick Revision'
      : 'Incorrect Questions';

  const modeSubtitle =
    mode === 'practice-all'
      ? 'Self-paced practice with instant answer validation & explanations'
      : mode === 'quick-revision'
      ? 'Randomized draw with immediate answer & explanation reveal'
      : 'Retry questions you previously answered incorrectly';

  return (
    <div className="mx-auto max-w-[970px] space-y-6 px-5 py-8 sm:px-6 sm:py-10">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-warm)] pb-6">
        <div className="flex items-start gap-3">
          <button
            type="button"
            onClick={onExit}
            className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[var(--border-warm)] text-[var(--text-ink)] transition-colors hover:border-[var(--text-ink)]"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-brick)]">
              25CSE202 · SELF-PACED
            </p>
            <h1 className="mt-1 font-serif-editorial text-2xl font-bold text-[var(--text-ink)] sm:text-3xl">
              {modeTitle}
            </h1>
            <p className="mt-1 text-xs text-[var(--text-muted)] sm:text-sm">
              {modeSubtitle}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {mode !== 'incorrect' && (
            <select
              value={unitFilter}
              onChange={(e) => {
                const val = e.target.value;
                setUnitFilter(val === 'all' ? 'all' : Number(val));
                setCurrentIndex(0);
              }}
              className="border border-[var(--border-warm)] bg-[var(--bg-ivory)] px-3 py-2 font-mono text-xs text-[var(--text-ink)] focus:border-[#922E24] focus:outline-none"
            >
              <option value="all">All Units (150)</option>
              <option value="1">Unit 01 (30)</option>
              <option value="2">Unit 02 (30)</option>
              <option value="3">Unit 03 (30)</option>
              <option value="4">Unit 04 (30)</option>
              <option value="5">Unit 05 (30)</option>
            </select>
          )}

          {(mode === 'quick-revision' || mode === 'incorrect') && (
            <button
              type="button"
              onClick={handleReshuffle}
              className="inline-flex items-center gap-1.5 border border-[var(--border-warm)] px-3.5 py-2 font-mono text-xs uppercase tracking-wider text-[var(--text-ink)] transition-colors hover:border-[var(--text-ink)]"
            >
              <Shuffle className="h-3.5 w-3.5 text-[var(--accent-brick)]" />
              {mode === 'incorrect' ? 'Refresh' : 'Shuffle'}
            </button>
          )}
        </div>
      </div>

      {items.length === 0 ? (
        <div className="border border-[var(--border-warm)] p-12 text-center">
          <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-700" />
          <h2 className="mt-3 font-serif-editorial text-xl font-semibold text-[var(--text-ink)]">
            No Incorrect Questions Pending
          </h2>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            You have cleared all recorded mistakes or have not missed any questions yet.
          </p>
          <button
            type="button"
            onClick={onExit}
            className="mt-5 bg-[#922E24] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#F5F2E9] hover:bg-[#7B251D]"
          >
            Return to Homepage
          </button>
        </div>
      ) : (
        <>
          {/* Live Progress Strip */}
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border border-[var(--border-warm)] bg-[var(--bg-surface)]/45 px-4 py-2.5 font-mono text-[11px] uppercase tracking-wider">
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

          <QuestionCard
            item={currentItem}
            questionNumber={safeIndex + 1}
            totalQuestions={items.length}
            selectedOption={sessionAnswers[currentItem.question.id]}
            onSelectOption={handleSelectOption}
            onNextQuestion={() =>
              setCurrentIndex((i) => Math.min(items.length - 1, i + 1))
            }
            hasNext={safeIndex < items.length - 1}
            isBookmarked={bookmarkedIds.includes(currentItem.question.id)}
            onToggleBookmark={() => toggleBookmark(currentItem.question.id)}
          />

          <div className="flex items-center justify-between border border-[var(--border-warm)] p-3.5">
            <button
              type="button"
              disabled={safeIndex === 0}
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1.5 border border-[var(--border-warm)] px-4 py-2 font-mono text-xs uppercase tracking-wider text-[var(--text-ink)] transition-colors hover:border-[var(--text-ink)] disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              Previous
            </button>

            <span className="font-mono text-xs text-[var(--text-muted)]">
              {safeIndex + 1} / {items.length}
            </span>

            <button
              type="button"
              disabled={safeIndex >= items.length - 1}
              onClick={() =>
                setCurrentIndex((i) => Math.min(items.length - 1, i + 1))
              }
              className="inline-flex items-center gap-1.5 bg-[#922E24] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#F5F2E9] transition-colors hover:bg-[#7B251D] disabled:cursor-not-allowed disabled:opacity-35"
            >
              Next
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </>
      )}
    </div>
  );
}
