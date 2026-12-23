import { useMotionValue, useReducedMotion, useSpring, motion } from 'framer-motion';

const layers = Array.from({ length: 34 }, (_, i) => i);
const heart =
  'M0 138C-41 102 -166 34 -166 -57C-166 -146 -59 -179 0 -99C59 -179 166 -146 166 -57C166 34 41 102 0 138Z';

function Hearts() {
  return (
    <g transform="translate(320 218)">
      {layers.map((i) => (
        <path
          key={i}
          d={heart}
          transform={`rotate(${-16 + i * 0.85}) scale(${1.13 - i * 0.029})`}
          fill={`hsl(${246 + i * 1.12} 80% ${43 + i * 0.97}%)`}
          stroke="#f0eaff"
          strokeWidth="1.3"
        />
      ))}
      <path
        fill="#fff"
        d="M133 -165Q135 -117 181 -117Q135 -114 133 -67Q130 -114 84 -117Q130 -120 133 -165M-175 51Q-173 79 -148 79Q-173 81 -175 107Q-177 81 -201 79Q-177 77 -175 51"
      />
    </g>
  );
}

function Pulse() {
  return (
    <g fill="none" strokeWidth="2.6" strokeLinecap="round">
      {layers.map((i) => (
        <path
          key={i}
          stroke={`hsl(${184 + i * 1.55} 90% ${77 - i * 0.85}%)`}
          d={`M-40 ${135 + i * 5} C120 ${435 - i * 8} 147 ${-146 + i * 11} 266 ${198 + i * 4} S380 ${320 - i * 12} 440 ${192 - i * 3} S565 ${100 + i * 10} 690 ${249 - i * 4}`}
        />
      ))}
    </g>
  );
}

function Mountains() {
  return (
    <>
      <circle cx="415" cy="146" r="82" fill="#ffffff" />
      {layers.map((i) => (
        <path
          key={i}
          d={`M-35 ${150 + i * 7} Q68 ${220 + i * 3} 172 ${112 + i * 7} T381 ${186 + i * 6} T680 ${142 + i * 10} V480H-35Z`}
          fill={`hsl(${222 + i * 0.32} 65% ${50 - i * 1.04}%)`}
          stroke="#c9e4ff"
          strokeOpacity=".75"
        />
      ))}
    </>
  );
}

const art = {
  'happy-hearts': ['#dbd9ff', Hearts],
  medq: ['#111d47', Pulse],
  'georisk-ai': ['#b8d7ff', Mountains],
  juno: ['#192450', Pulse],
  'uncertainty-aware-segformer': ['#c4d5ff', Mountains],
};

export default function ProjectArt({ slug }) {
  const [color, Illustration] = art[slug];
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const dx = useSpring(x, { stiffness: 115, damping: 20 });
  const dy = useSpring(y, { stiffness: 115, damping: 20 });
  return (
    <svg
      aria-hidden="true"
      className="art"
      viewBox="0 0 640 420"
      style={{ backgroundColor: color }}
      onPointerMove={(e) => {
        if (reduced || e.pointerType !== 'mouse') return;
        const rect = e.currentTarget.getBoundingClientRect();
        x.set(((e.clientX - rect.left) / rect.width - 0.5) * 36);
        y.set(((e.clientY - rect.top) / rect.height - 0.5) * 28);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      <motion.g style={{ x: dx, y: dy }}>
        <Illustration />
      </motion.g>
    </svg>
  );
}
