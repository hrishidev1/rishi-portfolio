import { useEffect, useRef } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';

export default function Count({ value }) {
  const ref = useRef(null);
  const visible = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) {
      ref.current.textContent = value;
      return;
    }
    ref.current.textContent = 0;
    if (!visible) return;
    const animation = animate(0, value, {
      delay: 0.36,
      duration: 1.1,
      ease: [0.22, 0.65, 0.24, 1],
      onUpdate: (next) => {
        if (ref.current) ref.current.textContent = Math.round(next);
      },
    });
    return () => animation.stop();
  }, [value, visible, reduce]);
  return (
    <span className="count">
      <span className="visually-hidden">{value}</span>
      <span aria-hidden="true" className="count-space">
        {value}
      </span>
      <span aria-hidden="true" ref={ref}>
        {value}
      </span>
    </span>
  );
}
