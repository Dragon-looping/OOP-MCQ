import { useState } from 'react';
import { AlertTriangle, Bookmark, CheckCircle2, MinusCircle, XCircle } from 'lucide-react';
import { ExamQuestionItem, OptionKey } from '../types/mcq';
import { useExamStore } from '../store/useExamStore';

interface QuestionReviewProps {
  items: ExamQuestionItem[];
  answers: Record<number, OptionKey | undefined>;
}

type FilterType = 'all' | 'correct' | 'incorrect' | 'unattempted' | 'review';

export function QuestionReview({ items, answers }: QuestionReviewProps) {
  const [filter, setFilter] = useState<FilterType>('all');
  const { bookmarkedIds, toggleBookmark } = useExamStore();

  const filtered = items
    .map((item, idx) => ({ item, idx, selected: answers[idx] }))
    .filter(({ item, selected }) => {
      if (filter === 'correct') return selected === item.question.correctAnswer;
      if (filter === 'incorrect')
        return Boolean(selected) && selected !== item.question.correctAnswer;
      if (filter === 'unattempted') return !selected;
      if (filter === 'review') return !item.question.verified;
      return true;
    });

  const tabs: { key: FilterType; label: string }[] = [
    { key: 'all', label: `All (${items.length})` },
    {
      key: 'correct',
      label: `Correct (${
        items.filter((it, i) => answers[i] === it.question.correctAnswer).length
      })`,
    },
    {
      key: 'incorrect',
      label: `Incorrect (${
        items.filter(
          (it, i) => answers[i] && answers[i] !== it.question.correctAnswer
        ).length
      })`,
    },
    {
      key: 'unattempted',
      label: `Unattempted (${items.filter((_, i) => !answers[i]).length})`,
    },
    {
      key: 'review',
      label: `Flagged (${items.filter((it) => !it.question.verified).length})`,
    },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-warm)] pb-3">
        <h3 className="font-serif-editorial text-xl font-semibold text-[var(--text-ink)]">
          Question Review
        </h3>
        <div className="flex flex-wrap gap-1.5">
          {tabs.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setFilter(t.key)}
              className={`border px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                filter === t.key
                  ? 'border-[#922E24] bg-[#922E24] text-[#F5F2E9]'
                  : 'border-[var(--border-warm)] text-[var(--text-muted)] hover:border-[var(--text-ink)] hover:text-[var(--text-ink)]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="border border-[var(--border-warm)] p-8 text-center font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
          No questions match this filter.
        </div>
      ) : (
        <div className="divide-y divide-[var(--border-warm)] border border-[var(--border-warm)]">
          {filtered.map(({ item, idx, selected }) => {
            const q = item.question;
            const isCorrect = selected === q.correctAnswer;
            const isUnattempted = !selected;
            const isBookmarked = bookmarkedIds.includes(q.id);

            return (
              <div key={q.id} className="p-5 sm:p-6">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-wider">
                    <span className="text-[var(--text-muted)]">
                      #{idx + 1} · {q.id}
                    </span>
                    {isUnattempted ? (
                      <span className="inline-flex items-center gap-1 text-[var(--text-muted)]">
                        <MinusCircle className="h-3.5 w-3.5" />
                        Unattempted
                      </span>
                    ) : isCorrect ? (
                      <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Correct
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[#922E24]">
                        <XCircle className="h-3.5 w-3.5" />
                        Incorrect
                      </span>
                    )}
                    {!q.verified && (
                      <span className="inline-flex items-center gap-1 text-amber-700 dark:text-amber-300">
                        <AlertTriangle className="h-3.5 w-3.5" />
                        Needs Review
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleBookmark(q.id)}
                    className={`inline-flex items-center gap-1 border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                      isBookmarked
                        ? 'border-[#922E24] bg-[#922E24]/10 text-[#922E24]'
                        : 'border-[var(--border-warm)] text-[var(--text-muted)] hover:border-[var(--text-ink)]'
                    }`}
                  >
                    <Bookmark
                      className={`h-3 w-3 ${isBookmarked ? 'fill-current' : ''}`}
                    />
                    {isBookmarked ? 'Saved' : 'Bookmark'}
                  </button>
                </div>

                <p className="mb-4 whitespace-pre-line font-serif-editorial text-lg font-medium text-[var(--text-ink)]">
                  {q.question}
                </p>

                <div className="mb-3 grid gap-2.5 text-xs sm:grid-cols-2">
                  <div
                    className={`border p-3 ${
                      isUnattempted
                        ? 'border-[var(--border-warm)] text-[var(--text-muted)]'
                        : isCorrect
                        ? 'border-emerald-700/40 bg-emerald-700/10 text-[var(--text-ink)]'
                        : 'border-[#922E24]/50 bg-[#922E24]/10 text-[var(--text-ink)]'
                    }`}
                  >
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      Your Answer
                    </span>
                    <span className="mt-1 block font-medium">
                      {selected
                        ? `${selected}) ${q.options[selected]}`
                        : 'Not attempted'}
                    </span>
                  </div>

                  <div className="border border-emerald-700/40 bg-emerald-700/10 p-3 text-[var(--text-ink)]">
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                      Correct Answer
                    </span>
                    <span className="mt-1 block font-medium">
                      {q.correctAnswer}) {q.options[q.correctAnswer]}
                    </span>
                  </div>
                </div>

                <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                  <span className="font-semibold text-[var(--text-ink)]">
                    Explanation:{' '}
                  </span>
                  {q.explanation}
                </p>

                {q.reviewNote && (
                  <p className="mt-2 border border-amber-700/30 bg-amber-500/10 p-2.5 text-xs text-amber-900 dark:text-amber-200">
                    {q.reviewNote}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
