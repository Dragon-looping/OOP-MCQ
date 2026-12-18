import { useEffect, useState } from 'react';
import { AlertCircle, BookOpen, Moon, Sun } from 'lucide-react';
import { AuditReport } from './components/AuditReport';
import { Bookmarks } from './components/Bookmarks';
import { Dashboard } from './components/Dashboard';
import { ExamSession } from './components/ExamSession';
import { PracticeSession } from './components/PracticeSession';
import { useExamStore } from './store/useExamStore';
import { PracticeMode } from './types/mcq';

export function App() {
  const [mode, setMode] = useState<PracticeMode>('dashboard');
  const [selectedUnit, setSelectedUnit] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [isDark, setIsDark] = useState<boolean>(() => {
    return localStorage.getItem('oop-see-theme') === 'dark';
  });

  const { resetProgress } = useExamStore();

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('oop-see-theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('oop-see-theme', 'light');
    }
  }, [isDark]);

  const handleStartUnitTest = (unit: 1 | 2 | 3 | 4 | 5) => {
    setSelectedUnit(unit);
    setMode('unit-test');
  };

  if (mode === 'unit-test') {
    return (
      <ExamSession
        mode="unit-test"
        unit={selectedUnit}
        onExit={() => setMode('dashboard')}
      />
    );
  }

  if (mode === 'mixed-practice') {
    return (
      <ExamSession
        mode="mixed-practice"
        mixedCount={20}
        onExit={() => setMode('dashboard')}
        onRetryIncorrect={() => setMode('incorrect')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[var(--bg-ivory)] text-[var(--text-ink)]">
      {/* Editorial Top Navigation */}
      <header className="border-b border-[var(--border-warm)]">
        <div className="mx-auto flex max-w-[970px] items-center justify-between px-5 py-4 sm:px-6">
          <button
            type="button"
            onClick={() => setMode('dashboard')}
            className="flex items-center gap-2.5 text-left"
          >
            <span className="flex h-6 w-6 items-center justify-center bg-[#922E24] text-[#F5F2E9]">
              <BookOpen className="h-3.5 w-3.5" />
            </span>
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-ink)]">
              OOP SEE MCQ
            </span>
          </button>

          <nav className="flex items-center gap-5 font-mono text-xs uppercase tracking-[0.14em]">
            <button
              type="button"
              onClick={() => setMode('dashboard')}
              className={`transition-colors ${
                mode === 'dashboard'
                  ? 'font-semibold text-[var(--accent-brick)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-ink)]'
              }`}
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => setShowResetConfirm(true)}
              className="text-[var(--text-muted)] transition-colors hover:text-[var(--accent-brick)]"
            >
              Reset
            </button>
            <button
              type="button"
              onClick={() => setIsDark((d) => !d)}
              aria-label="Toggle light or dark appearance"
              className="inline-flex h-7 w-7 items-center justify-center border border-[var(--border-warm)] text-[var(--text-muted)] transition-colors hover:border-[var(--text-ink)] hover:text-[var(--text-ink)]"
            >
              {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>
          </nav>
        </div>
      </header>

      {mode === 'dashboard' && (
        <Dashboard
          onStartUnitTest={handleStartUnitTest}
          onStartMixedPractice={() => setMode('mixed-practice')}
          onNavigateMode={setMode}
        />
      )}

      {(mode === 'practice-all' ||
        mode === 'incorrect' ||
        mode === 'quick-revision') && (
        <PracticeSession mode={mode} onExit={() => setMode('dashboard')} />
      )}

      {mode === 'bookmarks' && (
        <Bookmarks onExit={() => setMode('dashboard')} />
      )}

      {mode === 'audit' && (
        <AuditReport onExit={() => setMode('dashboard')} />
      )}

      {/* Reset Progress Confirmation Modal */}
      {showResetConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]">
          <div className="w-full max-w-md border border-[var(--border-warm)] bg-[var(--bg-ivory)] p-6">
            <div className="mb-3 flex items-center gap-2.5 text-[var(--accent-brick)]">
              <AlertCircle className="h-5 w-5" />
              <h3 className="font-serif-editorial text-lg font-semibold text-[var(--text-ink)]">
                Reset All Progress?
              </h3>
            </div>
            <p className="text-sm leading-relaxed text-[var(--text-muted)]">
              This will clear your attempted questions, test history, accuracy statistics, incorrect queue, and bookmarks from browser storage.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowResetConfirm(false)}
                className="border border-[var(--border-warm)] px-4 py-2 font-mono text-xs uppercase tracking-wider text-[var(--text-ink)] hover:border-[var(--text-ink)]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  resetProgress();
                  setShowResetConfirm(false);
                }}
                className="bg-[#922E24] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#F5F2E9] hover:bg-[#7B251D]"
              >
                Confirm Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
