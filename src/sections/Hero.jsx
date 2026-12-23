import Count from '../components/Count';
import RoleCycle from '../components/RoleCycle';
import MagneticLink from '../components/MagneticLink';
import { ArrowDown, ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { profile } from '../data/profile';
import { useBangaloreTime } from '../hooks/useBangaloreTime';

const curves = Array.from({ length: 31 }, (_, i) => (
  <path
    key={i}
    d={`M${80 - i * 6} 695 C${210 + i * 2} ${535 - i * 4} ${500 - i * 9} ${590 - i * 11} ${536 - i * 8} ${342 - i * 4} S${831 - i * 8} ${278 - i * 14} 990 ${-25 - i * 6}`}
  />
));

function Portrait() {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const shiftX = useSpring(x, { damping: 26, stiffness: 110 });
  const shiftY = useSpring(y, { damping: 26, stiffness: 110 });
  return (
    <div
      className="portrait-stage"
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== 'mouse') return;
        const box = e.currentTarget.getBoundingClientRect();
        x.set(((e.clientX - box.left) / box.width - 0.5) * 32);
        y.set(((e.clientY - box.top) / box.height - 0.5) * 26);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      <motion.svg
        className="contours"
        style={{ x: shiftX, y: shiftY }}
        viewBox="0 0 940 660"
        fill="none"
        stroke="currentColor"
        strokeWidth=".85"
        aria-hidden="true"
      >
        {curves}
      </motion.svg>
      <div className="portrait">
        <div className="portrait-mask">
          <img
            src={profile.avatar}
            alt="Hrishikesh S Raj"
            width="366"
            height="366"
            fetchPriority="high"
          />
        </div>
        <svg className="spark" viewBox="0 0 80 80" aria-hidden="true">
          <path fill="currentColor" d="M40 0 Q42 38 80 40 Q42 42 40 80 Q38 42 0 40 Q38 38 40 0" />
        </svg>
        <a href="#systems" aria-label="Scroll to selected work" className="seal">
          <svg viewBox="0 0 110 110" aria-hidden="true">
            <defs>
              <path id="orbit" d="M55 55m-40 0a40 40 0 1 1 80 0a40 40 0 1 1 -80 0" />
            </defs>
            <text>
              <textPath href="#orbit" textLength="250">
                FULL-STACK ENGINEER ✦ FOUNDER ✦{' '}
              </textPath>
            </text>
          </svg>
          <ArrowDown size={38} strokeWidth={1.4} />
        </a>
      </div>
    </div>
  );
}

export default function Hero() {
  const time = useBangaloreTime();
  return (
    <section id="top" className="hero">
      <div className="shell hero-grid">
        <div className="intro">
          <div className="eyebrow location">
            <MapPin size={15} />{' '}
            <span>
              Bengaluru<span className="location-extra">, India &nbsp; {time} IST</span>
            </span>{' '}
            <i /> <RoleCycle />
          </div>
          <h1>
            Hrishikesh
            <br />
            <em>S Raj</em>
          </h1>
          <h2>
            Founder &amp; Partner at <a href="#clients">ZeroWait Solutions</a>
          </h2>
          <p>
            I’m a full-stack engineer in Bengaluru. I work with clients from the first conversation
            through design, development and launch. My research explores how AI interprets satellite
            imagery.
          </p>
          <div className="actions">
            <MagneticLink className="pill magnetic" href="#systems">
              Explore my work <ArrowDown size={17} />
            </MagneticLink>
            <MagneticLink className="reach magnetic" href="#contact">
              Get in touch <ArrowUpRight size={17} />
            </MagneticLink>
          </div>
        </div>
        <Portrait />
      </div>
      <div className="shell proof">
        <a href="#clients">
          <b>
            <Count value={4} />
          </b>
          <span>
            Client platforms
            <br />
            delivered
          </span>
        </a>
        <a href="#clients">
          <b>
            <Count value={100} />
            <span>+</span>
          </b>
          <span>
            Active users
            <br />
            across platforms
          </span>
        </a>
        <a href="#research">
          <b>IEEE</b>
          <span>
            First-author
            <br />
            publication
          </span>
        </a>
        <div className="socials">
          <a href={profile.links.github} aria-label="GitHub" target="_blank" rel="noreferrer">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M9 22v-3c-5 1.5-5-2.5-7-3m13 6v-3.6c0-1.1-.3-1.8-1-2.4 3.3-.4 6.6-1.5 6.6-7 0-1.5-.6-2.8-1.6-3.8.4-1.2.3-2.3-.1-3.4-1.7 0-3.4 1-4.3 1.6a12 12 0 0 0-5.2 0C8 2.5 6.6 1.8 5 1.8c-.4 1.2-.5 2.3-.1 3.4A5.4 5.4 0 0 0 3.4 9c0 5.5 3.3 6.6 6.6 7-.7.6-1 1.3-1 2.4V20" />
            </svg>
          </a>
          <a href={profile.links.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M3 9h4v12H3zm2-6a2.25 2.25 0 1 0 0 4.5A2.25 2.25 0 0 0 5 3zm5 6h3.8v1.7C15 8.6 17 8.5 18 8.7c3 .3 4 2.3 4 5.7V21h-4v-6.2c0-1.8-.5-2.8-1.9-2.8-1.6 0-2.1 1.2-2.1 2.9V21h-4z" />
            </svg>
          </a>
          <a href={'mailto:' + profile.email} aria-label="Email Hrishikesh">
            <Mail />
          </a>
        </div>
      </div>
    </section>
  );
}
