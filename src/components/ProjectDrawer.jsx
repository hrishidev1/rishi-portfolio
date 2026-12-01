import { useEffect, useId, useRef, useState } from 'react';
import { ArrowUpRight, Check, Link2, Lock, X } from 'lucide-react';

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
      dialog.scrollTop = 0;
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
          {/* Header */}
          <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 sm:px-8 py-4 border-b border-line bg-canvas/95 backdrop-blur-md">
            <div className="flex items-center gap-2 font-mono text-[11px] text-ink-muted">
              <span>{project.year}</span>
              <span aria-hidden="true">·</span>
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span>{project.visibility}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyDeepLink}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-line text-xs text-ink-secondary hover:text-ink hover:border-line-strong transition-colors"
                title="Copy link to this case study"
              >
                {linkCopied ? (
                  <>
                    <Check className="w-3 h-3 text-live" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Link2 className="w-3 h-3" aria-hidden="true" />
                    Copy link
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label="Close case study"
                autoFocus
                className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-line text-ink-secondary hover:text-ink hover:border-line-strong transition-colors"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Reading Body */}
          <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-8 space-y-9">
            <div className="space-y-2">
              <h1
                id={titleId}
                className="font-serif text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-ink"
              >
                {project.title}
              </h1>
              <p className="text-[15px] text-ink-secondary">{project.subtitle}</p>
            </div>

            {/* Key Facts Row */}
            <dl className="grid grid-cols-3 gap-4 py-4 border-y border-line">
              {project.keyMetrics.map((metric) => (
                <div key={metric.label} className="space-y-1">
                  <dt className="text-[11px] text-ink-muted">{metric.label}</dt>
                  <dd className="font-mono text-xs sm:text-[13px] text-ink">{metric.value}</dd>
                </div>
              ))}
            </dl>

            {/* Overview */}
            <section className="space-y-2.5">
              <h2 className="text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">
                Overview
              </h2>
              <p className="text-[15px] text-ink-secondary leading-[1.7]">
                {project.caseStudy.overview}
              </p>
            </section>

            {/* Problem */}
            <section className="space-y-2.5">
              <h2 className="text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">
                Problem
              </h2>
              <p className="text-[15px] text-ink-secondary leading-[1.7]">
                {project.caseStudy.problem}
              </p>
            </section>

            {/* Architecture */}
            <section className="space-y-3 border-t border-line pt-7">
              <h2 className="text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">
                System Architecture
              </h2>
              <ul className="space-y-3 text-[14px] text-ink-secondary leading-[1.65]">
                {project.caseStudy.architecture.map((point, idx) => (
                  <li key={idx} className="pl-4 relative">
                    <span
                      className="absolute left-0 top-[0.65em] w-1.5 h-px bg-ink-muted"
                      aria-hidden="true"
                    />
                    {point}
                  </li>
                ))}
              </ul>
            </section>

            {/* Engineering Decisions */}
            <section className="space-y-3 border-t border-line pt-7">
              <h2 className="text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">
                Key Trade-offs &amp; Decisions
              </h2>
              <ul className="space-y-3 text-[14px] text-ink-secondary leading-[1.65]">
                {project.caseStudy.decisions.map((decision, idx) => (
                  <li key={idx} className="pl-4 border-l border-line-strong">
                    {decision}
                  </li>
                ))}
              </ul>
            </section>

            {/* Outcome */}
            <section className="space-y-3 border-t border-line pt-7">
              <h2 className="text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">
                Outcome
              </h2>
              <ul className="space-y-2 text-[14px] text-ink-secondary leading-[1.65]">
                {project.caseStudy.impact.map((item, idx) => (
                  <li key={idx} className="pl-4 relative">
                    <span
                      className="absolute left-0 top-[0.65em] w-1.5 h-px bg-accent"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            {/* Stack */}
            <section className="space-y-2 border-t border-line pt-7">
              <h2 className="text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">
                Stack
              </h2>
              <p className="font-mono text-xs text-ink-secondary leading-relaxed">
                {project.stack.join(' · ')}
              </p>
            </section>
          </div>

          {/* Footer */}
          <div className="sticky bottom-0 border-t border-line bg-canvas/95 backdrop-blur-md px-6 sm:px-8 py-4">
            {project.links.github || project.links.live || project.links.paper ? (
              <div className="flex flex-wrap items-center gap-5 text-[13px]">
                {project.links.live && (
                  <a
                    href={project.links.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full bg-ink text-canvas font-medium hover:opacity-90 transition-opacity"
                  >
                    Live deployment
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
                {project.links.paper && (
                  <a
                    href={project.links.paper}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full bg-ink text-canvas font-medium hover:opacity-90 transition-opacity"
                  >
                    Read IEEE paper
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
                {project.links.github && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noreferrer"
                    className="editorial-link inline-flex items-center gap-1"
                  >
                    GitHub repository
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            ) : (
              <div className="flex items-center justify-between gap-4 text-xs text-ink-muted">
                <span className="inline-flex items-center gap-2">
                  <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  Private codebase — live architecture walkthrough available in interviews.
                </span>
                <a
                  href="#contact"
                  onClick={() => dialogRef.current?.close()}
                  className="editorial-link shrink-0"
                >
                  Get in touch
                </a>
              </div>
            )}
          </div>
        </>
      )}
    </dialog>
  );
}
