export const PROJECT_CATEGORIES = ['All', 'Backend & SaaS', 'Real-Time', 'AI & Geospatial'];

export const projects = [
  {
    slug: 'juno',
    title: 'Juno',
    subtitle: 'Multi-tenant white-label school & therapy SaaS',
    category: 'Backend & SaaS',
    year: '2026',
    metric: '24 Django apps',
    visibility: 'Private',
    oneLiner:
      'A 24-app modular Django/DRF monolith and React 19 platform where each school gets isolated campus data, custom terminology, and toggleable modules.',
    keyMetrics: [
      { label: 'Architecture', value: '24 Django apps' },
      { label: 'Isolation', value: 'Org + campus' },
      { label: 'Upload security', value: 'S3/R2 + ClamAV' },
    ],
    stack: [
      'Django 5.2',
      'DRF',
      'React 19',
      'PostgreSQL',
      'Redis',
      'AWS Lightsail',
      'S3 / R2',
      'ClamAV',
      'Pytest / Vitest',
    ],
    caseStudy: {
      overview:
        'Juno distills clinical therapy and specialized school workflows into a single white-label SaaS core. New organizations onboard without branching the codebase — branding, enabled modules, and domain vocabulary all resolve dynamically per tenant.',
      problem:
        'Therapy centers and specialized schools rely on tangled spreadsheets and one-off tools for admissions, attendance, therapy episodes, and parent updates — yet every institution uses different role titles, schedules, and workflows.',
      architecture: [
        '24 bounded Django 5.2 / DRF apps covering admissions, attendance, scheduling, clinical therapy episodes, daily snapshots, messaging, weekly reports, documents, and finance.',
        'White-label configuration engine backed by OrganizationSettings (/api/v1/settings/) delivering per-school branding, feature-module flags, and terminology dictionaries.',
        'React 19 portal wired with tenant context, isModuleEnabled(), and term() helpers so routes, forms, and labels adapt automatically per organization.',
        'PostgreSQL with strict org/campus boundaries, Redis caching, S3 & Cloudflare R2 storage scanned with ClamAV, and automated Pytest & Vitest suites.',
      ],
      decisions: [
        'Stayed with a modular monolith instead of splitting into microservices so clinical episodes, attendance, and billing share ACID transactions while keeping AWS Lightsail hosting lean.',
        'Enforced tenant and campus scoping centrally at the API permission layer so pluggable modules cannot leak cross-organization rows.',
        'Modeled terminology and module flags as first-class API contracts rather than frontend conditionals, eliminating per-client forks.',
      ],
      impact: [
        'Completed Phase 1 white-label core with dynamic school branding, feature toggles, and terminology mapping.',
        'Consolidated shared clinical and school logic into reusable pluggable modules backed by Pytest and Vitest.',
      ],
    },
    links: {
      github: null,
      live: null,
      paper: null,
    },
  },
  {
    slug: 'medq',
    title: 'MedQ',
    subtitle: 'Real-time hospital queue & ETA prediction system',
    category: 'Real-Time',
    year: '2026',
    metric: 'WebSockets · PG locks',
    visibility: 'Private',
    oneLiner:
      'Dual-portal outpatient queue engine using FastAPI WebSockets, PostgreSQL row-locked token issuance, lab transfer routing, and an EMA + shadow-mode ML ETA pipeline.',
    keyMetrics: [
      { label: 'Live sync', value: 'WebSockets' },
      { label: 'Token safety', value: 'PG row locks' },
      { label: 'Wait estimates', value: 'EMA + ML shadow' },
    ],
    stack: [
      'FastAPI',
      'WebSockets',
      'React',
      'PostgreSQL',
      'SQLAlchemy',
      'Alembic',
      'GitHub Actions',
    ],
    caseStudy: {
      overview:
        'MedQ synchronizes outpatient flow across two React apps — a patient booking/tracking portal and a staff operations suite for reception desks, doctors, and diagnostic labs.',
      problem:
        'Busy outpatient clinics deal with token-number race conditions under concurrent desk bookings, opaque wait times, and broken queue continuity whenever a patient is sent out for mid-visit lab work.',
      architecture: [
        'FastAPI backend streaming live queue transitions over WebSockets to patient devices, reception desks, doctor consoles, and lab views.',
        'PostgreSQL row-level locking on token issuance to guarantee strictly monotonic, duplicate-free numbering under concurrent check-ins.',
        'Multi-stage visit state machine supporting diagnostic lab transfers and return-to-doctor routing without losing patient context.',
        'Exponential Moving Average (EMA) baseline running alongside a shadow-mode ML wait-time estimator, backed by Alembic migrations and GitHub Actions CI.',
      ],
      decisions: [
        'Ran ML wait-time prediction in shadow mode alongside a deterministic EMA baseline so clinics get predictable ETAs immediately while collecting real telemetry before promoting models.',
        'Used database row locks instead of in-memory counters so queue numbering remains consistent across worker restarts and concurrent desks.',
      ],
      impact: [
        'Verified full synthetic staging across patient check-in, doctor consultation, and lab transfer/return flows.',
        'Eliminated duplicate token race conditions and wired CI verification over migrations and queue transitions.',
      ],
    },
    links: {
      github: null,
      live: null,
      paper: null,
    },
  },
  {
    slug: 'uncertainty-aware-segformer',
    title: 'Uncertainty-Aware SegFormer',
    subtitle: 'Evidential deep learning for satellite segmentation',
    category: 'AI & Geospatial',
    year: '2026',
    metric: '65.81% mIoU · IEEE',
    visibility: 'Paper + Code',
    oneLiner:
      'First-author IEEE paper pairing SegFormer MiT-b3 with Evidential Deep Learning for single-pass epistemic uncertainty and out-of-distribution detection.',
    keyMetrics: [
      { label: 'DeepGlobe', value: '65.81% mIoU' },
      { label: 'EDL correlation', value: 'ρ = 0.506' },
      { label: 'MC Dropout', value: 'ρ = 0.350' },
    ],
    stack: ['Python', 'PyTorch', 'SegFormer MiT-b3', 'Evidential DL', 'Rasterio', 'DeepGlobe'],
    caseStudy: {
      overview:
        'Standard segmentation models emit overconfident softmax probabilities even on unseen terrain or degraded imagery. This paper replaces the softmax head on SegFormer MiT-b3 with a Dirichlet evidential head to quantify pixel-level uncertainty in one forward pass.',
      problem:
        'Remote-sensing pipelines cannot afford silent misclassifications, while Monte Carlo Dropout multiplies inference latency across high-resolution satellite tiles.',
      architecture: [
        'SegFormer MiT-b3 encoder and MLP decoder outputting non-negative Dirichlet evidence parameters per pixel.',
        'KL-divergence regularized evidential loss with annealing to balance segmentation accuracy against calibration and uncertainty sharpness.',
        'DeepGlobe Land Cover evaluation benchmarking EDL against MC Dropout across mIoU, calibration, error localization, and inference cost.',
        'Out-of-distribution testing under synthetic corruptions verifying epistemic uncertainty localization on degraded pixels.',
      ],
      decisions: [
        'Used single-pass Dirichlet evidence parameterization instead of multi-sample MC Dropout, cutting inference cost while improving error-uncertainty alignment.',
        'Ran ablations over KL-regularization strength to prevent evidence collapse on rare land-cover classes.',
      ],
      impact: [
        'Accepted as a first-author IEEE conference paper (August 2026).',
        'Reached 65.81% mIoU on DeepGlobe with stronger uncertainty-error rank correlation (ρ = 0.506) than MC Dropout (ρ = 0.350).',
      ],
    },
    links: {
      github: 'https://github.com/hrishidev1/Transformer-based-satellite-segformer',
      live: null,
      paper: '/research-paper.pdf',
    },
  },
  {
    slug: 'georisk-ai',
    title: 'GeoRisk AI',
    subtitle: 'Spatial backend & raster hazard analysis platform',
    category: 'AI & Geospatial',
    year: '2026',
    metric: 'FastAPI · PostGIS',
    visibility: 'Live + Code',
    oneLiner:
      'Spatial REST backend and viewer using FastAPI, PostgreSQL/PostGIS, Rasterio, GDAL, and Docker for GeoTIFF validation, terrain analysis, and hazard segmentation.',
    keyMetrics: [
      { label: 'Spatial store', value: 'PostGIS' },
      { label: 'Raster engine', value: 'GDAL / Rasterio' },
      { label: 'Deployment', value: 'Docker + Vercel' },
    ],
    stack: ['FastAPI', 'PostgreSQL', 'PostGIS', 'SQLAlchemy', 'Rasterio', 'GDAL', 'Docker', 'PyTorch'],
    caseStudy: {
      overview:
        'GeoRisk AI turns satellite segmentation research into a usable spatial backend — managing study regions in PostGIS, validating uploaded GeoTIFFs, computing terrain derivatives, and overlaying uncertainty-aware predictions.',
      problem:
        'Geospatial ML projects often stay locked inside local notebooks without projection validation, spatial indexing, or repeatable API boundaries.',
      architecture: [
        'Modular FastAPI service with PostGIS spatial schemas, spatial indexing, and SQLAlchemy models for study regions and raster metadata.',
        'Deterministic GeoTIFF ingestion, CRS validation, and terrain derivative computation with Rasterio and GDAL.',
        'Integrated SegFormer + Evidential Deep Learning inference pipeline alongside a deployed web client.',
      ],
      decisions: [
        'Stored geometries natively in PostGIS rather than JSON bounding boxes so spatial intersection queries stay indexed and fast.',
        'Decoupled fast raster validation and metadata extraction from heavy model inference so malformed rasters fail immediately.',
      ],
      impact: [
        'Shipped a live web deployment paired with a containerized FastAPI/PostGIS backend.',
        'Bridged peer-reviewed Evidential SegFormer research into a production REST architecture.',
      ],
    },
    links: {
      github: 'https://github.com/hrishidev1/georisk-ai',
      live: 'https://georisk-ai-weld.vercel.app/',
      paper: null,
    },
  },
];
