import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { profile } from '../data/profile';
import Reveal from '../components/Reveal';

function Timeline() {
  const rail = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: rail, offset: ['start 78%', 'end 80%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 130, damping: 28 });
  return (
    <div
      className="timeline"
      id="timeline"
      ref={rail}
      role="region"
      aria-label="Experience and education"
    >
      <motion.div aria-hidden="true" className="trail" style={{ scaleY: reduce ? 1 : progress }} />
      {profile.experience.map((job) => (
        <Reveal key={job.role}>
          <article>
            <small className="eyebrow">{job.period}</small>
            <h3>{job.role}</h3>
            <p>{job.org}</p>
            <p className="copy">{job.summary}</p>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

export default function Background() {
  return (
    <section id="background" className="chapter shell bio-grid">
      <Reveal className="bio">
        <div className="eyebrow">06 / About me</div>
        <h2 className="display">
          Beyond the <em>code.</em>
        </h2>
        <p className="copy">
          I’m Hrishikesh, or Rishi for short. I studied computer science in Chennai, where I became
          interested in what happens when an AI model gets a prediction wrong. That question led me
          into satellite imagery research.
        </p>
        <p className="copy">
          These days I split my time between engineering and running ZeroWait in Bengaluru. The part
          I enjoy most is seeing an idea travel from a conversation with a client to something they
          use every day.
        </p>
        <p className="copy">
          I’m learning how to bring that same attention to people into applied AI. I want the
          software I build to make it clear when a result deserves a second look.
        </p>
        <a className="link-btn" href={profile.resumeUrl} target="_blank" rel="noreferrer">
          View FDE résumé <ArrowUpRight size={17} />
        </a>
      </Reveal>
      <Timeline />
    </section>
  );
}
