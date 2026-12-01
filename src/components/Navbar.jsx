import { useState } from 'react';
import { Command, Menu, X } from 'lucide-react';
import { profile } from '../data/profile';
import { useBangaloreTime } from '../hooks/useBangaloreTime';
import ThemeToggle from './ThemeToggle';

const NAV_LINKS = [
  { href: '#systems', label: 'Systems' },
  { href: '#clients', label: 'Clients' },
  { href: '#research', label: 'Research' },
  { href: '#background', label: 'Toolkit & Bio' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar({ theme, onToggleTheme, onOpenCommand }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const istTime = useBangaloreTime();

  return (
    <header className="sticky top-0 z-40 bg-canvas/85 backdrop-blur-md border-b border-line">
      <nav
        aria-label="Primary"
        className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 h-16 flex items-center justify-between gap-6"
      >
        {/* Left: Identity + live IST time */}
        <div className="flex items-center gap-4">
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 text-sm font-medium tracking-[-0.01em] text-ink hover:opacity-85 transition-opacity"
          >
            <img
              src={profile.avatar}
              alt=""
              width={26}
              height={26}
              className="w-[26px] h-[26px] rounded-full object-cover border border-line-strong"
            />
            <span>{profile.name}</span>
          </a>

          {istTime && (
            <span className="hidden lg:inline-flex items-center gap-1.5 font-mono text-[11px] text-ink-muted border-l border-line pl-4">
              <span className="w-1.5 h-1.5 rounded-full bg-live" aria-hidden="true" />
              BLR {istTime} IST
            </span>
          )}
        </div>

        {/* Center: Clean nav links */}
        <div className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[13px] text-ink-secondary hover:text-ink transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Right: ⌘K Command Palette + Resume + Theme */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open command menu"
            className="hidden sm:inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg border border-line bg-surface text-xs text-ink-secondary hover:text-ink hover:border-line-strong transition-colors"
          >
            <Command className="w-3.5 h-3.5 text-ink-muted" aria-hidden="true" />
            <span className="hidden lg:inline text-[12px]">Jump to...</span>
            <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-elevated text-ink-muted">
              ⌘K
            </kbd>
          </button>

          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex items-center px-3 py-1.5 rounded-lg border border-line-strong bg-surface text-xs font-medium text-ink hover:border-accent hover:text-accent transition-colors"
          >
            Resume ↗
          </a>

          <ThemeToggle theme={theme} onToggle={onToggleTheme} />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-8 h-8 rounded-full text-ink-secondary hover:text-ink hover:bg-elevated transition-colors"
          >
            {mobileOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="md:hidden border-t border-line bg-canvas px-6 py-4 space-y-2.5"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block py-1 text-sm text-ink-secondary hover:text-ink transition-colors"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-2 border-t border-line flex items-center gap-4">
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMobileOpen(false)}
              className="text-sm font-medium text-ink"
            >
              Resume (PDF) ↗
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCommand();
              }}
              className="text-sm text-ink-secondary hover:text-ink"
            >
              Command menu (⌘K)
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
