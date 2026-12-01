import { profile } from '../data/profile';

export default function Research({ onOpenProject }) {
  const { research } = profile;

  return (
    <section id="research" className="border-b border-line py-16 sm:py-20">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left 7 Columns: Publication Abstract */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
              <span>{research.venue}</span>
              <span aria-hidden="true">·</span>
              <span className="text-accent">{research.date}</span>
            </div>

            <h2 className="font-serif italic text-[28px] sm:text-[36px] leading-[1.18] tracking-[-0.015em] text-ink font-normal">
              “{research.title}”
            </h2>

            <p className="text-[15px] text-ink-secondary leading-[1.7] max-w-[62ch]">
              {research.summary}
            </p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 pt-2 text-[13px]">
              <a
                href={research.paperUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center px-4 py-2 rounded-full bg-ink text-canvas font-medium hover:opacity-90 transition-opacity"
              >
                Read Paper (PDF) ↗
              </a>
              <a
                href={research.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="editorial-link text-ink-secondary hover:text-ink"
              >
                GitHub repository ↗
              </a>
              <button
                type="button"
                onClick={() => onOpenProject(research.projectSlug)}
                className="editorial-link text-ink-secondary hover:text-ink"
              >
                Architecture notes →
              </button>
            </div>
          </div>

          {/* Right 5 Columns: Visual Benchmark Artifact */}
          <div className="lg:col-span-5 rounded-xl border border-line-strong bg-surface p-6 sm:p-7 space-y-6">
            <div className="flex items-baseline justify-between border-b border-line pb-4">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                  DeepGlobe Land Cover
                </div>
                <div className="font-mono text-2xl sm:text-3xl font-medium text-ink mt-1">
                  65.81% mIoU
                </div>
              </div>
              <span className="font-mono text-[11px] text-accent">SegFormer MiT-b3</span>
            </div>

            {/* Visual Spearman Correlation Comparison */}
            <div className="space-y-4">
              <div className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                Uncertainty–Error Rank Correlation (Spearman <span className="normal-case">ρ</span>)
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-ink">Evidential DL (Single Pass)</span>
                  <span className="font-mono text-accent">ρ = 0.506</span>
                </div>
                <div className="h-2 rounded-full bg-elevated overflow-hidden">
                  <div className="h-full rounded-full bg-accent w-[82%]" />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-ink-secondary">MC Dropout Baseline (Multi-Pass)</span>
                  <span className="font-mono text-ink-muted">ρ = 0.350</span>
                </div>
                <div className="h-2 rounded-full bg-elevated overflow-hidden">
                  <div className="h-full rounded-full bg-ink-muted/60 w-[56%]" />
                </div>
              </div>
            </div>

            <p className="text-[12px] text-ink-muted leading-relaxed pt-3 border-t border-line">
              Single-pass Dirichlet evidence parameterization delivers stronger error localization
              while avoiding multi-pass Monte Carlo inference latency on high-resolution imagery.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
