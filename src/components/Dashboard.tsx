import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { ALL_QUESTIONS, UNIT_METADATA } from '../data/questionBank';
import { useExamStore } from '../store/useExamStore';
import { PracticeMode } from '../types/mcq';

interface DashboardProps {
  onStartUnitTest: (unit: 1 | 2 | 3 | 4 | 5) => void;
  onStartMixedPractice: () => void;
  onNavigateMode: (mode: PracticeMode) => void;
}

const ROMAN_NUMERALS: Record<number, string> = {
  1: 'I',
  2: 'II',
  3: 'III',
  4: 'IV',
  5: 'V',
};

export function Dashboard({
  onStartUnitTest,
  onStartMixedPractice,
  onNavigateMode,
}: DashboardProps) {
  const { questionProgress, incorrectIds, bookmarkedIds } = useExamStore();

  const totalQuestions = ALL_QUESTIONS.length;
  const totalUnits = UNIT_METADATA.length;
  const attemptedEntries = Object.values(questionProgress);
  const attemptedCount = attemptedEntries.length;
  const correctCount = attemptedEntries.filter((p) => p.isCorrect).length;
  const accuracyPct =
    attemptedCount > 0 ? Math.round((correctCount / attemptedCount) * 100) : null;

  return (
    <main className="mx-auto max-w-[970px] px-5 py-10 sm:px-6 sm:py-14">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="border-b border-[var(--border-warm)] pb-10"
      >
        <div className="mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent-brick)]">
          <span>OOP SEE MCQ</span>
          <span className="text-[var(--border-warm)]">/</span>
          <span className="text-[var(--text-muted)]">25CSE202</span>
        </div>

        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="space-y-4">
            <h1 className="font-serif-editorial text-[42px] font-bold uppercase leading-[1.02] tracking-tight text-[var(--text-ink)] sm:text-[54px] md:text-[62px]">
              OBJECT ORIENTED
              <br />
              PROGRAMMING.
            </h1>
            <p className="font-serif-display text-lg italic text-[var(--text-muted)] sm:text-xl">
              Practice. Understand. Master Object Oriented Programming.
            </p>
          </div>

          <div className="shrink-0 text-left md:text-right">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-ink)]">
              0{totalUnits} UNITS / {totalQuestions} QUESTIONS
            </p>
            {attemptedCount > 0 && (
              <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                {attemptedCount} ATTEMPTED · {accuracyPct}% ACCURACY
              </p>
            )}
          </div>
        </div>
      </motion.section>

      {/* Main Two-Column Composition */}
      <section className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[1.35fr_0.95fr] lg:gap-12">
        {/* LEFT COLUMN — PRACTICE BY UNIT */}
        <div>
          <div className="mb-4 flex items-baseline justify-between border-b border-[var(--border-warm)] pb-3">
            <h2 className="font-serif-editorial text-xl font-semibold text-[var(--text-ink)]">
              Practice by unit
            </h2>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Select a module
            </span>
          </div>

          <div className="divide-y divide-[var(--border-warm)]">
            {UNIT_METADATA.map((meta) => {
              const unitQuestions = ALL_QUESTIONS.filter(
                (q) => q.unit === meta.unit
              );
              const unitAttempted = unitQuestions.filter((q) =>
                Boolean(questionProgress[q.id])
              ).length;

              return (
                <div
                  key={meta.unit}
                  onClick={() => onStartUnitTest(meta.unit)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onStartUnitTest(meta.unit);
                    }
                  }}
                  className="group flex cursor-pointer items-start justify-between gap-4 py-5 transition-colors"
                >
                  <div className="flex items-baseline gap-4 sm:gap-5">
                    <span className="w-7 shrink-0 font-serif-editorial text-2xl italic text-[var(--accent-brick)]">
                      {ROMAN_NUMERALS[meta.unit]}
                    </span>
                    <div className="space-y-1">
                      <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[var(--text-muted)]">
                        UNIT 0{meta.unit} · {meta.totalQuestions} QUESTIONS
                        {unitAttempted > 0 && ` · ${unitAttempted} DONE`}
                      </p>
                      <h3 className="font-serif-editorial text-lg font-medium leading-snug text-[var(--text-ink)] transition-colors group-hover:text-[var(--accent-brick)]">
                        {meta.title}
                      </h3>
                      <p className="text-[13px] leading-relaxed text-[var(--text-muted)]">
                        {meta.description}
                      </p>
                    </div>
                  </div>

                  <span className="mt-1 inline-flex shrink-0 items-center gap-1 font-mono text-xs text-[var(--text-ink)] transition-all group-hover:translate-x-0.5 group-hover:text-[var(--accent-brick)]">
                    <span className="hidden sm:inline">Start Quiz</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT COLUMN — MIXED PRACTICE */}
        <div className="lg:pt-1">
          <div className="flex h-full flex-col justify-between bg-[#922E24] p-7 text-[#F5F2E9] sm:p-8">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#F5F2E9]/90">
                  MIXED PRACTICE
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#F5F2E9]/75">
                  ALL FIVE UNITS · 20 QUESTIONS
                </span>
              </div>

              <div className="mt-6">
                <div className="font-serif-editorial text-6xl font-bold leading-none sm:text-7xl">
                  20
                </div>
              </div>

              {/* Simple decorative line illustration related to Java/OOP */}
              <div className="my-8 flex items-center justify-center py-2">
                <svg
                  viewBox="0 0 220 90"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-24 w-full max-w-[220px] text-[#F5F2E9]/45"
                  aria-hidden="true"
                >
                  <rect
                    x="78"
                    y="6"
                    width="64"
                    height="22"
                    stroke="currentColor"
                    strokeWidth="1.25"
                  />
                  <line
                    x1="78"
                    y1="14"
                    x2="142"
                    y2="14"
                    stroke="currentColor"
                    strokeWidth="1"
                  />
                  <line
                    x1="110"
                    y1="28"
                    x2="110"
                    y2="46"
                    stroke="currentColor"
                    strokeWidth="1.25"
                  />
                  <line
                    x1="38"
                    y1="46"
                    x2="182"
                    y2="46"
                    stroke="currentColor"
                    strokeWidth="1.25"
                  />
                  <line
                    x1="38"
                    y1="46"
                    x2="38"
                    y2="60"
                    stroke="currentColor"
                    strokeWidth="1.25"
                  />
                  <line
                    x1="110"
                    y1="46"
                    x2="110"
                    y2="60"
                    stroke="currentColor"
                    strokeWidth="1.25"
                  />
                  <line
                    x1="182"
                    y1="46"
                    x2="182"
                    y2="60"
                    stroke="currentColor"
                    strokeWidth="1.25"
                  />
                  <rect
                    x="12"
                    y="60"
                    width="52"
                    height="22"
                    stroke="currentColor"
                    strokeWidth="1.25"
                  />
                  <rect
                    x="84"
                    y="60"
                    width="52"
                    height="22"
                    stroke="currentColor"
                    strokeWidth="1.25"
                  />
                  <rect
                    x="156"
                    y="60"
                    width="52"
                    height="22"
                    stroke="currentColor"
                    strokeWidth="1.25"
                  />
                </svg>
              </div>
            </div>

            <div className="border-t border-[#F5F2E9]/25 pt-5">
              <p className="font-serif-editorial text-lg leading-snug text-[#F5F2E9]">
                Four questions from each unit.
              </p>
              <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F5F2E9]/75">
                STRATIFIED RANDOM DRAW · 4 × 5 UNITS
              </p>

              <button
                type="button"
                onClick={onStartMixedPractice}
                className="mt-6 flex w-full items-center justify-center gap-2 bg-[#F5F2E9] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#922E24] transition-colors hover:bg-white"
              >
                <span>Start Mixed Practice</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Secondary Tools Strip */}
      <section className="mt-12 border-t border-[var(--border-warm)] pt-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
            STUDY MODES
          </span>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
            <button
              type="button"
              onClick={() => onNavigateMode('practice-all')}
              className="text-[var(--text-ink)] underline-offset-4 transition-colors hover:text-[var(--accent-brick)] hover:underline"
            >
              Practice All ({totalQuestions})
            </button>
            <button
              type="button"
              onClick={() => onNavigateMode('quick-revision')}
              className="text-[var(--text-ink)] underline-offset-4 transition-colors hover:text-[var(--accent-brick)] hover:underline"
            >
              Quick Revision
            </button>
            <button
              type="button"
              onClick={() => onNavigateMode('incorrect')}
              className="text-[var(--text-ink)] underline-offset-4 transition-colors hover:text-[var(--accent-brick)] hover:underline"
            >
              Incorrect Queue ({incorrectIds.length})
            </button>
            <button
              type="button"
              onClick={() => onNavigateMode('bookmarks')}
              className="text-[var(--text-ink)] underline-offset-4 transition-colors hover:text-[var(--accent-brick)] hover:underline"
            >
              Bookmarks ({bookmarkedIds.length})
            </button>
            <button
              type="button"
              onClick={() => onNavigateMode('audit')}
              className="text-[var(--text-muted)] underline-offset-4 transition-colors hover:text-[var(--accent-brick)] hover:underline"
            >
              Question-Bank Audit
            </button>
          </div>
        </div>
      </section>

      {/* Subtle Creator Credit */}
      <footer className="mt-14 pt-4 text-center">
        <p className="text-xs text-[var(--text-muted)]">
          Made by Ishaan Kombrabail
        </p>
      </footer>
    </main>
  );
}
