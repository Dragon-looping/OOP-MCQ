import { ExamQuestionItem, OptionKey } from '../types/mcq';

interface QuestionPaletteProps {
  items: ExamQuestionItem[];
  currentIndex: number;
  visited: Set<number>;
  answers: Record<number, OptionKey | undefined>;
  markedForReview: Set<number>;
  onSelect: (index: number) => void;
}

export function QuestionPalette({
  items,
  currentIndex,
  visited,
  answers,
  markedForReview,
  onSelect,
}: QuestionPaletteProps) {
  const answeredCount = Object.values(answers).filter(Boolean).length;

  return (
    <div className="border border-[var(--border-warm)] bg-[var(--bg-surface)]/50 p-4">
      <div className="mb-3 flex items-center justify-between border-b border-[var(--border-warm)] pb-2.5">
        <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.15em] text-[var(--text-ink)]">
          Question Palette
        </h3>
        <span className="font-mono text-[11px] text-[var(--text-muted)]">
          {answeredCount}/{items.length}
        </span>
      </div>

      {/* Legend */}
      <div className="mb-4 grid grid-cols-2 gap-2 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 bg-emerald-700" />
          <span>Correct</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 bg-[#922E24]" />
          <span>Incorrect</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 border border-[var(--border-warm)] bg-[var(--border-warm)]/40" />
          <span>Not Visited</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 border-2 border-[#922E24] bg-transparent" />
          <span>Current</span>
        </div>
      </div>

      {/* Grid */}
      <div className="grid max-h-[320px] grid-cols-6 gap-1.5 overflow-y-auto pr-1 sm:grid-cols-5">
        {items.map((item, idx) => {
          const isCurrent = idx === currentIndex;
          const selected = answers[idx];
          const isAnswered = Boolean(selected);
          const isCorrect = isAnswered && selected === item.question.correctAnswer;
          const isMarked = markedForReview.has(idx);
          const isVisited = visited.has(idx);

          let style =
            'border-[var(--border-warm)] bg-[var(--border-warm)]/25 text-[var(--text-muted)] hover:border-[var(--text-ink)] hover:text-[var(--text-ink)]';
          if (isAnswered) {
            style = isCorrect
              ? 'border-emerald-700 bg-emerald-700 text-white font-semibold'
              : 'border-[#922E24] bg-[#922E24] text-[#F5F2E9] font-semibold';
          } else if (isVisited) {
            style =
              'border-[var(--text-muted)] bg-transparent text-[var(--text-ink)]';
          }

          return (
            <button
              key={item.question.id}
              type="button"
              onClick={() => onSelect(idx)}
              className={`relative flex h-8 items-center justify-center border font-mono text-xs transition-colors ${style} ${
                isCurrent
                  ? 'ring-2 ring-[#922E24] ring-offset-1 ring-offset-[var(--bg-ivory)]'
                  : ''
              }`}
            >
              {idx + 1}
              {isMarked && (
                <span
                  title="Marked for review"
                  className="absolute -right-1 -top-1 h-2 w-2 rounded-full border border-[var(--bg-ivory)] bg-amber-500"
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
