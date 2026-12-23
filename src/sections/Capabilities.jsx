import { useState } from 'react';
import { BrainCircuit, Cloud, CodeXml, MessagesSquare, Network, PenTool, Plus } from 'lucide-react';
import Reveal from '../components/Reveal';

const capabilities = [
  [
    CodeXml,
    'Full-stack development',
    'Business software, web products and online stores.',
    'I build the interface people interact with and the services that support it. I also write tests and handle deployment so I can follow a feature all the way to launch.',
  ],
  [
    Network,
    'System design',
    'Architecture, data modelling and integrations.',
    'I start with the constraints that matter to the business, like cost, reliability and expected demand. Then I weigh the options with the team and document the decisions.',
  ],
  [
    PenTool,
    'Product & UI design',
    'Interaction design, responsive layouts and motion.',
    'I sketch the important screens, build prototypes and review them with clients. I pay particular attention to touch targets, keyboard navigation and how the design behaves on a small phone.',
  ],
  [
    BrainCircuit,
    'AI & machine learning',
    'Computer vision, applied AI and geospatial research.',
    'I’m interested in how people judge the reliability of model outputs. My research focuses on uncertainty in satellite imagery, and I’m exploring retrieval and tool use in applied AI.',
  ],
  [
    Cloud,
    'Cloud & DevOps',
    'Hosting, deployment automation and maintenance.',
    'I plan for the changes a client will need after launch. That includes setting up repeatable releases, testing updates and keeping the product maintainable.',
  ],
  [
    MessagesSquare,
    'Client partnerships',
    'Discovery, project planning and ongoing support.',
    'I meet the people who will use the software, agree on what the first release needs to achieve and collect feedback as we build. I stay involved when priorities change.',
  ],
];

export default function Capabilities() {
  const [active, setActive] = useState(null);
  return (
    <section className="shell chapter capabilities" id="capabilities">
      <Reveal>
        <div className="eyebrow">01 / Capabilities</div>
        <h2 className="display">
          What I <em>do.</em>
        </h2>
      </Reveal>
      <div className="cap-grid">
        {capabilities.map(([Icon, title, summary, detail], i) => {
          const open = active === i;
          return (
            <Reveal key={title} className="cap-wrap" delay={0.045 * (i % 3)}>
              <article className="cap-card">
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={'detail-' + i}
                    onClick={() => setActive(open ? null : i)}
                  >
                    <Icon className="cap-icon" size={30} strokeWidth={1.5} />
                    <Plus size={20} />
                    <span>{title}</span>
                  </button>
                </h3>
                <p>{summary}</p>
                <div className="cap-detail" id={'detail-' + i} aria-hidden={!open}>
                  <div>
                    <p>{detail}</p>
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
