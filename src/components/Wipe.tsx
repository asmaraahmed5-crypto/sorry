import { motion, useReducedMotion } from 'framer-motion'

const BANDS = ['#C9A45C', '#1F3A5C', '#0B1524']

/** The slanted colour sweep between chapters, like an anime scene cut. It plays once. */
export default function Wipe() {
  if (useReducedMotion()) return null
  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden="true">
      {BANDS.map((color, i) => (
        <motion.span
          key={color}
          className="absolute -inset-y-10 left-0 block w-[45vw]"
          style={{ background: color, skewX: -18 }}
          initial={{ x: '-90vw' }}
          animate={{ x: '175vw' }}
          transition={{ duration: 0.8, delay: i * 0.08, ease: [0.7, 0, 0.3, 1] }}
        />
      ))}
    </div>
  )
}
