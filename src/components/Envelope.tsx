import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Seal from './Seal'
import Sparkles from './Sparkles'

const EASE = [0.65, 0, 0.35, 1] as const

/**
 * A layered envelope (back, letter, front pocket, flap, seal).
 * While `open` is true: the seal breaks, the flap swings up, the letter rises.
 */
export default function Envelope({ open, onOpen }: { open: boolean; onOpen: () => void }) {
  // Once the flap is past upright it has to sit behind the letter.
  const [flapBehind, setFlapBehind] = useState(false)

  useEffect(() => {
    if (!open) return
    const timer = setTimeout(() => setFlapBehind(true), 1150)
    return () => clearTimeout(timer)
  }, [open])

  return (
    <div className="relative isolate aspect-[3/2] w-[min(76vw,22rem,46svh)]">
      <div className="absolute inset-0 rounded-md bg-[#0B1626] shadow-[0_30px_50px_-28px_rgb(81_68_63/0.55)]" />

      {/* the folded letter */}
      <motion.div
        aria-hidden="true"
        className="paper absolute inset-x-[6%] top-[7%] z-10 h-[86%] rounded-sm px-[8%] pt-[7%] text-left"
        initial={false}
        animate={open ? { y: '-58%' } : { y: 0 }}
        transition={{ delay: 1.65, duration: 1.4, ease: EASE }}
      >
        <p className="font-hand text-base text-brown">Hey, you.</p>
        {[92, 84, 88, 60].map((width) => (
          <span key={width} className="mt-3 block h-px bg-brown/20" style={{ width: `${width}%` }} />
        ))}
      </motion.div>

      {/* front pocket */}
      <svg viewBox="0 0 300 200" preserveAspectRatio="none" className="absolute inset-0 z-20 size-full rounded-md" aria-hidden="true">
        <path d="M0 0 150 112 0 200Z" fill="#1F3A5C" />
        <path d="M300 0 150 112 300 200Z" fill="#1C3452" />
        <path d="M0 200 136 98Q150 89 164 98L300 200Z" fill="#264468" />
        <path d="M0 200 136 98Q150 89 164 98L300 200" fill="none" stroke="#C9A45C" strokeOpacity="0.75" vectorEffect="non-scaling-stroke" />
      </svg>

      {/* flap */}
      <motion.div
        className={`absolute inset-x-0 top-0 h-[64%] origin-top ${flapBehind ? 'z-[5]' : 'z-30'}`}
        style={{ transformPerspective: 1100 }}
        initial={false}
        animate={{ rotateX: open ? 180 : 0 }}
        transition={{ delay: 0.75, duration: 0.95, ease: EASE }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 300 128" preserveAspectRatio="none" className="size-full overflow-visible drop-shadow-[0_3px_3px_rgb(81_68_63/0.14)]">
          <path d="M2 0H298L164 119Q150 131 136 119Z" fill={flapBehind ? '#16293F' : '#2B4A70'} />
          <path d="M2 0 136 119Q150 131 164 119L298 0" fill="none" stroke="#C9A45C" strokeOpacity="0.85" vectorEffect="non-scaling-stroke" />
        </svg>
      </motion.div>

      {/* wax seal, resting on the tip of the flap */}
      <button
        type="button"
        onClick={onOpen}
        disabled={open}
        aria-label="Break the wax seal"
        className="absolute top-[62%] left-1/2 z-40 aspect-square w-[24%] min-w-14 -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full drop-shadow-[0_3px_4px_rgb(81_68_63/0.35)] transition-transform hover:scale-105 disabled:pointer-events-none"
      >
        <Seal broken={open} />
      </button>

      {open && <Sparkles />}
    </div>
  )
}
