import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { projects } from '../data/projects';

const DIAGRAMS = {
  juno: {
    caption: 'Multi-tenant white-label isolation · 24 modular Django apps',
    render: () => (
      <svg viewBox="0 0 460 220" className="w-full h-full" role="img" aria-label="Juno multi-tenant architecture diagram">
        {/* Connectors */}
        <path d="M108 55 H155 V110 H175" fill="none" stroke="var(--border-strong)" strokeWidth="1.25" className="flow-dash" />
        <path d="M108 165 H155 V110 H175" fill="none" stroke="var(--border-strong)" strokeWidth="1.25" className="flow-dash" />
        <path d="M295 110 H335 V55 H348" fill="none" stroke="var(--accent)" strokeWidth="1.25" className="flow-dash" />
        <path d="M295 110 H348" fill="none" stroke="var(--border-strong)" strokeWidth="1.25" className="flow-dash" />
        <path d="M295 110 H335 V165 H348" fill="none" stroke="var(--border-strong)" strokeWidth="1.25" className="flow-dash" />

        {/* Left: Tenants */}
        <rect x="14" y="32" width="94" height="46" rx="7" fill="var(--bg-surface)" stroke="var(--border-strong)" />
        <text x="61" y="52" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5" fontFamily="Inter, sans-serif" fontWeight="500">School A</text>
        <text x="61" y="66" textAnchor="middle" fill="var(--text-muted)" fontSize="8.5" fontFamily="JetBrains Mono, monospace">term() · brand</text>

        <rect x="14" y="142" width="94" height="46" rx="7" fill="var(--bg-surface)" stroke="var(--border-strong)" />
        <text x="61" y="162" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5" fontFamily="Inter, sans-serif" fontWeight="500">Clinic B</text>
        <text x="61" y="176" textAnchor="middle" fill="var(--text-muted)" fontSize="8.5" fontFamily="JetBrains Mono, monospace">modules[]</text>

        {/* Center: Core Monolith */}
        <rect x="175" y="66" width="120" height="88" rx="9" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.2" />
        <text x="235" y="88" textAnchor="middle" fill="var(--accent)" fontSize="8.5" fontFamily="JetBrains Mono, monospace">DJANGO 5.2 · DRF</text>
        <text x="235" y="108" textAnchor="middle" fill="var(--text-primary)" fontSize="12" fontFamily="Inter, sans-serif" fontWeight="600">24-App Core</text>
        <text x="235" y="126" textAnchor="middle" fill="var(--text-secondary)" fontSize="8.5" fontFamily="JetBrains Mono, monospace">OrgSettings + RBAC</text>
        <text x="235" y="141" textAnchor="middle" fill="var(--text-muted)" fontSize="8" fontFamily="JetBrains Mono, monospace">Clinical · Finance</text>

        {/* Right: Infra */}
        <rect x="348" y="34" width="98" height="42" rx="7" fill="var(--bg-surface)" stroke="var(--border-strong)" />
        <text x="397" y="52" textAnchor="middle" fill="var(--text-primary)" fontSize="10" fontFamily="Inter, sans-serif" fontWeight="500">PostgreSQL</text>
        <text x="397" y="65" textAnchor="middle" fill="var(--text-muted)" fontSize="8" fontFamily="JetBrains Mono, monospace">org / campus scope</text>

        <rect x="348" y="89" width="98" height="42" rx="7" fill="var(--bg-surface)" stroke="var(--border-strong)" />
        <text x="397" y="107" textAnchor="middle" fill="var(--text-primary)" fontSize="10" fontFamily="Inter, sans-serif" fontWeight="500">S3 / R2</text>
        <text x="397" y="120" textAnchor="middle" fill="var(--text-muted)" fontSize="8" fontFamily="JetBrains Mono, monospace">ClamAV scan</text>

        <rect x="348" y="144" width="98" height="42" rx="7" fill="var(--bg-surface)" stroke="var(--border-strong)" />
        <text x="397" y="162" textAnchor="middle" fill="var(--text-primary)" fontSize="10" fontFamily="Inter, sans-serif" fontWeight="500">Redis + CI</text>
        <text x="397" y="175" textAnchor="middle" fill="var(--text-muted)" fontSize="8" fontFamily="JetBrains Mono, monospace">Pytest · Vitest</text>
      </svg>
    ),
  },
  medq: {
    caption: 'Live WebSocket state sync · PostgreSQL row-locked token issuance',
    render: () => (
      <svg viewBox="0 0 460 220" className="w-full h-full" role="img" aria-label="MedQ real-time queue architecture diagram">
        <path d="M112 62 H166" fill="none" stroke="var(--accent)" strokeWidth="1.25" className="flow-dash" />
        <path d="M112 158 H144 V120 H166" fill="none" stroke="var(--border-strong)" strokeWidth="1.25" className="flow-dash" />
        <path d="M294 92 H346" fill="none" stroke="var(--accent)" strokeWidth="1.25" className="flow-dash" />
        <path d="M294 134 H322 V164 H346" fill="none" stroke="var(--border-strong)" strokeWidth="1.25" className="flow-dash" />
        <path d="M396 116 V142" fill="none" stroke="var(--border-strong)" strokeWidth="1.2" strokeDasharray="3 3" />

        {/* Left: Dual Portals */}
        <rect x="14" y="38" width="98" height="48" rx="7" fill="var(--bg-surface)" stroke="var(--border-strong)" />
        <text x="63" y="59" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5" fontFamily="Inter, sans-serif" fontWeight="500">Patient Portal</text>
        <text x="63" y="74" textAnchor="middle" fill="var(--text-muted)" fontSize="8.5" fontFamily="JetBrains Mono, monospace">Book · Live ETA</text>

        <rect x="14" y="134" width="98" height="48" rx="7" fill="var(--bg-surface)" stroke="var(--border-strong)" />
        <text x="63" y="155" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5" fontFamily="Inter, sans-serif" fontWeight="500">Staff Console</text>
        <text x="63" y="170" textAnchor="middle" fill="var(--text-muted)" fontSize="8.5" fontFamily="JetBrains Mono, monospace">Desk · Doc · Lab</text>

        {/* Center: FastAPI WebSocket Hub */}
        <rect x="166" y="54" width="128" height="106" rx="9" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.2" />
        <text x="230" y="77" textAnchor="middle" fill="var(--accent)" fontSize="8.5" fontFamily="JetBrains Mono, monospace">FASTAPI · WS</text>
        <text x="230" y="98" textAnchor="middle" fill="var(--text-primary)" fontSize="12" fontFamily="Inter, sans-serif" fontWeight="600">Queue Engine</text>
        <text x="230" y="117" textAnchor="middle" fill="var(--text-secondary)" fontSize="8.5" fontFamily="JetBrains Mono, monospace">SELECT FOR UPDATE</text>
        <text x="230" y="133" textAnchor="middle" fill="var(--text-muted)" fontSize="8" fontFamily="JetBrains Mono, monospace">Lab Transfer ↔ Return</text>
        <text x="230" y="148" textAnchor="middle" fill="var(--text-muted)" fontSize="8" fontFamily="JetBrains Mono, monospace">Alembic · CI</text>

        {/* Right: PG + ETA */}
        <rect x="346" y="64" width="100" height="52" rx="7" fill="var(--bg-surface)" stroke="var(--border-strong)" />
        <text x="396" y="86" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5" fontFamily="Inter, sans-serif" fontWeight="500">PostgreSQL</text>
        <text x="396" y="101" textAnchor="middle" fill="var(--text-muted)" fontSize="8" fontFamily="JetBrains Mono, monospace">Row-locked tokens</text>

        <rect x="346" y="142" width="100" height="48" rx="7" fill="var(--bg-surface)" stroke="var(--border-strong)" />
        <text x="396" y="162" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5" fontFamily="Inter, sans-serif" fontWeight="500">ETA Pipeline</text>
        <text x="396" y="177" textAnchor="middle" fill="var(--accent)" fontSize="8" fontFamily="JetBrains Mono, monospace">EMA + Shadow ML</text>
      </svg>
    ),
  },
  'uncertainty-aware-segformer': {
    caption: 'Single-pass epistemic uncertainty · IEEE First Author (Aug 2026)',
    render: () => (
      <svg viewBox="0 0 460 220" className="w-full h-full" role="img" aria-label="Uncertainty-Aware SegFormer evidential pipeline">
        <path d="M104 110 H142" fill="none" stroke="var(--border-strong)" strokeWidth="1.25" className="flow-dash" />
        <path d="M274 110 H312 V66 H334" fill="none" stroke="var(--accent)" strokeWidth="1.25" className="flow-dash" />
        <path d="M274 110 H312 V154 H334" fill="none" stroke="var(--border-strong)" strokeWidth="1.25" className="flow-dash" />

        {/* Input Satellite Patch */}
        <rect x="14" y="68" width="90" height="84" rx="7" fill="var(--bg-surface)" stroke="var(--border-strong)" />
        {/* Mini grid representing satellite bands */}
        <rect x="28" y="82" width="18" height="18" rx="2" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
        <rect x="50" y="82" width="18" height="18" rx="2" fill="var(--accent)" fillOpacity="0.28" stroke="var(--accent)" strokeOpacity="0.5" />
        <rect x="72" y="82" width="18" height="18" rx="2" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
        <rect x="28" y="104" width="18" height="18" rx="2" fill="var(--accent)" fillOpacity="0.18" stroke="var(--border-strong)" />
        <rect x="50" y="104" width="18" height="18" rx="2" fill="var(--bg-elevated)" stroke="var(--border-strong)" />
        <rect x="72" y="104" width="18" height="18" rx="2" fill="var(--accent)" fillOpacity="0.35" stroke="var(--accent)" strokeOpacity="0.5" />
        <text x="59" y="142" textAnchor="middle" fill="var(--text-muted)" fontSize="8.5" fontFamily="JetBrains Mono, monospace">DeepGlobe Tile</text>

        {/* Center: SegFormer + EDL */}
        <rect x="142" y="58" width="132" height="104" rx="9" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.2" />
        <text x="208" y="80" textAnchor="middle" fill="var(--accent)" fontSize="8.5" fontFamily="JetBrains Mono, monospace">SEGFORMER MiT-b3</text>
        <text x="208" y="101" textAnchor="middle" fill="var(--text-primary)" fontSize="11.5" fontFamily="Inter, sans-serif" fontWeight="600">Dirichlet EDL Head</text>
        <text x="208" y="120" textAnchor="middle" fill="var(--text-secondary)" fontSize="8.5" fontFamily="JetBrains Mono, monospace">KL Annealing Loss</text>
        <text x="208" y="138" textAnchor="middle" fill="var(--text-muted)" fontSize="8" fontFamily="JetBrains Mono, monospace">1 Forward Pass · OOD</text>

        {/* Right: Outputs */}
        <rect x="334" y="40" width="112" height="52" rx="7" fill="var(--bg-surface)" stroke="var(--border-strong)" />
        <text x="390" y="61" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600">65.81% mIoU</text>
        <text x="390" y="77" textAnchor="middle" fill="var(--text-muted)" fontSize="8.5" fontFamily="Inter, sans-serif">Land Cover Mask</text>

        <rect x="334" y="128" width="112" height="52" rx="7" fill="var(--bg-surface)" stroke="var(--accent)" strokeOpacity="0.5" />
        <text x="390" y="149" textAnchor="middle" fill="var(--accent)" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600">ρ = 0.506</text>
        <text x="390" y="165" textAnchor="middle" fill="var(--text-muted)" fontSize="8.5" fontFamily="Inter, sans-serif">vs MCD ρ = 0.350</text>
      </svg>
    ),
  },
  'georisk-ai': {
    caption: 'Spatial PostGIS indexing · GDAL / Rasterio pipeline · Live deployment',
    render: () => (
      <svg viewBox="0 0 460 220" className="w-full h-full" role="img" aria-label="GeoRisk AI spatial pipeline diagram">
        <path d="M110 110 H152" fill="none" stroke="var(--border-strong)" strokeWidth="1.25" className="flow-dash" />
        <path d="M284 110 H334 V68 H346" fill="none" stroke="var(--accent)" strokeWidth="1.25" className="flow-dash" />
        <path d="M284 110 H334 V154 H346" fill="none" stroke="var(--border-strong)" strokeWidth="1.25" className="flow-dash" />

        {/* Left: GeoTIFF */}
        <rect x="14" y="76" width="96" height="68" rx="7" fill="var(--bg-surface)" stroke="var(--border-strong)" />
        <text x="62" y="102" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5" fontFamily="Inter, sans-serif" fontWeight="500">GeoTIFF</text>
        <text x="62" y="118" textAnchor="middle" fill="var(--text-muted)" fontSize="8" fontFamily="JetBrains Mono, monospace">CRS · Bounds</text>
        <text x="62" y="131" textAnchor="middle" fill="var(--text-muted)" fontSize="8" fontFamily="JetBrains Mono, monospace">DEM Derivatives</text>

        {/* Center: FastAPI + GDAL */}
        <rect x="152" y="60" width="132" height="100" rx="9" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.2" />
        <text x="218" y="82" textAnchor="middle" fill="var(--accent)" fontSize="8.5" fontFamily="JetBrains Mono, monospace">FASTAPI · DOCKER</text>
        <text x="218" y="103" textAnchor="middle" fill="var(--text-primary)" fontSize="11.5" fontFamily="Inter, sans-serif" fontWeight="600">Raster Engine</text>
        <text x="218" y="122" textAnchor="middle" fill="var(--text-secondary)" fontSize="8.5" fontFamily="JetBrains Mono, monospace">Rasterio + GDAL</text>
        <text x="218" y="138" textAnchor="middle" fill="var(--text-muted)" fontSize="8" fontFamily="JetBrains Mono, monospace">Validation + Metadata</text>

        {/* Right: PostGIS + Viewer */}
        <rect x="346" y="42" width="100" height="52" rx="7" fill="var(--bg-surface)" stroke="var(--border-strong)" />
        <text x="396" y="64" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5" fontFamily="Inter, sans-serif" fontWeight="500">PostGIS</text>
        <text x="396" y="79" textAnchor="middle" fill="var(--text-muted)" fontSize="8" fontFamily="JetBrains Mono, monospace">Spatial Indexing</text>

        <rect x="346" y="128" width="100" height="52" rx="7" fill="var(--bg-surface)" stroke="var(--border-strong)" />
        <text x="396" y="150" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5" fontFamily="Inter, sans-serif" fontWeight="500">Risk Overlay</text>
        <text x="396" y="165" textAnchor="middle" fill="var(--accent)" fontSize="8" fontFamily="JetBrains Mono, monospace">Vercel Live App</text>
      </svg>
    ),
  },
};

export default function ArchitectureCanvas({ onOpenProject }) {
  const [activeSlug, setActiveSlug] = useState('juno');
  const activeProject = projects.find((p) => p.slug === activeSlug) ?? projects[0];
  const diagram = DIAGRAMS[activeProject.slug];

  return (
    <div className="rounded-xl border border-line-strong bg-surface overflow-hidden flex flex-col">
      {/* System Switcher Tabs */}
      <div
        role="tablist"
        aria-label="Inspect flagship system architecture"
        className="flex items-center justify-between border-b border-line bg-elevated/60 px-2 pt-2 gap-1 overflow-x-auto"
      >
        <div className="flex items-center gap-1">
          {projects.map((project) => {
            const isActive = project.slug === activeSlug;
            const shortLabel =
              project.slug === 'uncertainty-aware-segformer' ? 'SegFormer' : project.title;
            return (
              <button
                key={project.slug}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveSlug(project.slug)}
                className={`px-3 py-2 text-[12px] font-mono whitespace-nowrap rounded-t-lg border-x border-t transition-colors ${
                  isActive
                    ? 'bg-surface text-ink border-line -mb-px font-medium'
                    : 'bg-transparent text-ink-muted border-transparent hover:text-ink-secondary'
                }`}
              >
                {shortLabel}
              </button>
            );
          })}
        </div>
        <span className="hidden xl:inline font-mono text-[10px] text-ink-muted pr-2 pb-1.5">
          LIVE TOPOLOGY
        </span>
      </div>

      {/* Interactive SVG Blueprint Stage */}
      <div className="diagram-dot-bg p-4 sm:p-5 min-h-[240px] flex items-center justify-center">
        {diagram.render()}
      </div>

      {/* Architectural Readout Footer */}
      <div className="border-t border-line bg-surface px-4 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="text-[12px] font-medium text-ink">{activeProject.subtitle}</div>
          <div className="font-mono text-[11px] text-ink-muted mt-0.5">
            {diagram.caption}
          </div>
        </div>

        <button
          type="button"
          onClick={() => onOpenProject(activeProject.slug)}
          className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-line-strong bg-elevated text-[12px] font-medium text-ink hover:border-accent hover:text-accent transition-colors"
        >
          Inspect case study
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
