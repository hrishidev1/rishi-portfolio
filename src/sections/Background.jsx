import { profile } from '../data/profile';
import { skillGroups } from '../data/skills';

export default function Background() {
  return (
    <section id="background" className="border-b border-line py-16 sm:py-20">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left 6 Columns: Technical Toolkit */}
          <div id="stack" className="lg:col-span-6 space-y-6">
            <div className="space-y-1.5">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                Toolkit
              </p>
              <h2 className="font-serif text-3xl font-normal tracking-[-0.02em] text-ink">
                Stack &amp; Infrastructure
              </h2>
            </div>

            <dl className="border-t border-line divide-y divide-line">
              {skillGroups.map((group) => (
                <div
                  key={group.label}
                  className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-5 items-baseline"
                >
                  <dt className="sm:col-span-4 text-[13px] font-medium text-ink">{group.label}</dt>
                  <dd className="sm:col-span-8 text-[13.5px] text-ink-secondary leading-relaxed">
                    {group.items}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right 6 Columns: Experience, Education & Resume */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-1.5">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                Background
              </p>
              <h2 className="font-serif text-3xl font-normal tracking-[-0.02em] text-ink">
                Experience &amp; Education
              </h2>
            </div>

            <div className="border-t border-line divide-y divide-line">
              {profile.experience.map((item) => (
                <article key={item.role} className="py-5 space-y-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-[15.5px] font-medium text-ink">{item.role}</h3>
                    <span className="font-mono text-[11.5px] text-ink-muted">{item.period}</span>
                  </div>
                  <p className="font-mono text-[11.5px] text-accent">{item.org}</p>
                  <p className="text-[14px] text-ink-secondary leading-[1.65] pt-0.5">
                    {item.summary}
                  </p>
                </article>
              ))}
            </div>

            {/* Clean Resume Bar */}
            <div className="rounded-xl border border-line-strong bg-surface p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-[14px] font-medium text-ink">Resume — 2026 PDF</div>
                <div className="text-[12.5px] text-ink-muted mt-0.5">
                  1-page ATS format · Updated December 2026
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center px-4 py-2 rounded-full bg-ink text-canvas font-medium text-xs hover:opacity-90 transition-opacity"
                >
                  View PDF ↗
                </a>
                <a
                  href={profile.resumeUrl}
                  download="Hrishikesh_S_Raj_Resume_2026.pdf"
                  className="inline-flex items-center px-3.5 py-2 rounded-full border border-line-strong text-ink text-xs hover:border-accent hover:text-accent transition-colors"
                >
                  Download
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
