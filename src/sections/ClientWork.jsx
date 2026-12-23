import { useState } from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { otherWork } from '../data/clients';
import Reveal from '../components/Reveal';

export default function ClientWork({ onOpenProject }) {
  const [expanded, setExpanded] = useState(null);
  return (
    <section className="studio" id="clients">
      <div className="shell chapter">
        <Reveal className="studio-intro">
          <div>
            <div className="eyebrow">03 / Founder &amp; Partner</div>
            <h2 className="display">
              Building a company <em>while building software.</em>
            </h2>
          </div>
          <div>
            <p className="copy">
              As a founder and partner at ZeroWait Solutions, I work on both sides of a project. I
              meet prospective clients, agree on priorities and scope, then take responsibility for
              design, engineering and delivery.
            </p>
            <p className="copy">
              A launch can be the start of a long relationship. At Anya Care, we’ve moved from
              building the product to supporting the team with monthly maintenance.
            </p>
            <a
              className="link-btn"
              href="https://zerowaitsolutions.com/"
              target="_blank"
              rel="noreferrer"
            >
              Visit ZeroWait Solutions <ArrowUpRight size={17} />
            </a>
          </div>
        </Reveal>
        <Reveal className="founder-strip">
          <article>
            <h3>Four client launches</h3>
            <p>Happy Hearts, Anya Care, Woodwill and f80 serve 100+ active users between them.</p>
          </article>
          <article>
            <h3>Four industries</h3>
            <p>My work spans healthcare, education, commerce and independent media.</p>
          </article>
          <article>
            <h3>Beyond delivery</h3>
            <p>
              I stay involved in testing, deployment and maintenance, and help clients decide which
              changes to make next.
            </p>
          </article>
        </Reveal>
        <h3 className="eyebrow" id="more-work">
          More client work &amp; products
        </h3>
        {otherWork.map((work, i) => {
          const open = expanded === i;
          return (
            <article className="index-row" key={work.name}>
              <h4>
                <button
                  aria-expanded={open}
                  aria-controls={'entry-' + i}
                  onClick={() => setExpanded(open ? null : i)}
                >
                  <b>{work.name}</b>
                  <span>{work.area}</span>
                  <small>{work.status}</small>
                  <Plus />
                </button>
              </h4>
              <div id={'entry-' + i}>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.34, ease: [0.2, 0.72, 0.25, 1] }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div className="entry">
                        <div>
                          <p className="copy">{work.copy}</p>
                          <p className="copy">{work.role}</p>
                          <ul className="tags">
                            {work.skills.map((skill) => (
                              <li key={skill}>{skill}</li>
                            ))}
                          </ul>
                          {work.url && (
                            <a
                              className="link-btn"
                              href={work.url}
                              target="_blank"
                              rel="noreferrer"
                            >
                              Visit website <ArrowUpRight size={17} />
                            </a>
                          )}
                          {work.slug && (
                            <button className="link-btn" onClick={() => onOpenProject(work.slug)}>
                              About the project <ArrowUpRight size={17} />
                            </button>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
