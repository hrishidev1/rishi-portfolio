import { profile } from '../data/profile';

export default function Footer({ onOpenCommand }) {
  return (
    <footer className="border-t border-line py-7">
      <div className="shell flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-ink-muted">
        <div className="flex items-center gap-3 font-mono">
          <span className="text-ink">{profile.name}</span>
          <span aria-hidden="true">·</span>
          <span>© {new Date().getFullYear()}</span>
        </div>

        <div className="flex items-center gap-5">
          <button
            type="button"
            onClick={onOpenCommand}
            className="font-mono text-[11px] hover:text-ink transition-colors"
          >
            Ctrl / ⌘ K · Search
          </button>
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="hover:text-ink transition-colors"
          >
            Resume
          </a>
          <a href="#top" className="hover:text-ink transition-colors">
            Top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
