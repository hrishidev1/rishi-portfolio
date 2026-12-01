import { Moon, Sun } from 'lucide-react';

export default function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      className="inline-flex items-center justify-center w-8 h-8 rounded-full text-ink-secondary hover:text-ink hover:bg-elevated transition-colors"
    >
      {isDark ? (
        <Sun className="w-[15px] h-[15px]" aria-hidden="true" />
      ) : (
        <Moon className="w-[15px] h-[15px]" aria-hidden="true" />
      )}
    </button>
  );
}
