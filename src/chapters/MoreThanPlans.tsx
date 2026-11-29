import { motion } from 'framer-motion'
import { Lightbulb, Palette, Rocket } from 'lucide-react'
import Buddy from '../components/Buddy'
import ChapterHeader from '../components/ChapterHeader'
import NextButton from '../components/NextButton'
import Prose from '../components/Prose'
import Spread from '../components/Spread'
import Stage from '../components/Stage'
import { Ren } from '../components/art'
import { plans } from '../content'
import { useSequence } from '../hooks/useSequence'
import type { ChapterProps } from './types'

const ICONS = [Lightbulb, Palette, Rocket]

/** Two parallel paths that merge, with shared ambitions marked along the way. */
function Timeline({ instant }: { instant: boolean }) {
  const t = (delay: number) => (instant ? 0 : delay)
  return (
    <div className="relative w-full max-w-sm px-1" role="group" aria-label="Two paths merging, through ideas, creativity and shared ambitions">
      <svg viewBox="0 0 400 70" className="w-full overflow-visible" aria-hidden="true">
        {[
          ['M4 14H150C200 14 205 35 250 35H372', '#D9B66A'],
          ['M4 56H150C200 56 205 35 250 35H372', '#7FB4DC'],
        ].map(([d, color], i) => (
          <motion.path key={d} d={d} fill="none" stroke={color} strokeWidth="3.6" strokeLinecap="round" initial={{ pathLength: instant ? 1 : 0 }} animate={{ pathLength: 1 }} transition={{ delay: t(0.4 + i * 0.25), duration: 2.4, ease: 'easeInOut' }} />
        ))}
        {/* the little burst of energy where the paths run together */}
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: t(2.6), duration: 0.8 }}>
          <circle className="warm-light" cx="376" cy="35" r="26" fill="url(#aura)" />
          <circle cx="376" cy="35" r="7" fill="#FFF3C9" stroke="#C7A76C" strokeWidth="1.5" />
          <path className="warm-light" d="M376 14l-4 11 7-1-4 10M394 28l-9 5 6 4-9 3M368 55l3-11-7 2 5-9" fill="none" stroke="#C7A76C" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" />
        </motion.g>
        <defs>
          <radialGradient id="aura">
            <stop offset="20%" stopColor="#F2D788" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#F2D788" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>
      <ul className="mt-3 grid grid-cols-3 gap-2">
        {plans.milestones.map((label, i) => {
          const Icon = ICONS[i]
          return (
            <motion.li key={label} className="flex flex-col items-center gap-2" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: t(1.1 + i * 0.6), duration: 0.8 }}>
              <span className="flex size-11 items-center justify-center rounded-full border border-gold/70 bg-black/25 text-gold">
                <Icon size={19} strokeWidth={1.4} aria-hidden="true" />
              </span>
              <span className="font-serif text-base italic">{label}</span>
            </motion.li>
          )
        })}
      </ul>
    </div>
  )
}

export default function MoreThanPlans({ onNext, instant }: ChapterProps) {
  const { step, done, finish } = useSequence(plans.paragraphs.length, 1500, instant)

  return (
    <Spread
      aside={
        <>
          <ChapterHeader eyebrow={plans.eyebrow} title={plans.title} numeral="II" split />
          <Stage sky="sky" className="lg:min-h-[22rem]">
            <Timeline instant={instant} />
            <Buddy who="ren" says={plans.ren} size="w-28 sm:w-32" className="mt-2 !w-60">
              <Ren />
            </Buddy>
          </Stage>
        </>
      }
    >
      <Prose paragraphs={plans.paragraphs} shown={step} onShowAll={finish} />
      <NextButton ready={done} onClick={onNext} />
    </Spread>
  )
}
