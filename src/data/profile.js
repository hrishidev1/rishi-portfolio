export const profile = {
  name: 'Hrishikesh S Raj',
  shortName: 'Rishi',
  role: 'Software Engineer',
  location: 'Bengaluru, India',
  availability: 'Available for Full-Stack, Backend & Founding Engineer roles (Bengaluru or remote)',
  email: 'hrishi03512@gmail.com',
  formspreeEndpoint: 'https://formspree.io/f/mykrdwzw',
  avatar: '/avatar.jpg',
  resumeUrl: '/resume.pdf',
  researchPaperUrl: '/research-paper.pdf',
  links: {
    github: 'https://github.com/hrishidev1',
    linkedin: 'https://www.linkedin.com/in/hrishikeshsraj/',
    portfolio: 'https://rishi-portfolio1.vercel.app/',
  },
  experience: [
    {
      period: '2026 — Now',
      role: 'Independent Full-Stack Engineer',
      org: 'Freelance · Bengaluru',
      summary:
        'Shipped production software for four clients — Happy Hearts Therapy Center, Anya Care, Woodwill, and f80 — currently serving 100+ active users across clinical therapy, special education, e-commerce, and independent media. Owned discovery, data modeling, APIs, and AWS / Cloudflare / Vercel operations.',
    },
    {
      period: '2022 — 2026',
      role: 'B.Tech, Computer Science & Engineering',
      org: 'SRM Institute of Science and Technology · Chennai',
      summary:
        'Graduated May 2026 (CGPA 7.41 / 10). Focused on backend architecture, relational databases, and applied computer vision — culminating in a first-author IEEE paper on uncertainty-aware satellite image segmentation.',
    },
  ],
  research: {
    date: 'Aug 2026',
    venue: 'IEEE Conference Paper · First Author',
    title: 'Uncertainty-Aware SegFormer for Satellite Image Segmentation Using Evidential Deep Learning',
    summary:
      'Replaced standard softmax outputs in a SegFormer MiT-b3 transformer with a Dirichlet evidential head to estimate pixel-level epistemic uncertainty in a single forward pass. Evaluated on DeepGlobe Land Cover against Monte Carlo Dropout across accuracy, calibration, KL-annealing, and out-of-distribution corruptions.',
    benchmarks: [
      { label: 'DeepGlobe mIoU', value: '65.81%' },
      { label: 'EDL Error Correlation', value: 'ρ = 0.506' },
      { label: 'MC Dropout Baseline', value: 'ρ = 0.350' },
    ],
    paperUrl: '/research-paper.pdf',
    repoUrl: 'https://github.com/hrishidev1/Transformer-based-satellite-segformer',
    projectSlug: 'uncertainty-aware-segformer',
  },
};
