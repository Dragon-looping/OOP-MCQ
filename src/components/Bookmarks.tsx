import { useState } from 'react';
import { ArrowLeft, Bookmark, Trash2 } from 'lucide-react';
import { QUESTIONS_BY_ID } from '../data/questionBank';
import { useExamStore } from '../store/useExamStore';
import { MCQQuestion, OptionKey } from '../types/mcq';
import { QuestionCard } from './QuestionCard';

interface BookmarksProps {
  onExit: () => void;
}

export function Bookmarks({ onExit }: BookmarksProps) {
  const { bookmarkedIds, toggleBookmark, recordAnswer } = useExamStore();
  const [practiceIndex, setPracticeIndex] = useState<number | null>(null);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, OptionKey>>({});

  const bookmarkedQuestions = bookmarkedIds
    .map((id) => QUESTIONS_BY_ID[id])
    .filter((q): q is MCQQuestion => Boolean(q));

  if (practiceIndex !== null && bookmarkedQuestions[practiceIndex]) {
    const q = bookmarkedQuestions[practiceIndex];
    const availableKeys = (['A', 'B', 'C', 'D'] as OptionKey[]).filter((k) =>
      Boolean(q.options[k])
    );

    return (
      <div className="mx-auto max-w-[970px] space-y-5 px-5 py-8 sm:px-6">
        <div className="flex items-center justify-between border-b border-[var(--border-warm)] pb-4">
          <button
            type="button"
            onClick={() => setPracticeIndex(null)}
            className="inline-flex items-center gap-2 border border-[var(--border-warm)] px-3.5 py-2 font-mono text-xs uppercase tracking-wider text-[var(--text-ink)] hover:border-[var(--text-ink)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Bookmarks
          </button>
          <span className="font-mono text-xs text-[var(--text-muted)]">
            {practiceIndex + 1} / {bookmarkedQuestions.length}
          </span>
        </div>

        <QuestionCard
          item={{ question: q, optionOrder: availableKeys }}
          questionNumber={practiceIndex + 1}
          totalQuestions={bookmarkedQuestions.length}
          selectedOption={selectedAnswers[q.id]}
          onSelectOption={(opt) => {
            if (selectedAnswers[q.id]) return;
            setSelectedAnswers((prev) => ({ ...prev, [q.id]: opt }));
            recordAnswer(q.id, opt);
          }}
          onNextQuestion={() =>
            setPracticeIndex((i) =>
              i !== null ? Math.min(bookmarkedQuestions.length - 1, i + 1) : 0
            )
          }
          hasNext={practiceIndex < bookmarkedQuestions.length - 1}
          isBookmarked={true}
          onToggleBookmark={() => {
            toggleBookmark(q.id);
            if (practiceIndex >= bookmarkedQuestions.length - 1) {
              setPracticeIndex(Math.max(0, practiceIndex - 1));
            }
          }}
        />

        <div className="flex justify-between">
          <button
            type="button"
            disabled={practiceIndex === 0}
            onClick={() => setPracticeIndex((i) => (i !== null ? i - 1 : 0))}
            className="border border-[var(--border-warm)] px-4 py-2 font-mono text-xs uppercase tracking-wider text-[var(--text-ink)] disabled:opacity-35"
          >
            Previous
          </button>
          <button
            type="button"
            disabled={practiceIndex >= bookmarkedQuestions.length - 1}
            onClick={() => setPracticeIndex((i) => (i !== null ? i + 1 : 0))}
            className="bg-[#922E24] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#F5F2E9] disabled:opacity-35"
          >
            Next
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[970px] space-y-6 px-5 py-8 sm:px-6 sm:py-10">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-warm)] pb-6">
        <div className="flex items-start gap-3">
          <button
            type="button"
            onClick={onExit}
            className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[var(--border-warm)] text-[var(--text-ink)] hover:border-[var(--text-ink)]"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-brick)]">
              25CSE202 · SAVED
            </p>
            <h1 className="mt-1 font-serif-editorial text-2xl font-bold text-[var(--text-ink)] sm:text-3xl">
              Bookmarked Questions
            </h1>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              {bookmarkedQuestions.length} saved question
              {bookmarkedQuestions.length === 1 ? '' : 's'}
            </p>
          </div>
        </div>

        {bookmarkedQuestions.length > 0 && (
          <button
            type="button"
            onClick={() => setPracticeIndex(0)}
            className="inline-flex items-center gap-2 bg-[#922E24] px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#F5F2E9] hover:bg-[#7B251D]"
          >
            <Bookmark className="h-3.5 w-3.5" />
            Practice Bookmarked
          </button>
        )}
      </div>

      {bookmarkedQuestions.length === 0 ? (
        <div className="border border-[var(--border-warm)] p-12 text-center">
          <Bookmark className="mx-auto h-8 w-8 text-[var(--text-muted)]" />
          <h2 className="mt-3 font-serif-editorial text-xl font-semibold text-[var(--text-ink)]">
            No Bookmarked Questions Yet
          </h2>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            Use the Bookmark button on any question during practice to save it here.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-[var(--border-warm)] border border-[var(--border-warm)]">
          {bookmarkedQuestions.map((q, idx) => (
            <div key={q.id} className="p-5 sm:p-6">
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-brick)]">
                  Unit 0{q.unit} · {q.id}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPracticeIndex(idx)}
                    className="border border-[var(--border-warm)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-ink)] hover:border-[var(--text-ink)]"
                  >
                    Practice
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleBookmark(q.id)}
                    className="inline-flex items-center gap-1 border border-[var(--border-warm)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#922E24] hover:border-[#922E24]"
                  >
                    <Trash2 className="h-3 w-3" />
                    Remove
                  </button>
                </div>
              </div>
              <p className="whitespace-pre-line font-serif-editorial text-lg font-medium text-[var(--text-ink)]">
                {q.question}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-[var(--text-muted)]">
                <span className="font-semibold text-[var(--text-ink)]">
                  Answer ({q.correctAnswer}): {q.options[q.correctAnswer]} —{' '}
                </span>
                {q.explanation}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
