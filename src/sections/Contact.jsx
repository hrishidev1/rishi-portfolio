import { useRef, useState } from 'react';
import { AlertCircle, Check, Copy } from 'lucide-react';
import { profile } from '../data/profile';
import { useBangaloreTime } from '../hooks/useBangaloreTime';

export default function Contact() {
  const formRef = useRef(null);
  const istTime = useBangaloreTime();
  const [subject, setSubject] = useState('');
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [liveMessage, setLiveMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setLiveMessage('Email address copied to clipboard.');
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const syncFieldAria = (field, announce = false) => {
    if (!field || !field.matches('input, textarea')) return;
    const supportsUserInvalid =
      typeof CSS !== 'undefined' && CSS.supports && CSS.supports('selector(:user-invalid)');
    const isInvalid =
      supportsUserInvalid && !field.classList.contains('user-invalid-fallback')
        ? field.matches(':user-invalid')
        : !field.validity.valid;

    if (!supportsUserInvalid) {
      field.classList.toggle('user-invalid-fallback', isInvalid);
    }

    field.setAttribute('aria-invalid', isInvalid ? 'true' : 'false');

    const errorId = field.dataset.error;
    if (errorId) {
      const existing = (field.getAttribute('aria-describedby') || '')
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (isInvalid) existing.push(errorId);
      if (existing.length) field.setAttribute('aria-describedby', existing.join(' '));
      else field.removeAttribute('aria-describedby');

      if (announce && isInvalid) {
        const errorEl = document.getElementById(errorId);
        if (errorEl) setLiveMessage(errorEl.textContent.trim());
      }
    }
  };

  const handleFieldBlur = (event) => syncFieldAria(event.target, true);
  const handleFieldInput = (event) => {
    if (event.target.validity.valid) event.target.classList.remove('user-invalid-fallback');
    if (event.target.getAttribute('aria-invalid') === 'true') {
      syncFieldAria(event.target, false);
    }
  };
  const handleFieldInvalid = (event) => syncFieldAria(event.target, false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitError('');

    const form = formRef.current;
    if (!form) return;

    if (!form.checkValidity()) {
      const fields = Array.from(form.querySelectorAll('input, textarea'));
      fields.forEach((field) => {
        if (!field.validity.valid) {
          field.classList.add('user-invalid-fallback');
          syncFieldAria(field, false);
        }
      });
      const firstInvalid = fields.find((f) => !f.validity.valid);
      firstInvalid?.focus();
      setLiveMessage('Please fix the highlighted fields before sending.');
      return;
    }

    setIsSubmitting(true);
    const formData = new FormData(form);

    try {
      const response = await fetch(profile.formspreeEndpoint, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      });

      if (response.ok) {
        setFormSubmitted(true);
        setLiveMessage('Message sent successfully.');
        form.reset();
        setSubject('');
      } else {
        setSubmitError(
          `Could not send the form right now — feel free to email me directly at ${profile.email}.`,
        );
      }
    } catch {
      setSubmitError(
        `Network error while sending — feel free to email me directly at ${profile.email}.`,
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="contact chapter shell">
      <div className="contact-grid">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left 5 Columns: Direct Contact & Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="eyebrow">08 / Contact</div>
            <h2 className="display">
              Let’s <em>talk.</em>
            </h2>
            <p className="copy">
              I’m open to full-stack, backend, founding engineer and forward-deployed roles,
              including applied AI work. I’m based in Bengaluru and work remotely.
            </p>
            <p className="copy">
              For a software project, business partnership or MedQ pilot, tell me who you’re
              building for and what you’d like to change.
            </p>
            <div className="space-y-3 pt-2 border-t border-line text-[14px]">
              <div className="flex items-center justify-between gap-3 pt-2 flex-wrap">
                <a href={`mailto:${profile.email}`} className="editorial-link">
                  {profile.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] text-ink-muted hover:text-ink transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-live" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[12px] text-ink-muted">
                <span>
                  {profile.location}
                  {istTime ? ` · ${istTime} IST` : ''}
                </span>
                <div className="flex items-center gap-4">
                  <a
                    href={profile.links.github}
                    target="_blank"
                    rel="noreferrer"
                    className="editorial-link text-ink-secondary hover:text-ink"
                  >
                    GitHub ↗
                  </a>
                  <a
                    href={profile.links.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="editorial-link text-ink-secondary hover:text-ink"
                  >
                    LinkedIn ↗
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right 7 Columns: Clean Formspree Form */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-line-strong bg-surface p-6 sm:p-8">
              <div aria-live="polite" className="visually-hidden">
                {liveMessage}
              </div>

              {formSubmitted ? (
                <div className="py-10 text-center space-y-3">
                  <p className="font-serif text-2xl text-ink">Message received.</p>
                  <p className="text-[14px] text-ink-secondary">
                    Thanks for reaching out — I&apos;ll reply to your email shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setFormSubmitted(false)}
                    className="editorial-link text-xs text-ink-secondary hover:text-ink pt-1"
                  >
                    Send another note
                  </button>
                </div>
              ) : (
                <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="intents">
                    {['Discuss a role', 'Start a project', 'MedQ pilot', 'Collaborate'].map(
                      (label) => (
                        <button
                          type="button"
                          id={label === 'MedQ pilot' ? 'pilot-interest' : undefined}
                          key={label}
                          aria-pressed={subject === label}
                          onClick={() => {
                            setSubject(label);
                            const field = formRef.current.elements.namedItem('subject');
                            field.classList.remove('user-invalid-fallback');
                            field.setAttribute('aria-invalid', 'false');
                            field.removeAttribute('aria-describedby');
                          }}
                        >
                          {label}
                        </button>
                      ),
                    )}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-name" className="block text-[12px] text-ink-muted">
                        Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        aria-invalid="false"
                        data-error="contact-name-error"
                        placeholder="Your name"
                        onBlur={handleFieldBlur}
                        onInput={handleFieldInput}
                        onInvalid={handleFieldInvalid}
                        className="form-control w-full px-3.5 py-2.5 rounded-lg border border-line bg-canvas text-[14px] text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none transition-colors"
                      />
                      <p
                        id="contact-name-error"
                        className="field-error items-center gap-1.5 text-xs"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>Error: Please enter your name.</span>
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="contact-email" className="block text-[12px] text-ink-muted">
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        aria-invalid="false"
                        data-error="contact-email-error"
                        placeholder="you@company.com"
                        onBlur={handleFieldBlur}
                        onInput={handleFieldInput}
                        onInvalid={handleFieldInvalid}
                        className="form-control w-full px-3.5 py-2.5 rounded-lg border border-line bg-canvas text-[14px] text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none transition-colors"
                      />
                      <p
                        id="contact-email-error"
                        className="field-error items-center gap-1.5 text-xs"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>Error: Enter an email address in the format you@example.com.</span>
                      </p>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-subject" className="block text-[12px] text-ink-muted">
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      value={subject}
                      onChange={(event) => setSubject(event.target.value)}
                      name="subject"
                      type="text"
                      required
                      aria-invalid="false"
                      data-error="contact-subject-error"
                      placeholder="What would you like to discuss?"
                      onBlur={handleFieldBlur}
                      onInput={handleFieldInput}
                      onInvalid={handleFieldInvalid}
                      className="form-control w-full px-3.5 py-2.5 rounded-lg border border-line bg-canvas text-[14px] text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none transition-colors"
                    />
                    <p
                      id="contact-subject-error"
                      className="field-error items-center gap-1.5 text-xs"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Error: Please add a short subject.</span>
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-message" className="block text-[12px] text-ink-muted">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      aria-invalid="false"
                      data-error="contact-message-error"
                      placeholder="Hi Rishi, ..."
                      onBlur={handleFieldBlur}
                      onInput={handleFieldInput}
                      onInvalid={handleFieldInvalid}
                      className="form-control w-full px-3.5 py-2.5 rounded-lg border border-line bg-canvas text-[14px] text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none transition-colors resize-y"
                    />
                    <p
                      id="contact-message-error"
                      className="field-error items-center gap-1.5 text-xs"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Error: Please write a short message.</span>
                    </p>
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2 p-3 rounded-lg border border-[var(--danger)]/40 bg-[var(--danger-soft)] text-xs text-[var(--danger)]"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <div className="pt-1 flex items-center justify-between gap-4">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-ink text-canvas font-medium text-[13px] hover:opacity-90 transition-opacity disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? 'Sending...' : 'Send message'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
