import { motion } from 'framer-motion';
import {
  AlertTriangle,
  Bookmark,
  CheckCircle2,
  ChevronRight,
  Flag,
  XCircle,
} from 'lucide-react';
import { ExamQuestionItem, OptionKey } from '../types/mcq';

interface QuestionCardProps {
  item: ExamQuestionItem;
  questionNumber: number;
  totalQuestions: number;
  selectedOption?: OptionKey;
  onSelectOption: (option: OptionKey) => void;
  onNextQuestion?: () => void;
  hasNext?: boolean;
  isBookmarked: boolean;
  onToggleBookmark: () => void;
  isMarkedForReview?: boolean;
  onToggleMarkForReview?: () => void;
}

const DISPLAY_LABELS: OptionKey[] = ['A', 'B', 'C', 'D'];

export function QuestionCard({
  item,
  questionNumber,
  totalQuestions,
  selectedOption,
  onSelectOption,
  onNextQuestion,
  hasNext = false,
  isBookmarked,
  onToggleBookmark,
  isMarkedForReview,
  onToggleMarkForReview,
}: QuestionCardProps) {
  const { question, optionOrder } = item;
  const hasAnswered = Boolean(selectedOption);
  const isCorrect = selectedOption === question.correctAnswer;

  // Map the original correctAnswer key to the displayed option letter (A/B/C/D)
  const correctDisplayIdx = optionOrder.indexOf(question.correctAnswer);
  const correctDisplayLetter =
    correctDisplayIdx >= 0 ? DISPLAY_LABELS[correctDisplayIdx] : question.correctAnswer;
  const correctOptionText = question.options[question.correctAnswer] ?? '';

  const lines = question.question.split('\n');
  const hasMultilineCode = lines.length > 1;

  return (
    <motion.div
      key={question.id}
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.16 }}
      className="border border-[var(--border-warm)] bg-[var(--bg-ivory)] p-5 sm:p-8"
    >
      {/* Top Meta Row */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-warm)] pb-4">
        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em]">
          <span className="font-semibold text-[var(--accent-brick)]">
            Question {String(questionNumber).padStart(2, '0')} /{' '}
            {String(totalQuestions).padStart(2, '0')}
          </span>
          <span className="text-[var(--border-warm)]">·</span>
          <span className="text-[var(--text-muted)]">
            Unit 0{question.unit} ({question.id})
          </span>
          {!question.verified && (
            <span
              title={question.reviewNote || 'Flagged for manual verification'}
              className="inline-flex items-center gap-1 border border-amber-700/40 bg-amber-500/10 px-2 py-0.5 text-[10px] text-amber-800 dark:text-amber-300"
            >
              <AlertTriangle className="h-3 w-3" />
              Review Flag
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {onToggleMarkForReview && (
            <button
              type="button"
              onClick={onToggleMarkForReview}
              className={`inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                isMarkedForReview
                  ? 'border-[#922E24] bg-[#922E24]/10 font-semibold text-[#922E24]'
                  : 'border-[var(--border-warm)] text-[var(--text-muted)] hover:border-[var(--text-ink)] hover:text-[var(--text-ink)]'
              }`}
            >
              <Flag className="h-3 w-3" />
              {isMarkedForReview ? 'Marked' : 'Mark for Review'}
            </button>
          )}
          <button
            type="button"
            onClick={onToggleBookmark}
            aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark question'}
            className={`inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider transition-colors ${
              isBookmarked
                ? 'border-[#922E24] bg-[#922E24]/10 font-semibold text-[#922E24]'
                : 'border-[var(--border-warm)] text-[var(--text-muted)] hover:border-[var(--text-ink)] hover:text-[var(--text-ink)]'
            }`}
          >
            <Bookmark className={`h-3 w-3 ${isBookmarked ? 'fill-current' : ''}`} />
            {isBookmarked ? 'Saved' : 'Bookmark'}
          </button>
        </div>
      </div>

      {/* Question Prompt */}
      <div className="mb-6">
        {hasMultilineCode ? (
          <div className="space-y-3">
            <h2 className="font-serif-editorial text-xl font-semibold leading-snug text-[var(--text-ink)] sm:text-2xl">
              {lines[0]}
            </h2>
            <pre className="overflow-x-auto border border-[var(--border-warm)] bg-[var(--bg-surface)] p-4 font-mono text-xs leading-relaxed text-[var(--text-ink)] sm:text-sm">
              {lines.slice(1).join('\n')}
            </pre>
          </div>
        ) : (
          <h2 className="font-serif-editorial text-xl font-semibold leading-snug text-[var(--text-ink)] sm:text-2xl">
            {question.question}
          </h2>
        )}
      </div>

      {/* Options (Locked once answered until explicitly reset) */}
      <div className="space-y-2.5">
        {optionOrder.map((origKey, idx) => {
          const displayLabel = DISPLAY_LABELS[idx];
          const optionText = question.options[origKey];
          if (!optionText) return null;

          const isSelected = selectedOption === origKey;
          const isOptionCorrect = origKey === question.correctAnswer;

          let cardClass =
            'border-[var(--border-warm)] bg-transparent text-[var(--text-ink)] hover:border-[var(--text-ink)] cursor-pointer';
          let badgeClass =
            'border-[var(--border-warm)] text-[var(--text-muted)]';

          if (hasAnswered) {
            if (isOptionCorrect) {
              cardClass =
                'border-emerald-700 bg-emerald-700/12 text-[var(--text-ink)] cursor-default';
              badgeClass = 'border-emerald-700 bg-emerald-700 text-white';
            } else if (isSelected && !isOptionCorrect) {
              cardClass =
                'border-[#922E24] bg-[#922E24]/12 text-[var(--text-ink)] cursor-default';
              badgeClass = 'border-[#922E24] bg-[#922E24] text-[#F5F2E9]';
            } else {
              cardClass =
                'border-[var(--border-warm)] opacity-55 text-[var(--text-muted)] cursor-default';
            }
          }

          return (
            <button
              key={origKey}
              type="button"
              disabled={hasAnswered}
              onClick={() => onSelectOption(origKey)}
              className={`flex w-full items-start gap-3.5 border p-3.5 text-left transition-colors sm:p-4 ${cardClass}`}
            >
              <span
                className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border font-mono text-xs font-semibold transition-colors ${badgeClass}`}
              >
                {displayLabel}
              </span>
              <span className="flex-1 text-sm leading-relaxed sm:text-[15px]">
                {optionText}
              </span>
              {hasAnswered && isOptionCorrect && (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" />
              )}
              {hasAnswered && isSelected && !isOptionCorrect && (
                <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#922E24]" />
              )}
            </button>
          );
        })}
      </div>

      {/* Instant Answer Validation & Explanation */}
      {hasAnswered && (
        <motion.div
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className={`mt-6 border p-4 sm:p-5 ${
            isCorrect
              ? 'border-emerald-700/40 bg-emerald-700/8'
              : 'border-[#922E24]/45 bg-[#922E24]/8'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              {isCorrect ? (
                <>
                  <CheckCircle2 className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                    Correct! Well done.
                  </span>
                </>
              ) : (
                <>
                  <XCircle className="h-4 w-4 text-[#922E24]" />
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#922E24]">
                    Incorrect Answer.
                  </span>
                </>
              )}
            </div>
          </div>

          <p className="mt-2 font-mono text-xs font-medium text-[var(--text-ink)]">
            {isCorrect
              ? `Correct Answer: Option ${correctDisplayLetter} — ${correctOptionText}`
              : `The correct answer is Option ${correctDisplayLetter}. (${correctOptionText})`}
          </p>

          <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-ink)]">
            {question.explanation}
          </p>

          {question.reviewNote && (
            <p className="mt-3 border border-amber-700/30 bg-amber-500/10 p-3 text-xs text-amber-900 dark:text-amber-200">
              {question.reviewNote}
            </p>
          )}

          {onNextQuestion && hasNext && (
            <div className="mt-4 flex justify-end border-t border-[var(--border-warm)] pt-3">
              <button
                type="button"
                onClick={onNextQuestion}
                className="inline-flex items-center gap-1.5 bg-[#922E24] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#F5F2E9] transition-colors hover:bg-[#7B251D]"
              >
                Next Question
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </motion.div>
      )}
    </motion.div>
  );
}
