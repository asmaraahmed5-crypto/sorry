import { motion } from 'framer-motion'

/** The hidden surprise: an original little gift box whose lid lifts. */
const INK = '#0B1524'

export default function GiftBox({ open = false }: { open?: boolean }) {
  return (
    <svg viewBox="0 0 100 100" className="size-full overflow-visible" aria-hidden="true">
      <motion.circle cx="50" cy="44" r="30" fill="#F0DCA6" initial={false} animate={{ opacity: open ? 0.85 : 0, scale: open ? 1.5 : 0.4 }} transition={{ duration: 0.7 }} />
      <path d="M17 48h66v42a5 5 0 0 1-5 5H22a5 5 0 0 1-5-5Z" fill="#B8934A" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
      <path d="M44 48h12v47H44Z" fill="#7A2E3A" stroke={INK} strokeWidth="3" />
      <motion.g initial={false} animate={open ? { rotate: -24, y: -28, x: -12 } : { rotate: 0, y: 0, x: 0 }} transition={{ duration: 0.7, ease: [0.34, 1.4, 0.64, 1] }}>
        <path d="M11 34h78v17H11Z" fill="#D9B66A" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
        <path d="M43 34h14v17H43Z" fill="#7A2E3A" stroke={INK} strokeWidth="3" />
        <path d="M50 33C38 12 20 14 24 26c3 8 16 8 26 7ZM50 33c12-21 30-19 26-7-3 8-16 8-26 7Z" fill="#7A2E3A" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
      </motion.g>
    </svg>
  )
}
