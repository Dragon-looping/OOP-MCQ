import { AlertTriangle, ArrowLeft } from 'lucide-react';
import { ALL_QUESTIONS, UNIT_METADATA } from '../data/questionBank';

interface AuditReportProps {
  onExit: () => void;
}

export function AuditReport({ onExit }: AuditReportProps) {
  const flaggedQuestions = ALL_QUESTIONS.filter((q) => !q.verified);
  const missingOptionQuestions = ALL_QUESTIONS.filter(
    (q) => !q.options.C || !q.options.D
  );
  const verifiedCount = ALL_QUESTIONS.filter((q) => q.verified).length;

  return (
    <div className="mx-auto max-w-[970px] space-y-8 px-5 py-8 sm:px-6 sm:py-10">
      <div className="flex items-start gap-3 border-b border-[var(--border-warm)] pb-6">
        <button
          type="button"
          onClick={onExit}
          className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[var(--border-warm)] text-[var(--text-ink)] hover:border-[var(--text-ink)]"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-brick)]">
            25CSE202 · VERIFICATION
          </p>
          <h1 className="mt-1 font-serif-editorial text-2xl font-bold text-[var(--text-ink)] sm:text-3xl">
            Question-Bank Audit Report
          </h1>
          <p className="mt-1 text-xs text-[var(--text-muted)] sm:text-sm">
            Extraction and answer-key verification across all five official Word documents
          </p>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="border border-[var(--border-warm)] p-4">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
            Total Extracted
          </p>
          <p className="mt-2 font-serif-editorial text-3xl font-bold">
            {ALL_QUESTIONS.length}
          </p>
        </div>
        <div className="border border-[var(--border-warm)] p-4">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
            Verified Keys
          </p>
          <p className="mt-2 font-serif-editorial text-3xl font-bold text-emerald-700 dark:text-emerald-400">
            {verifiedCount}
          </p>
        </div>
        <div className="border border-[var(--border-warm)] p-4">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
            Flagged Review
          </p>
          <p className="mt-2 font-serif-editorial text-3xl font-bold text-[#922E24]">
            {flaggedQuestions.length}
          </p>
        </div>
        <div className="border border-[var(--border-warm)] p-4">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
            Missing Options
          </p>
          <p className="mt-2 font-serif-editorial text-3xl font-bold">
            {missingOptionQuestions.length}
          </p>
        </div>
      </div>

      {/* Table */}
      <div className="border border-[var(--border-warm)] p-5">
        <h2 className="mb-4 font-serif-editorial text-lg font-semibold">
          Source Document Breakdown
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--border-warm)] font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                <th className="pb-3 pr-4">Unit</th>
                <th className="pb-3 pr-4">Source File</th>
                <th className="pb-3 pr-4">Extracted</th>
                <th className="pb-3 pr-4">Verified</th>
                <th className="pb-3">Flagged</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-warm)]">
              {UNIT_METADATA.map((u) => {
                const uQs = ALL_QUESTIONS.filter((q) => q.unit === u.unit);
                const uVerified = uQs.filter((q) => q.verified).length;
                return (
                  <tr key={u.unit}>
                    <td className="py-3 pr-4 font-serif-editorial font-medium">
                      Unit 0{u.unit}: {u.shortTitle}
                    </td>
                    <td className="py-3 pr-4 font-mono text-xs text-[var(--text-muted)]">
                      OOP MCQ Unit {u.unit}.docx
                    </td>
                    <td className="py-3 pr-4 font-mono text-xs">
                      {uQs.length} / 30
                    </td>
                    <td className="py-3 pr-4 font-mono text-xs text-emerald-700 dark:text-emerald-400">
                      {uVerified}
                    </td>
                    <td className="py-3 font-mono text-xs text-[#922E24]">
                      {uQs.length - uVerified}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Flagged List */}
      <div className="space-y-3">
        <h2 className="flex items-center gap-2 font-serif-editorial text-lg font-semibold">
          <AlertTriangle className="h-4 w-4 text-[var(--accent-brick)]" />
          Questions Flagged for Manual Verification ({flaggedQuestions.length})
        </h2>
        <div className="divide-y divide-[var(--border-warm)] border border-[var(--border-warm)]">
          {flaggedQuestions.map((q) => (
            <div key={q.id} className="p-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-brick)]">
                {q.id} · Unit 0{q.unit} · Assigned Key: {q.correctAnswer}
              </p>
              <p className="mt-1 font-serif-editorial text-base font-medium">
                {q.question}
              </p>
              {q.reviewNote && (
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                  {q.reviewNote}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
