import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Zap } from 'lucide-react'
import Buddy from '../components/Buddy'
import ChapterHeader from '../components/ChapterHeader'
import ElegantButton from '../components/ElegantButton'
import Motes from '../components/Motes'
import NextButton from '../components/NextButton'
import { Ren } from '../components/art'
import { Kuro } from '../components/art'
import { powerUp } from '../content'
import type { ChapterProps } from './types'

const BOLTS = [
  'M60 60 44 44 50 42 28 18',
  'M60 60 82 50 78 45 108 32',
  'M60 60 52 82 59 81 44 112',
  'M60 60 78 74 72 77 98 100',
  'M60 60 34 66 38 71 8 76',
]

type Phase = 'idle' | 'charging' | 'first' | 'second'

function EnergySphere({ phase }: { phase: Phase }) {
  const powered = phase !== 'idle'
  return (
    // Placed at Ren's cupped hands.
    <span className="pointer-events-none absolute top-[68%] left-[17%] block" aria-hidden="true">
      {powered &&
        [150, 200].map((size, i) => (
          <motion.span key={size} className="absolute block rounded-full border border-dashed border-[#7FD4FF]" style={{ width: size, height: size, left: -size / 2, top: -size / 2 }} initial={{ opacity: 0, scale: 0.4, rotate: 0 }} animate={{ opacity: 0.35 - i * 0.12, scale: 1, rotate: i ? -360 : 360 }} transition={{ opacity: { duration: 1.6 }, scale: { duration: 2.2 }, rotate: { duration: 22 + i * 10, repeat: Infinity, ease: 'linear' } }} />
        ))}
      <motion.span
        className="absolute -top-16 -left-16 block size-32"
        initial={false}
        animate={{ scale: phase === 'idle' ? 0.38 : phase === 'charging' ? 1.35 : 1.2 }}
        transition={{ duration: phase === 'charging' ? 2.4 : 1, ease: 'easeInOut' }}
      >
        <svg viewBox="0 0 120 120" className="size-full overflow-visible">
          <defs>
            <radialGradient id="orb">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="22%" stopColor="#CFF4FF" />
              <stop offset="48%" stopColor="#38B6FF" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#2F5DD8" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle className="warm-light" cx="60" cy="60" r="56" fill="url(#orb)" />
          <circle cx="60" cy="60" r="17" fill="#F2FCFF" />
          {/* slow, soft lightning: no hard flashing */}
          {powered &&
            BOLTS.map((d, i) => (
              <motion.path key={d} d={d} fill="none" stroke="#E3F8FF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: [0, 1, 1], opacity: [0, 0.9, 0] }} transition={{ duration: 1.1, delay: i * 0.28, repeat: Infinity, repeatDelay: 0.6 }} />
            ))}
        </svg>
      </motion.span>
    </span>
  )
}

export default function PowerUp({ onNext, instant }: ChapterProps) {
  const [phase, setPhase] = useState<Phase>(instant ? 'second' : 'idle')

  useEffect(() => {
    if (phase === 'idle' || phase === 'second') return
    const timer = setTimeout(() => setPhase(phase === 'charging' ? 'first' : 'second'), phase === 'charging' ? 2600 : 3000)
    return () => clearTimeout(timer)
  }, [phase])

  const powered = phase !== 'idle'

  return (
    <>
      <motion.div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_50%_48%,rgb(56_150_255/0.45),transparent_62%)]" initial={false} animate={{ opacity: powered ? 1 : 0.15 }} transition={{ duration: 2.4 }} aria-hidden="true" />
      {powered && <div className="speed-lines" aria-hidden="true" />}
      <ChapterHeader eyebrow={powerUp.eyebrow} title={powerUp.title} numeral="VI" />

      <motion.div className="relative mt-10 flex w-full max-w-xl items-end justify-between" animate={phase === 'charging' ? { x: [0, -2, 2, -3, 3, -2, 2, 0] } : { x: 0 }} transition={{ duration: 0.7, delay: 1.4, repeat: phase === 'charging' ? 1 : 0 }}>
        {powered && <Motes count={28} color="#9BE0FF" />}
        <Buddy who="ren" size="w-32 sm:w-44" className="!w-1/2">
          <span className="relative isolate block size-full">
            {powered && (
              <motion.span className="pointer-events-none absolute -inset-x-[24%] -top-[30%] bottom-0 -z-10 block origin-bottom" initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.6, ease: 'easeOut' }} aria-hidden="true">
                <span className="aura aura-outer" />
                <span className="aura aura-inner" />
              </motion.span>
            )}
            <Ren charging />
            <EnergySphere phase={phase} />
          </span>
        </Buddy>
        <Buddy who="kuro" size="w-24 sm:w-32" className="!w-2/5">
          <Kuro mood={phase === 'second' ? 'pleased' : 'sideeye'} />
        </Buddy>
      </motion.div>

      {/* the ground they stand on, and the charge building up */}
      <div className="h-px w-full max-w-xl bg-gradient-to-r from-transparent via-[#E4CB92]/70 to-transparent" aria-hidden="true" />
      <div className="mt-4 h-1.5 w-56 overflow-hidden rounded-full bg-white/15" aria-hidden="true">
        <motion.div className="size-full origin-left rounded-full bg-gradient-to-r from-[#4E92C4] to-[#ECD59C]" initial={false} animate={{ scaleX: powered ? 1 : 0.08 }} transition={{ duration: phase === 'charging' ? 2.5 : 0.6, ease: 'easeInOut' }} />
      </div>

      <div className="mt-5 flex min-h-36 max-w-lg flex-col items-center justify-start gap-3" role="status">
        {(phase === 'first' || phase === 'second') && (
          <motion.p className="font-play text-base text-[#FFE66D] [text-shadow:0_2px_0_#34302E] sm:text-lg" initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: 'spring' }}>
            {powerUp.first}
          </motion.p>
        )}
        {phase === 'second' && (
          <motion.p className="font-serif text-lg leading-snug italic sm:text-xl" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2 }}>
            {powerUp.second}
          </motion.p>
        )}
        {(phase === 'idle' || phase === 'charging') && (
          <ElegantButton tone="light" disabled={powered} onClick={() => setPhase('charging')}>
            <Zap size={18} strokeWidth={1.4} aria-hidden="true" />
            {powered ? powerUp.charging : powerUp.button}
          </ElegantButton>
        )}
      </div>

      <NextButton ready={phase === 'second'} onClick={onNext} tone="light" />
    </>
  )
}
