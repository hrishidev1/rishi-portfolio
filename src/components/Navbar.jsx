import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, Search, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import ThemeToggle from './ThemeToggle';
import { profile } from '../data/profile';

const sections = [
  ['capabilities', 'Services'],
  ['systems', 'Work'],
  ['clients', 'ZeroWait'],
  ['research', 'Research'],
  ['expertise', 'Skills'],
  ['background', 'About'],
  ['current', 'Now'],
  ['contact', 'Contact'],
];

export default function Navbar({ theme, onToggleTheme, onOpenCommand }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const toggle = useRef(null);
  const header = useRef(null);
  useEffect(() => {
    const anchors = sections.map(([id]) => document.getElementById(id));
    const update = () => {
      const last = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 4;
      setActive(
        last
          ? 'contact'
          : anchors.filter((el) => el.getBoundingClientRect().top < 160).at(-1)?.id || '',
      );
    };
    const dismiss = (e) => {
      if (!header.current?.contains(e.target)) setOpen(false);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    return () => {
      window.removeEventListener('scroll', update);
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
    };
  }, []);
  const links = sections.map(([id, label]) => (
    <a
      key={id}
      href={'#' + id}
      aria-current={active === id ? 'location' : undefined}
      onClick={() => setOpen(false)}
    >
      {label}
    </a>
  ));
  return (
    <header
      className="mast"
      ref={header}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          setOpen(false);
          toggle.current.focus();
        }
      }}
    >
      <nav aria-label="Primary" className="shell nav">
        <a
          className="brand"
          href="#top"
          onClick={() => setOpen(false)}
          aria-label="Hrishikesh S Raj, home"
        >
          <img src="/favicon.svg" width="30" height="30" alt="" />
          Hrishikesh<span>.</span>
        </a>
        <div className="nav-links">{links}</div>
        <div className="nav-tools">
          <button
            className="nav-search"
            aria-label="Open command menu"
            title="Search (Ctrl / ⌘ K)"
            onClick={onOpenCommand}
          >
            <Search size={17} />
          </button>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <a className="resume-btn" href={profile.resumeUrl} target="_blank" rel="noreferrer">
            Résumé <ArrowUpRight size={16} />
          </a>
          <button
            className="mobile-toggle"
            ref={toggle}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <AnimatePresence>
          {open && (
            <motion.div
              className="mobile-links"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
            >
              {links}
              <button
                onClick={() => {
                  setOpen(false);
                  toggle.current.focus();
                  onOpenCommand();
                }}
              >
                Search portfolio <Search size={18} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
