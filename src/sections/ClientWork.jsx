import { clientDeliveries } from '../data/clients';

export default function ClientWork() {
  return (
    <section id="clients" className="border-b border-line py-16 sm:py-20">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 4 Columns: Narrative */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
              Independent Client Work
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-ink leading-[1.15]">
              Four shipped client systems serving <em className="italic text-accent">100+ active users</em>.
            </h2>
            <p className="text-[14.5px] text-ink-secondary leading-[1.68]">
              End-to-end independent software engineering — direct stakeholder discovery, relational
              schema modeling, RBAC, and cloud deployment across AWS, Cloudflare, Railway, and
              Vercel.
            </p>
            <p className="font-mono text-[11px] text-ink-muted pt-1">
              Freelance · 2026 — Present · Bengaluru
            </p>
          </div>

          {/* Right 8 Columns: 2x2 Architectural Ledger */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 border-t border-l border-line">
            {clientDeliveries.map((client) => (
              <article
                key={client.id}
                className="border-r border-b border-line p-6 sm:p-7 flex flex-col justify-between gap-5 bg-canvas hover:bg-surface/60 transition-colors"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-[16px] font-medium text-ink tracking-[-0.01em]">
                      {client.name}
                    </h3>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-ink-muted shrink-0">
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          client.status === 'Live' ? 'bg-live' : 'bg-ink-muted'
                        }`}
                        aria-hidden="true"
                      />
                      {client.status}
                    </span>
                  </div>
                  <p className="text-[14px] text-ink-secondary leading-[1.6]">{client.scope}</p>
                </div>

                <div className="pt-3 border-t border-line font-mono text-[11px] text-ink-muted">
                  {client.stack}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
