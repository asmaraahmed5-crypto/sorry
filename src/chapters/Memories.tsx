import { useState } from 'react'
import { motion } from 'framer-motion'
import { Flower2, Heart, Lightbulb, MessagesSquare, Sparkle, Waypoints } from 'lucide-react'
import ChapterHeader from '../components/ChapterHeader'
import NextButton from '../components/NextButton'
import { memories } from '../content'
import type { ChapterProps } from './types'

const ICONS = [Sparkle, MessagesSquare, Lightbulb, Flower2, Heart, Waypoints]
// each card has its own deep tone
const COLORS = [
  'from-[#4A3A1D] to-[#241C0F]',
  'from-[#14436A] to-[#0B2038]',
  'from-[#5A2C1E] to-[#2A150F]',
  'from-[#14513F] to-[#0A271F]',
  'from-[#552238] to-[#27101B]',
  'from-[#2F3568] to-[#171A37]',
]
const NUMERALS = ['i', 'ii', 'iii', 'iv', 'v', 'vi']
const FACE = 'relative col-start-1 row-start-1 flex flex-col items-center justify-center rounded-2xl border px-3 py-6 before:pointer-events-none before:absolute before:inset-[6px] before:rounded-[0.7rem] before:border before:border-gold/30 [backface-visibility:hidden] [-webkit-backface-visibility:hidden]'

export default function Memories({ onNext }: ChapterProps) {
  const [turned, setTurned] = useState<boolean[]>(() => memories.cards.map(() => false))

  return (
    <>
      <ChapterHeader eyebrow={memories.eyebrow} title={memories.title} numeral="V" />
      <p className="mt-3 font-serif text-sm text-brown italic">{memories.hint}</p>
      <p className="mt-1 text-sm text-brown tabular-nums" role="status">{turned.filter(Boolean).length} of {memories.cards.length} turned</p>

      <ul className="mt-4 grid w-full max-w-4xl grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5">
        {memories.cards.map((card, i) => {
          const Icon = ICONS[i]
          const flipped = turned[i]
          return (
            <motion.li key={card.title} className="flex transition-[translate] duration-200 [perspective:1000px] hover:-translate-y-1.5" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.12, duration: 0.7 }}>
              <button
                type="button"
                aria-pressed={flipped}
                onClick={() => setTurned((all) => all.map((value, j) => (j === i ? !value : value)))}
                className={`grid min-h-56 w-full lg:min-h-48 cursor-pointer rounded-2xl transition-transform duration-700 [transform-style:preserve-3d] motion-reduce:duration-0 ${flipped ? '[transform:rotateY(180deg)]' : ''}`}
              >
                <span className={`${FACE} border-gold/45 bg-gradient-to-b ${COLORS[i]} shadow-[0_18px_34px_-20px_rgb(81_68_63/0.6)]`} aria-hidden={flipped}>
                  <span className="absolute top-3 left-4 font-serif text-sm text-brown italic" aria-hidden="true">{NUMERALS[i]}</span>
                  <span className="flex size-12 items-center justify-center rounded-full border border-gold/60 bg-black/20 text-gold">
                    <Icon size={22} strokeWidth={1.4} aria-hidden="true" />
                  </span>
                  <span className="mt-3 font-serif text-base leading-tight">{card.title}</span>
                  <span className="mt-2 text-[0.85rem] leading-snug text-ivory/85">{card.front}</span>
                </span>
                <span className={`${FACE} border-gold bg-gradient-to-br ${COLORS[i]} [transform:rotateY(180deg)]`} aria-hidden={!flipped}>
                  <span className="font-hand text-[0.95rem] leading-snug text-ivory">{card.back}</span>
                </span>
              </button>
            </motion.li>
          )
        })}
      </ul>

      <NextButton ready onClick={onNext} />
    </>
  )
}
