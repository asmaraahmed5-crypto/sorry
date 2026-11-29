import { motion } from 'framer-motion'

const WAX =
  'M50 4c9 0 13 6 21 8s17 5 19 14-1 14 2 23-1 16-7 21-8 15-17 19-14 0-22 3-15 0-21-5-17-8-18-18 1-13-1-22 3-15 8-21 8-15 17-18 11-4 19-4Z'
const CRACK = '54,0 45,22 57,38 43,55 56,72 47,100'
const HALVES = [
  { id: 'seal-left', clip: `0,0 ${CRACK} 0,100`, x: -22, rotate: -22 },
  { id: 'seal-right', clip: `100,0 ${CRACK} 100,100`, x: 22, rotate: 24 },
]

/** A wax seal in two halves, which part along a jagged crack. */
export default function Seal({ broken }: { broken: boolean }) {
  return (
    <svg viewBox="0 0 100 100" className="size-full overflow-visible" aria-hidden="true">
      <defs>
        <radialGradient id="wax" cx="38%" cy="32%" r="75%">
          <stop offset="0%" stopColor="#F0DCA6" />
          <stop offset="55%" stopColor="#C29A4E" />
          <stop offset="100%" stopColor="#8A6A2C" />
        </radialGradient>
        {HALVES.map((half) => (
          <clipPath key={half.id} id={half.id}>
            <polygon points={half.clip} />
          </clipPath>
        ))}
      </defs>
      {HALVES.map((half) => (
        <motion.g
          key={half.id}
          initial={false}
          animate={broken ? { x: [0, half.x * 0.15, half.x], y: [0, 0, 24], rotate: [0, 0, half.rotate], opacity: [1, 1, 0] } : { x: 0, y: 0, rotate: 0, opacity: 1 }}
          transition={{ duration: 1, times: [0, 0.35, 1] }}
        >
          <g clipPath={`url(#${half.id})`}>
            <path d={WAX} fill="url(#wax)" />
            <circle cx="50" cy="50" r="31" fill="none" stroke="#6E5320" strokeOpacity="0.6" strokeWidth="2" />
            <path d="M50 26c3 16 8 21 24 24-16 3-21 8-24 24-3-16-8-21-24-24 16-3 21-8 24-24Z" fill="none" stroke="#5E461A" strokeWidth="2.6" strokeLinejoin="round" />
          </g>
        </motion.g>
      ))}
      <motion.polyline points={CRACK} fill="none" stroke="#46330F" strokeWidth="1.6" initial={false} animate={broken ? { pathLength: 1, opacity: [0, 1, 0] } : { pathLength: 0, opacity: 0 }} transition={{ duration: 0.6 }} />
    </svg>
  )
}
