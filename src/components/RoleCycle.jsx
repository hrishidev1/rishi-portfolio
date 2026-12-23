import { useEffect, useState, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion, useInView } from 'framer-motion';
import { Pause, Play } from 'lucide-react';

const roles = ['Full-stack engineer', 'Founder', 'Product designer', 'AI researcher'];

export default function RoleCycle() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const root = useRef(null);
  const visible = useInView(root);
  useEffect(() => {
    if (paused || reduce || !visible) return;
    const timer = setInterval(() => setIndex((current) => (current + 1) % roles.length), 3600);
    return () => clearInterval(timer);
  }, [paused, reduce, visible]);
  return (
    <span ref={root} className="role-cycle">
      <span className="visually-hidden">{roles.join(', ')}</span>
      <span aria-hidden="true" className="role-words">
        <AnimatePresence initial={false}>
          <motion.span
            key={index}
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '-100%', opacity: 0 }}
            transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
          >
            {roles[index]}
          </motion.span>
        </AnimatePresence>
      </span>
      {!reduce && (
        <button
          type="button"
          aria-label={paused ? 'Play role animation' : 'Pause role animation'}
          onClick={() => setPaused((value) => !value)}
        >
          {paused ? <Play size={12} /> : <Pause size={12} />}
        </button>
      )}
    </span>
  );
}
