import { motion } from 'framer-motion'
import Buddy from '../components/Buddy'
import ChapterHeader from '../components/ChapterHeader'
import Motes from '../components/Motes'
import NextButton from '../components/NextButton'
import Prose from '../components/Prose'
import Spread from '../components/Spread'
import Stage from '../components/Stage'
import { Maple } from '../components/art'
import { apology } from '../content'
import { useSequence } from '../hooks/useSequence'
import type { ChapterProps } from './types'

export default function Apology({ onNext, instant }: ChapterProps) {
  const total = apology.paragraphs.length
  const { step, done, finish } = useSequence(total, 1500, instant, 1200)
  // The sheet opens out a third at a time, keeping ahead of the words.
  const folded = step < 2 ? 62 : step < 5 ? 30 : 0

  return (
    <Spread
      aside={
        <>
          <ChapterHeader eyebrow={apology.eyebrow} title={apology.title} numeral="IV" split />
          <Stage sky="blossom" className="!max-w-64 lg:!max-w-md lg:min-h-72">
            <Buddy who="maple" size="w-24 lg:w-40">
              <Maple />
            </Buddy>
          </Stage>
        </>
      }
    >
      <div className="relative w-full max-w-xl">
        <div className="warm-light pointer-events-none absolute -inset-6 rounded-full bg-[radial-gradient(closest-side,rgb(236_204_138/0.5),transparent)]" aria-hidden="true" />
        <Motes count={10} color="#D9BC84" />
        <motion.article
          className="paper relative origin-top rounded-sm px-6 pt-7 pb-1 sm:px-11"
          style={{ transformPerspective: 1400 }}
          initial={instant ? false : { rotateX: -35, opacity: 0, clipPath: 'inset(-10% -10% 62% -10%)' }}
          animate={{ rotateX: 0, opacity: 1, clipPath: `inset(-10% -10% ${folded ? folded : -10}% -10%)` }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <Prose variant="letter" paragraphs={apology.paragraphs} shown={step} onShowAll={finish} className="font-serif text-[0.95rem] leading-relaxed lg:!space-y-2.5 lg:text-[0.9rem] lg:leading-[1.5]" />
        </motion.article>
      </div>
      <NextButton ready={done} onClick={onNext} />
    </Spread>
  )
}
