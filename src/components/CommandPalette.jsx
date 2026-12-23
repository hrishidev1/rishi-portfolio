import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { ArrowRight, Copy, ExternalLink, FileText, Layers, Moon, Search, Sun } from 'lucide-react';
import { profile } from '../data/profile';
import { projects } from '../data/projects';

export default function CommandPalette({ open, onClose, onOpenProject, theme, onToggleTheme }) {
  const dialogRef = useRef(null);
  const inputRef = useRef(null);
  const titleId = useId();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  const actions = useMemo(() => {
    const projectItems = projects.map((p) => ({
      id: `project-${p.slug}`,
      group: 'Projects',
      label: `${p.title} — ${p.subtitle}`,
      meta: p.status,
      icon: Layers,
      run: () => onOpenProject(p.slug),
    }));

    const navItems = [
      ...[
        ['capabilities', 'What I do · Services'],
        ['expertise', 'Technical expertise · Skills'],
        ['timeline', 'Experience and education'],
        ['current', 'Currently building'],
      ].map(([id, label]) => ({
        id: 'nav-' + id,
        group: 'Navigate',
        label,
        meta: '#' + id,
        icon: ArrowRight,
        run: () => {
          window.location.hash = id;
        },
      })),
      {
        id: 'nav-systems',
        group: 'Navigate',
        label: 'Selected work',
        meta: '#systems',
        icon: ArrowRight,
        run: () => {
          window.location.hash = 'systems';
        },
      },
      {
        id: 'nav-clients',
        group: 'Navigate',
        label: 'ZeroWait Solutions and client work',
        meta: '#clients',
        icon: ArrowRight,
        run: () => {
          window.location.hash = 'clients';
        },
      },
      {
        id: 'nav-research',
        group: 'Navigate',
        label: 'IEEE Publication',
        meta: '#research',
        icon: ArrowRight,
        run: () => {
          window.location.hash = 'research';
        },
      },
      {
        id: 'nav-background',
        group: 'Navigate',
        label: 'Experience & Résumé',
        meta: '#background',
        icon: ArrowRight,
        run: () => {
          window.location.hash = 'background';
        },
      },
      {
        id: 'nav-contact',
        group: 'Navigate',
        label: 'Contact',
        meta: '#contact',
        icon: ArrowRight,
        run: () => {
          window.location.hash = 'contact';
        },
      },
    ];

    const quickItems = [
      {
        id: 'act-resume',
        group: 'Actions',
        label: 'Open Resume PDF (2026)',
        meta: 'PDF',
        icon: FileText,
        run: () => window.open(profile.resumeUrl, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-paper',
        group: 'Actions',
        label: 'Read the research paper',
        meta: 'IEEE',
        icon: FileText,
        run: () =>
          window.open(
            projects.find((p) => p.category === 'Research').url,
            '_blank',
            'noopener,noreferrer',
          ),
      },
      {
        id: 'act-email',
        group: 'Actions',
        label: `Copy Email (${profile.email})`,
        meta: 'Clipboard',
        icon: Copy,
        run: () => navigator.clipboard?.writeText(profile.email).catch(() => {}),
      },
      {
        id: 'act-theme',
        group: 'Actions',
        label: theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme',
        meta: 'Theme',
        icon: theme === 'dark' ? Sun : Moon,
        run: () => onToggleTheme(),
      },
      {
        id: 'act-github',
        group: 'Links',
        label: 'GitHub (@hrishidev1)',
        meta: 'External',
        icon: ExternalLink,
        run: () => window.open(profile.links.github, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-linkedin',
        group: 'Links',
        label: 'LinkedIn (/in/hrishikeshsraj)',
        meta: 'External',
        icon: ExternalLink,
        run: () => window.open(profile.links.linkedin, '_blank', 'noopener,noreferrer'),
      },
    ];

    return [...projectItems, ...quickItems, ...navItems];
  }, [onOpenProject, onToggleTheme, theme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.meta.toLowerCase().includes(q),
    );
  }, [actions, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      setQuery('');
      if (!dialog.open) dialog.showModal();
      requestAnimationFrame(() => inputRef.current?.focus());
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => {
      dialog.returnValue = '';
      onClose();
    };
    dialog.addEventListener('close', handleClose);
    return () => dialog.removeEventListener('close', handleClose);
  }, [onClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (event) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const onDown = (e) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e) => {
      if (pressedOutside && isOutside(e) && dialog.open) dialog.close();
      pressedOutside = false;
    };
    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  useEffect(() => {
    dialogRef.current
      ?.querySelector('[data-selected=true]')
      ?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  }, [activeIndex]);

  const executeItem = (item) => {
    dialogRef.current?.close();
    requestAnimationFrame(() => item.run());
  };

  const handleKeyDown = (event) => {
    if (!filtered.length) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filtered.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      executeItem(filtered[activeIndex]);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      className="command-dialog"
      {...{ closedby: 'any' }}
    >
      <h1 id={titleId} className="visually-hidden">
        Command menu
      </h1>

      <div className="flex items-center gap-3 px-4 py-3.5 border-b border-line">
        <Search className="w-4 h-4 text-ink-muted shrink-0" aria-hidden="true" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Search projects, actions and links…"
          aria-label="Search commands"
          className="w-full bg-transparent text-sm text-ink placeholder:text-ink-muted focus:outline-none"
        />
        <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded border border-line text-ink-muted">
          ESC
        </kbd>
      </div>

      <div className="overflow-y-auto max-h-[48dvh] p-2 space-y-1">
        {filtered.length === 0 ? (
          <div className="py-8 text-center text-xs text-ink-muted">
            No matching commands for “{query}”.
          </div>
        ) : (
          filtered.map((item, idx) => {
            const Icon = item.icon;
            const isSelected = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onMouseMove={() => setActiveIndex(idx)}
                data-selected={isSelected}
                onClick={() => executeItem(item)}
                className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-left transition-colors ${
                  isSelected
                    ? 'bg-elevated text-ink'
                    : 'text-ink-secondary hover:bg-elevated/60 hover:text-ink'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Icon
                    className={`w-3.5 h-3.5 shrink-0 ${isSelected ? 'text-accent' : 'text-ink-muted'}`}
                    aria-hidden="true"
                  />
                  <span className="text-[13px] truncate">{item.label}</span>
                </div>
                <span className="hidden sm:inline font-mono text-[10px] text-ink-muted shrink-0">
                  {item.meta}
                </span>
              </button>
            );
          })
        )}
      </div>

      <div className="border-t border-line px-4 py-2 flex items-center justify-between font-mono text-[10px] text-ink-muted bg-canvas/50">
        <span>↑↓ Navigate · ↵ Select</span>
        <span>Hrishikesh S Raj</span>
      </div>
    </dialog>
  );
}
