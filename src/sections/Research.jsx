import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '../data/projects';
import Reveal from '../components/Reveal';

const paper = projects.find((p) => p.slug === 'uncertainty-aware-segformer');

export default function Research({ onOpenProject }) {
  const figure = useRef(null);
  const visible = useInView(figure, { once: true });
  return (
    <section className="shell chapter" id="research">
      <Reveal className="study">
        <div>
          <div className="eyebrow">04 / Research · IEEE · August 2026</div>
          <h2 className="display">
            Where does AI <em>hesitate?</em>
          </h2>
          <p className="copy">
            In my first-author IEEE paper, I studied whether a model can classify land cover and
            flag uncertain regions in satellite imagery. The model reached{' '}
            <strong>65.81% mean intersection over union</strong> on DeepGlobe, a measure of overlap
            with labelled regions.
          </p>
          <p className="copy">
            The practical question is where a person should double-check the map. Our results showed
            that uncertainty can help locate errors, but a high baseline made it harder to tell
            clean images from corrupted ones.
          </p>
          <div className="actions">
            <a className="link-btn" href={paper.url} target="_blank" rel="noreferrer">
              Read on IEEE <ArrowUpRight size={16} />
            </a>
            <button className="link-btn" onClick={() => onOpenProject(paper.slug)}>
              Paper summary <ArrowUpRight size={16} />
            </button>
          </div>
        </div>
        <a href={paper.url} target="_blank" rel="noreferrer" className="paper">
          <div className="eyebrow">
            ICIET 2026 <ArrowUpRight />
          </div>
          <h3>
            Uncertainty-Aware SegFormer for Satellite Image Segmentation Using Evidential Deep
            Learning
          </h3>
          <div>
            Hrishikesh S Raj <span>et al. · First author</span>
          </div>
          <svg
            aria-hidden="true"
            viewBox="0 0 480 128"
            ref={figure}
            className={visible ? 'waves in-view' : 'waves'}
          >
            {Array.from({ length: 32 }, (_, i) => (
              <path
                key={i}
                d={`M-5 ${4 + i * 4} C130 ${216 - i * 2} 270 ${-122 + i * 7} 488 ${62 + i * 4}`}
                stroke="currentColor"
                fill="none"
              />
            ))}
          </svg>
        </a>
      </Reveal>
    </section>
  );
}
