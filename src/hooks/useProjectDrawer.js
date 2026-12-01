import { useState, useEffect, useCallback } from 'react';

function readSlugFromUrl(projects) {
  if (typeof window === 'undefined') return null;
  const params = new URLSearchParams(window.location.search);
  const slug = params.get('project');
  if (!slug) return null;
  return projects.find((p) => p.slug === slug) ?? null;
}

export function useProjectDrawer(projects) {
  const [selectedProject, setSelectedProject] = useState(() => readSlugFromUrl(projects));

  const openProject = useCallback(
    (slug) => {
      const match = projects.find((p) => p.slug === slug);
      if (!match) return;
      setSelectedProject(match);

      if (typeof window !== 'undefined') {
        const url = new URL(window.location.href);
        url.searchParams.set('project', match.slug);
        window.history.pushState({ project: match.slug }, '', url);
      }
    },
    [projects]
  );

  const closeProject = useCallback(() => {
    setSelectedProject(null);

    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (url.searchParams.has('project')) {
        url.searchParams.delete('project');
        window.history.replaceState({}, '', url);
      }
    }
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setSelectedProject(readSlugFromUrl(projects));
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [projects]);

  return { selectedProject, openProject, closeProject };
}
