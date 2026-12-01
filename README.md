# Hrishikesh S Raj — Portfolio

Personal engineering portfolio built with React 19, Vite, Tailwind CSS, and Framer Motion, showcasing flagship systems (**Juno**, **MedQ**, **Uncertainty-Aware SegFormer**, **GeoRisk AI**), independent client deliveries, and IEEE deep learning research.

**Live Site:** [rishi-portfolio1.vercel.app](https://rishi-portfolio1.vercel.app/)

## Highlights

- **Interactive System Architecture Canvas:** Switch live between custom SVG system topologies for Juno, MedQ, SegFormer, and GeoRisk AI right in the hero.
- **Architectural Case Study Drawer (`?project=<slug>`):** Native `<dialog>` reading sheets with shareable deep links, browser history sync, and full architecture/trade-off breakdowns.
- **Command Palette (`⌘K` / `Ctrl+K`):** Keyboard-driven quick navigation across case studies, sections, Resume PDF, IEEE paper, email copy, and theme switching.
- **Dark Obsidian / Light Archival Paper Theme:** Persisted via `localStorage` with zero-flash `<meta name="color-scheme">` initialization and cross-tab sync.
- **Accessible Contact Form:** Post-interaction `:user-invalid` validation with ARIA live announcements wired to Formspree.

## Project Structure

```text
src/
├── components/   # Navbar, ArchitectureCanvas, ProjectDrawer, CommandPalette, ThemeToggle
├── data/         # Structured portfolio content (profile, projects, clients, skills)
├── hooks/        # useTheme, useProjectDrawer (?project=slug), useBangaloreTime
├── sections/     # Hero, Projects, ClientWork, Research, Background, Contact, Footer
├── App.jsx
└── index.css     # Semantic theme tokens & native <dialog> styles
```

## Local Development

```bash
npm install
npm run dev
```

## Lint & Production Build

```bash
npm run lint
npm run build
```
