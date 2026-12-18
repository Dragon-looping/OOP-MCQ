import { ArrowLeft } from 'lucide-react';

interface ExamHeaderProps {
  title: string;
  subtitle: string;
  currentIndex: number;
  totalQuestions: number;
  onExit: () => void;
  onFinishClick?: () => void;
  showFinish?: boolean;
}

export function ExamHeader({
  title,
  subtitle,
  currentIndex,
  totalQuestions,
  onExit,
  onFinishClick,
  showFinish = true,
}: ExamHeaderProps) {
  const progressPct =
    totalQuestions > 0
      ? Math.round(((currentIndex + 1) / totalQuestions) * 100)
      : 0;

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border-warm)] bg-[var(--bg-ivory)]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[970px] items-center justify-between gap-4 px-5 py-3.5 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onExit}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[var(--border-warm)] text-[var(--text-ink)] transition-colors hover:border-[var(--text-ink)]"
            title="Return to homepage"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div className="min-w-0">
            <h1 className="truncate font-serif-editorial text-base font-semibold text-[var(--text-ink)] sm:text-lg">
              {title}
            </h1>
            <p className="truncate font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
              {subtitle}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          {showFinish && onFinishClick && (
            <button
              type="button"
              onClick={onFinishClick}
              className="bg-[#922E24] px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F5F2E9] transition-colors hover:bg-[#7B251D]"
            >
              Finish &amp; Summary
            </button>
          )}
        </div>
      </div>

      <div className="h-[2px] w-full bg-[var(--border-warm)]">
        <div
          className="h-full bg-[#922E24] transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>
    </header>
  );
}
