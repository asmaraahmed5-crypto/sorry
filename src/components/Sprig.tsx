import { motion } from 'framer-motion'

const LINES = [
  'M10 190C40 150 60 110 70 62S96 18 122 8',
  'M42 146C18 142 8 124 10 108c20 2 33 16 32 38Z',
  'M57 113c22 2 38-10 44-27-21-4-39 7-44 27Z',
  'M68 72C48 66 40 50 43 34c18 4 28 18 25 38Z',
  'M82 42c18 6 35 0 45-14-18-9-36-4-45 14Z',
  'M24 172c20 6 38-1 48-16-19-9-39-3-48 16Z',
]

/** A fine botanical line drawing for the corners of the opening page. */
export default function Sprig({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 140 200" className={`pointer-events-none absolute ${className}`} aria-hidden="true">
      {LINES.map((d, i) => (
        <motion.path key={d} d={d} fill={i ? 'rgb(201 164 92 / 0.07)' : 'none'} stroke="#C9A45C" strokeWidth="1.1" strokeLinecap="round" initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 0.7 }} transition={{ delay: 0.3 + i * 0.25, duration: 1.6 }} />
      ))}
    </svg>
  )
}
