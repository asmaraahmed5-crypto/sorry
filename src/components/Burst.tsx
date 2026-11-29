import { motion } from 'framer-motion'

const STAR = 'M10 0c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10C6 9 9 6 10 0Z'
const COLORS = ['#ECD59C', '#C9A45C', '#8FB8D8', '#F5EFE2']

/** A one-off anime "impact": speed strokes and sparkles that fly outwards. */
export default function Burst() {
  return (
    <span className="pointer-events-none absolute top-1/2 left-1/2 z-20 block motion-reduce:hidden" aria-hidden="true">
      {Array.from({ length: 12 }, (_, i) => (
        <span key={i} className="absolute block" style={{ rotate: `${i * 30}deg` }}>
          <motion.span className="absolute -ml-[2px] block h-6 w-1 rounded-full" style={{ background: COLORS[i % 4] }} initial={{ y: -30, scaleY: 0.3, opacity: 1 }} animate={{ y: -105, scaleY: [0.3, 1.2, 0], opacity: [1, 1, 0] }} transition={{ duration: 0.6, ease: 'easeOut' }} />
        </span>
      ))}
      {[[-70, -50], [66, -62], [78, 24], [-80, 30]].map(([x, y], i) => (
        <motion.svg key={i} className="absolute" width="22" height="22" viewBox="0 0 20 20" initial={{ x: 0, y: 0, scale: 0 }} animate={{ x, y, scale: [0, 1.2, 0], rotate: 90 }} transition={{ duration: 0.85, delay: 0.05 * i }}>
          <path d={STAR} fill={COLORS[i]} />
        </motion.svg>
      ))}
    </span>
  )
}
