import { useMemo, useState } from 'react';
import { ArrowRight, Lock } from 'lucide-react';
import { PROJECT_CATEGORIES, projects } from '../data/projects';

function ProjectVisual({ slug }) {
  if (slug === 'juno') {
    return (
      <svg viewBox="0 0 360 88" className="w-full h-[88px]" aria-hidden="true">
        {/* Multi-tenant isolated columns */}
        {[0, 1, 2, 3].map((col) => {
          const x = 18 + col * 84;
          const active = col === 1 || col === 2;
          return (
            <g key={col}>
              <rect
                x={x}
                y="14"
                width="70"
                height="60"
                rx="6"
                fill={active ? 'var(--bg-elevated)' : 'var(--bg-canvas)'}
                stroke={active ? 'var(--accent)' : 'var(--border-strong)'}
                strokeOpacity={active ? '0.6' : '0.8'}
              />
              <line x1={x + 10} y1="28" x2={x + 42} y2="28" stroke="var(--text-muted)" strokeWidth="2" strokeLinecap="round" />
              <line x1={x + 10} y1="40" x2={x + 56} y2="40" stroke="var(--border-strong)" strokeWidth="1.5" strokeLinecap="round" />
              <line x1={x + 10} y1="50" x2={x + 48} y2="50" stroke="var(--border-strong)" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx={x + 58} cy="28" r="2.5" fill={active ? 'var(--accent)' : 'var(--text-muted)'} />
            </g>
          );
        })}
      </svg>
    );
  }

  if (slug === 'medq') {
    return (
      <svg viewBox="0 0 360 88" className="w-full h-[88px]" aria-hidden="true">
        {/* Real-time queue token slots & waveform */}
        <path
          d="M16 44 H76 L88 22 L102 64 L114 44 H168"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1.5"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${184 + i * 54}, 22)`}>
            <rect
              width="44"
              height="44"
              rx="6"
              fill={i === 0 ? 'var(--bg-elevated)' : 'var(--bg-canvas)'}
              stroke={i === 0 ? 'var(--accent)' : 'var(--border-strong)'}
            />
            <text
              x="22"
              y="26"
              textAnchor="middle"
              fill={i === 0 ? 'var(--accent)' : 'var(--text-secondary)'}
              fontSize="10"
              fontFamily="JetBrains Mono, monospace"
            >
              #0{i + 4}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  if (slug === 'uncertainty-aware-segformer') {
    const opacities = [0.1, 0.25, 0.65, 0.2, 0.12, 0.4, 0.85, 0.35, 0.15, 0.22, 0.55, 0.18];
    return (
      <svg viewBox="0 0 360 88" className="w-full h-[88px]" aria-hidden="true">
        {/* Epistemic uncertainty heatmap patch + Dirichlet curve */}
        <g transform="translate(20, 16)">
          {opacities.map((op, i) => {
            const col = i % 6;
            const row = Math.floor(i / 6);
            return (
              <rect
                key={i}
                x={col * 24}
                y={row * 28}
                width="20"
                height="22"
                rx="3"
                fill="var(--accent)"
                fillOpacity={op}
                stroke="var(--border-strong)"
              />
            );
          })}
        </g>
        <path
          d="M190 68 C222 68, 232 20, 264 20 C296 20, 306 68, 340 68"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1.5"
        />
        <path
          d="M190 68 C230 68, 248 44, 282 44 C312 44, 322 68, 340 68"
          fill="none"
          stroke="var(--border-strong)"
          strokeWidth="1.25"
          strokeDasharray="3 3"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 360 88" className="w-full h-[88px]" aria-hidden="true">
      {/* Topographic contour lines for GeoRisk AI */}
      <path
        d="M14 68 Q90 18, 178 46 T346 28"
        fill="none"
        stroke="var(--border-strong)"
        strokeWidth="1.2"
      />
      <path
        d="M14 54 Q96 8, 184 36 T346 18"
        fill="none"
        stroke="var(--accent)"
        strokeOpacity="0.7"
        strokeWidth="1.35"
      />
      <path
        d="M14 78 Q88 34, 174 60 T346 44"
        fill="none"
        stroke="var(--border-strong)"
        strokeWidth="1.1"
        strokeDasharray="4 4"
      />
      <circle cx="182" cy="36" r="4" fill="var(--accent)" />
      <circle cx="182" cy="36" r="10" fill="none" stroke="var(--accent)" strokeOpacity="0.35" />
    </svg>
  );
}

export default function Projects({ onOpenProject }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="systems" className="border-b border-line py-16 sm:py-20">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 space-y-10">
        {/* Section Header + Category Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
              Selected Systems
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal tracking-[-0.02em] text-ink">
              Architectures built from scratch.
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter systems by category"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px]"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={isActive}
                  className={`pb-1 transition-colors whitespace-nowrap ${
                    isActive
                      ? 'text-ink border-b border-ink font-medium'
                      : 'text-ink-muted hover:text-ink-secondary border-b border-transparent'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Wide 2-Column Architectural Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-2 border-t border-l border-line">
          {filteredProjects.map((project) => (
            <article
              key={project.slug}
              className="group relative border-r border-b border-line bg-canvas hover:bg-surface/70 transition-colors p-6 sm:p-8 flex flex-col justify-between gap-6"
            >
              <div className="space-y-5">
                {/* Top Metadata Line */}
                <div className="flex items-center justify-between gap-4 font-mono text-[11px] text-ink-muted">
                  <span>
                    {project.category} · {project.year}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-ink-secondary">
                    {!project.links.github && !project.links.live && (
                      <Lock className="w-3 h-3 text-ink-muted" aria-hidden="true" />
                    )}
                    {project.metric}
                  </span>
                </div>

                {/* Bespoke Architectural Visual Strip */}
                <div className="rounded-lg border border-line bg-surface/80 overflow-hidden px-2">
                  <ProjectVisual slug={project.slug} />
                </div>

                {/* Title & Description */}
                <div className="space-y-2">
                  <h3 className="font-serif text-2xl sm:text-[26px] font-normal tracking-[-0.015em] text-ink group-hover:text-accent transition-colors">
                    <button
                      type="button"
                      onClick={() => onOpenProject(project.slug)}
                      className="text-left focus-visible:outline-none after:content-[''] after:absolute after:inset-0"
                    >
                      {project.title}
                    </button>
                  </h3>
                  <p className="text-[13px] font-mono text-ink-muted">{project.subtitle}</p>
                  <p className="text-[14.5px] text-ink-secondary leading-[1.65] pt-1">
                    {project.oneLiner}
                  </p>
                </div>
              </div>

              {/* Footer: Stack & Direct Actions */}
              <div className="pt-5 border-t border-line flex flex-wrap items-center justify-between gap-4">
                <span className="font-mono text-[11px] text-ink-muted">
                  {project.stack.slice(0, 4).join(' · ')}
                </span>

                <div className="relative z-10 flex items-center gap-4 text-[12.5px]">
                  {project.links.live && (
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noreferrer"
                      className="editorial-link text-ink-secondary hover:text-ink"
                    >
                      Live ↗
                    </a>
                  )}
                  {project.links.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noreferrer"
                      className="editorial-link text-ink-secondary hover:text-ink"
                    >
                      GitHub ↗
                    </a>
                  )}
                  {project.links.paper && (
                    <a
                      href={project.links.paper}
                      target="_blank"
                      rel="noreferrer"
                      className="editorial-link text-ink-secondary hover:text-ink"
                    >
                      Paper ↗
                    </a>
                  )}
                  <span className="inline-flex items-center gap-1 font-medium text-ink group-hover:text-accent transition-colors">
                    Case study
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
