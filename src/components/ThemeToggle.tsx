'use client';

import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from './ThemeProvider';

export default function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const { theme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = !mounted || theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`inline-flex items-center justify-center rounded-lg border transition-all duration-200 font-mono text-xs font-semibold ${
        compact ? 'p-2' : 'px-2.5 py-1.5 gap-1.5'
      } bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-300 dark:bg-zinc-900 dark:hover:bg-zinc-800 dark:text-zinc-200 dark:border-zinc-700`}
    >
      {isDark ? (
        <>
          <Sun className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" />
          {!compact && <span>Light</span>}
        </>
      ) : (
        <>
          <Moon className="w-3.5 h-3.5 text-cyan-600" />
          {!compact && <span>Dark</span>}
        </>
      )}
    </button>
  );
}
