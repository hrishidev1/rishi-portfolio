import ProjectArt from './ProjectArt';
import { useEffect, useId, useRef, useState } from 'react';
import { ArrowUpRight, Check, Link2, X } from 'lucide-react';

export default function ProjectDrawer({ project, onClose }) {
  const dialogRef = useRef(null);
  const titleId = useId();
  const [linkCopied, setLinkCopied] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      if (!dialog.open) {
        dialog.showModal();
      }
      dialog.querySelector('article').scrollTop = 0;
    } else if (dialog.open) {
      dialog.close();
    }
  }, [project]);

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
    const handlePointerDown = (event) => {
      pressedOutside = isOutside(event);
    };
    const handlePointerUp = (event) => {
      if (pressedOutside && isOutside(event) && dialog.open) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', handlePointerDown);
    dialog.addEventListener('pointerup', handlePointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', handlePointerDown);
      dialog.removeEventListener('pointerup', handlePointerUp);
    };
  }, []);

  const handleCopyDeepLink = async () => {
    if (!project) return;
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('project', project.slug);
      await navigator.clipboard.writeText(url.toString());
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      className="case-study-drawer"
      {...{ closedby: 'any' }}
    >
      {project && (
        <>
          <div className="drawer-bar">
            <span>{project.category}</span>
            <button onClick={handleCopyDeepLink}>
              {linkCopied ? <Check size={15} /> : <Link2 size={15} />}{' '}
              {linkCopied ? 'Copied' : 'Copy link'}
            </button>
            <button onClick={() => dialogRef.current.close()} aria-label="Close project" autoFocus>
              <X size={20} />
            </button>
          </div>
          <article className="drawer-copy">
            <div className="eyebrow">{project.status}</div>
            <h2 className="display" id={titleId}>
              {project.title}
            </h2>
            <p className="copy">{project.oneLiner}</p>
            <ProjectArt slug={project.slug} />
            <h3>{project.category === 'Research' ? 'Research question' : 'The challenge'}</h3>
            <p className="copy">{project.challenge}</p>
            <h3>My role</h3>
            <p className="copy">{project.contribution}</p>
            <h3>{project.category === 'Research' ? 'Findings' : 'Where it stands'}</h3>
            <p className="copy">{project.outcome}</p>
            <h3>
              {project.category === 'Research' ? 'What I want to explore next' : 'My takeaway'}
            </h3>
            <p className="copy">{project.takeaway}</p>
            <ul className="tags">
              {project.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
            {project.url ? (
              <a href={project.url} className="pill" target="_blank" rel="noreferrer">
                {project.action} <ArrowUpRight size={17} />
              </a>
            ) : (
              <a
                href="#contact"
                className="pill"
                onClick={(e) => {
                  e.preventDefault();
                  dialogRef.current.close();
                  requestAnimationFrame(() => {
                    if (project.slug === 'medq') document.getElementById('pilot-interest')?.click();
                    window.location.hash = 'contact';
                    document.getElementById('contact-name')?.focus({ preventScroll: true });
                  });
                }}
              >
                {project.action} <ArrowUpRight size={17} />
              </a>
            )}
          </article>
        </>
      )}
    </dialog>
  );
}
