# Hrishikesh S Raj | Portfolio

A React and Vite portfolio for a full-stack engineer and founder of ZeroWait Solutions. It includes a project index, an IEEE publication, a public FDE résumé and a contact form.

## Development

Use Node.js 24 and run `npm ci`, followed by `npm run dev`. Run `npm run lint` and `npm run build` before reviewing the production build with `npm run preview`.

## Content

- Edit project summaries in `src/data/projects.js`. The first three entries appear under Selected work. Preserve their slugs for existing links, including `?project=medq`.
- Update the expandable work index in `src/data/clients.js`. The timeline and interactive toolkit use `src/data/profile.js` and `src/data/skills.js`.
- Project covers are original SVG illustrations in `src/components/ProjectArt.jsx`. Keep client materials, private implementation details, app screenshots and internal diagrams out of the site. Everything under `public/` is copied to the build.
- Fonts are bundled locally. The FDE download is a sanitised, standalone document. Keep phone numbers and private technical material out of that file. The theme follows the saved choice. Ctrl+K or Cmd+K opens search. Reduced motion follows the visitor's system preference.
- The contact form uses the existing Formspree endpoint. Testing validation does not require sending a message.
