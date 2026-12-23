import { Braces, Atom, Server, Database, BrainCircuit, Map, Cloud, GitBranch } from 'lucide-react';

export const skillGroups = [
  {
    label: 'Languages',
    icon: Braces,
    items: ['Python', 'SQL', 'JavaScript', 'TypeScript', 'C++'],
    text: 'I use Python for backend services and research, SQL to explore and organise data, and TypeScript to build interfaces.',
  },
  {
    label: 'Frontend',
    icon: Atom,
    items: ['React', 'Next.js', 'Vite', 'Tailwind CSS', 'Three.js'],
    text: 'My frontend work ranges from interactive studio sites to web applications. I care about typography, keyboard access, motion and how quickly a page becomes usable.',
  },
  {
    label: 'Backend',
    icon: Server,
    items: ['Django', 'Django REST Framework', 'FastAPI', 'Flask', 'WebSockets'],
    text: 'I design APIs and write the software behind web products. I think about how other developers will use the API and how the product will handle errors.',
  },
  {
    label: 'Databases',
    icon: Database,
    items: ['PostgreSQL', 'PostGIS', 'Redis', 'SQLite'],
    text: 'I model relationships, write queries and think about how data changes over time. Spatial data adds another dimension, from points on a map to entire study areas.',
  },
  {
    label: 'AI & ML',
    icon: BrainCircuit,
    items: ['PyTorch', 'Scikit-learn', 'Gemini', 'RAG', 'pgvector', 'MCP'],
    text: 'I work with computer vision models and study how to measure their reliability. I’m also exploring language models, retrieval and AI tools.',
  },
  {
    label: 'Geospatial',
    icon: Map,
    items: ['Rasterio', 'GDAL', 'MapLibre'],
    text: 'I work with satellite imagery, elevation data and interactive maps. My interest is making a complex landscape legible to someone who needs to interpret it.',
  },
  {
    label: 'Cloud',
    icon: Cloud,
    items: ['AWS', 'Cloudflare', 'Railway', 'Vercel'],
    text: 'I choose hosting based on the project’s needs, the operating budget and who will maintain the software after launch.',
  },
  {
    label: 'DevOps',
    icon: GitBranch,
    items: ['Docker', 'Git', 'GitHub Actions', 'CI/CD', 'Pytest', 'Vitest'],
    text: 'I use automated checks, version control and repeatable builds to keep releases predictable and catch regressions before delivery.',
  },
];
