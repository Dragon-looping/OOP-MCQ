import { motion } from 'framer-motion';
import { ArrowLeft, RotateCcw } from 'lucide-react';
import { ExamQuestionItem, OptionKey } from '../types/mcq';
import { UNIT_METADATA } from '../data/questionBank';
import { QuestionReview } from './QuestionReview';

interface ResultDashboardProps {
  title: string;
  items: ExamQuestionItem[];
  answers: Record<number, OptionKey | undefined>;
  showUnitBreakdown?: boolean;
  onRetry: () => void;
  onRetryIncorrect?: () => void;
  onBackToDashboard: () => void;
}

export function ResultDashboard({
  title,
  items,
  answers,
  showUnitBreakdown = false,
  onRetry,
  onRetryIncorrect,
  onBackToDashboard,
}: ResultDashboardProps) {
  const total = items.length;
  let correct = 0;
  let incorrect = 0;
  let unattempted = 0;

  const unitScores: Record<number, { correct: number; total: number }> = {
    1: { correct: 0, total: 0 },
    2: { correct: 0, total: 0 },
    3: { correct: 0, total: 0 },
    4: { correct: 0, total: 0 },
    5: { correct: 0, total: 0 },
  };

  items.forEach((item, idx) => {
    const u = item.question.unit;
    unitScores[u].total += 1;
    const ans = answers[idx];
    if (!ans) {
      unattempted += 1;
    } else if (ans === item.question.correctAnswer) {
      correct += 1;
      unitScores[u].correct += 1;
    } else {
      incorrect += 1;
    }
  });

  const attempted = correct + incorrect;
  const accuracyPct = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;

  return (
    <div className="min-h-screen bg-[var(--bg-ivory)] text-[var(--text-ink)]">
      <div className="mx-auto max-w-[970px] space-y-10 px-5 py-10 sm:px-6 sm:py-12">
        {/* Top Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--border-warm)] pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent-brick)]">
              PRACTICE SUMMARY
            </p>
            <h1 className="mt-2 font-serif-editorial text-3xl font-bold text-[var(--text-ink)] sm:text-4xl">
              {title}
            </h1>
          </div>

          <div className="text-left sm:text-right">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
              FINAL SCORE
            </p>
            <p className="font-serif-editorial text-5xl font-bold leading-none text-[var(--accent-brick)] sm:text-6xl">
              {correct}
              <span className="text-2xl font-normal text-[var(--text-muted)]">
                /{total}
              </span>
            </p>
          </div>
        </div>

        {/* Minimal Editorial Stat Cards */}
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-2 gap-3 sm:grid-cols-5"
        >
          <div className="border border-[var(--border-warm)] p-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Total Questions
            </p>
            <p className="mt-2 font-serif-editorial text-2xl font-bold text-[var(--text-ink)]">
              {total}
            </p>
          </div>
          <div className="border border-[var(--border-warm)] p-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Correct
            </p>
            <p className="mt-2 font-serif-editorial text-2xl font-bold text-emerald-700 dark:text-emerald-400">
              {correct}
            </p>
          </div>
          <div className="border border-[var(--border-warm)] p-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Incorrect
            </p>
            <p className="mt-2 font-serif-editorial text-2xl font-bold text-[#922E24]">
              {incorrect}
            </p>
          </div>
          <div className="border border-[var(--border-warm)] p-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Unattempted
            </p>
            <p className="mt-2 font-serif-editorial text-2xl font-bold text-[var(--text-ink)]">
              {unattempted}
            </p>
          </div>
          <div className="col-span-2 border border-[var(--border-warm)] p-4 sm:col-span-1">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Accuracy
            </p>
            <p className="mt-2 font-serif-editorial text-2xl font-bold text-[var(--text-ink)]">
              {accuracyPct}%
            </p>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-2 bg-[#922E24] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#F5F2E9] transition-colors hover:bg-[#7B251D]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Practice Again
          </button>
          {incorrect > 0 && onRetryIncorrect && (
            <button
              type="button"
              onClick={onRetryIncorrect}
              className="inline-flex items-center gap-2 border border-[#922E24] px-5 py-2.5 font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#922E24] transition-colors hover:bg-[#922E24]/10"
            >
              Retry Incorrect ({incorrect})
            </button>
          )}
          <button
            type="button"
            onClick={onBackToDashboard}
            className="inline-flex items-center gap-2 border border-[var(--border-warm)] px-5 py-2.5 font-mono text-xs font-medium uppercase tracking-[0.12em] text-[var(--text-ink)] transition-colors hover:border-[var(--text-ink)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Return to Homepage
          </button>
        </div>

        {/* Unit-Wise Breakdown */}
        {showUnitBreakdown && (
          <div className="border border-[var(--border-warm)] p-5">
            <h2 className="mb-4 font-serif-editorial text-lg font-semibold text-[var(--text-ink)]">
              Unit-Wise Performance
            </h2>
            <div className="grid gap-3 sm:grid-cols-5">
              {UNIT_METADATA.map((u) => {
                const stats = unitScores[u.unit];
                if (stats.total === 0) return null;
                const pct = Math.round((stats.correct / stats.total) * 100);
                return (
                  <div
                    key={u.unit}
                    className="border border-[var(--border-warm)] p-3"
                  >
                    <div className="flex items-center justify-between font-mono text-[11px]">
                      <span className="text-[var(--accent-brick)]">
                        UNIT 0{u.unit}
                      </span>
                      <span>
                        {stats.correct}/{stats.total}
                      </span>
                    </div>
                    <p className="mt-1 truncate text-xs text-[var(--text-muted)]">
                      {u.shortTitle}
                    </p>
                    <p className="mt-2 font-mono text-xs font-semibold">
                      {pct}%
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Review all answers */}
        <QuestionReview items={items} answers={answers} />
      </div>
    </div>
  );
}
