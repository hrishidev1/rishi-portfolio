import { motion, useReducedMotion, useSpring } from 'framer-motion';

export default function MagneticLink({ children, ...props }) {
  const reduce = useReducedMotion();
  const x = useSpring(0, { stiffness: 240, damping: 22 });
  const y = useSpring(0, { stiffness: 240, damping: 22 });
  function reset() {
    x.set(0);
    y.set(0);
  }
  return (
    <motion.a
      {...props}
      style={{ x, y }}
      onPointerMove={(event) => {
        if (reduce || event.pointerType !== 'mouse') return;
        const rect = event.currentTarget.getBoundingClientRect();
        x.set((event.clientX - rect.left - rect.width / 2) * 0.065);
        y.set((event.clientY - rect.top - rect.height / 2) * 0.16);
      }}
      onPointerLeave={reset}
      onPointerCancel={reset}
      onClick={reset}
    >
      {children}
    </motion.a>
  );
}
