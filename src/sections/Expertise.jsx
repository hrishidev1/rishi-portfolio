import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import Reveal from '../components/Reveal';
import { skillGroups } from '../data/skills';

export default function Expertise() {
  const [active, setActive] = useState(0);
  const selected = skillGroups[active];
  const reduce = useReducedMotion();

  return (
    <section className="shell chapter expertise" id="expertise">
      <Reveal>
        <div className="eyebrow">05 / Expertise</div>
        <h2 className="display">
          My <em>toolkit.</em>
        </h2>
        <div className="skill-explorer">
          <div className="skill-options" role="group" aria-label="Technology categories">
            {skillGroups.map(({ label, icon: Icon }, index) => (
              <button
                key={label}
                aria-pressed={index === active}
                aria-controls="skill-panel"
                onClick={() => setActive(index)}
              >
                <Icon size={20} strokeWidth={1.65} />
                {label}
              </button>
            ))}
          </div>
          <div id="skill-panel" aria-live="polite" aria-atomic="true">
            <motion.div
              key={selected.label}
              initial={reduce ? false : { opacity: 0, y: 9 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.34, ease: [0.22, 0.8, 0.25, 1] }}
            >
              <h3>{selected.label}</h3>
              <p className="copy">{selected.text}</p>
              <ul className="tags">
                {selected.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
