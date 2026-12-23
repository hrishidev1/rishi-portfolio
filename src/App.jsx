import Capabilities from './sections/Capabilities';
import Expertise from './sections/Expertise';
import Current from './sections/Current';
import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { projects } from './data/projects';
import { useTheme } from './hooks/useTheme';
import { useProjectDrawer } from './hooks/useProjectDrawer';
import Navbar from './components/Navbar';
import ProjectDrawer from './components/ProjectDrawer';
import CommandPalette from './components/CommandPalette';
import Hero from './sections/Hero';
import Projects from './sections/Projects';
import ClientWork from './sections/ClientWork';
import Research from './sections/Research';
import Background from './sections/Background';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const { selectedProject, openProject, closeProject } = useProjectDrawer(projects);
  const [commandOpen, setCommandOpen] = useState(false);

  const openCommand = useCallback(() => setCommandOpen(true), []);
  const closeCommand = useCallback(() => setCommandOpen(false), []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-canvas text-ink font-sans antialiased">
        <a
          href="#main-content"
          className="visually-hidden focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-ink focus:text-canvas focus:text-xs focus:font-medium"
        >
          Skip to main content
        </a>

        <Navbar theme={theme} onToggleTheme={toggleTheme} onOpenCommand={openCommand} />

        <main id="main-content">
          <Hero />
          <Capabilities />
          <Projects onOpenProject={openProject} />
          <ClientWork onOpenProject={openProject} />
          <Research onOpenProject={openProject} />
          <Expertise />
          <Background />
          <Current />
          <Contact />
        </main>

        <Footer onOpenCommand={openCommand} />

        <ProjectDrawer project={selectedProject} onClose={closeProject} />
        <CommandPalette
          open={commandOpen}
          onClose={closeCommand}
          onOpenProject={openProject}
          theme={theme}
          onToggleTheme={toggleTheme}
        />
      </div>
    </MotionConfig>
  );
}
