import { ArrowUpRight } from 'lucide-react';
import Reveal from '../components/Reveal';

const current = [
  [
    'Building',
    'GeoRisk AI',
    'Continuing development of my independent geospatial project.',
    '#georisk-ai',
  ],
  [
    'Preparing',
    'MedQ pilots',
    'Looking for clinics interested in testing MedQ with their teams.',
    '#contact',
  ],
  [
    'Growing',
    'ZeroWait Solutions',
    'Meeting business owners and exploring new client partnerships.',
    '#clients',
  ],
  [
    'Maintaining',
    'Anya Care',
    'Providing monthly support and handling requested changes.',
    '#more-work',
  ],
  ['Exploring', 'Applied AI', 'Studying how to make model outputs easier to assess.', '#research'],
];

export default function Current() {
  return (
    <section id="current" className="studio">
      <div className="shell chapter current-grid">
        <Reveal>
          <div className="eyebrow">07 / Now</div>
          <h2 className="display">
            What I’m <em>working on.</em>
          </h2>
        </Reveal>
        <div>
          {current.map(([label, title, description, url], i) => (
            <Reveal key={title} delay={0.03 * i}>
              <a
                className="current-row"
                href={url}
                onClick={() => {
                  if (url === '#contact') document.getElementById('pilot-interest')?.click();
                }}
              >
                <span className="eyebrow">{label}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
                <ArrowUpRight size={18} />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
