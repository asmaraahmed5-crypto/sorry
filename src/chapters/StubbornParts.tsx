import { useState } from 'react'
import { motion } from 'framer-motion'
import Buddy from '../components/Buddy'
import Burst from '../components/Burst'
import ChapterHeader from '../components/ChapterHeader'
import ElegantButton from '../components/ElegantButton'
import NextButton from '../components/NextButton'
import Prose from '../components/Prose'
import Spread from '../components/Spread'
import Stage from '../components/Stage'
import { Mochi } from '../components/art'
import { Kuro } from '../components/art'
import { stubborn } from '../content'
import { useSequence } from '../hooks/useSequence'
import type { ChapterProps } from './types'

export default function StubbornParts({ onNext, instant }: ChapterProps) {
  const { step, done, finish } = useSequence(stubborn.paragraphs.length, 1200, instant)
  const [agreed, setAgreed] = useState(0)

  return (
    <Spread
      aside={
        <>
          <ChapterHeader eyebrow={stubborn.eyebrow} title={stubborn.title} numeral="III" split />
          <Prose paragraphs={stubborn.paragraphs} shown={step} onShowAll={finish} />
        </>
      }
    >
      <Stage sky="sunset" className="lg:min-h-[24rem] !px-2">
        <div className="flex w-full items-end justify-center gap-2">
          {/* Kuro slides in with a little attitude. */}
          <div className="relative">
          {agreed > 0 && <Burst key={agreed} />}
          <motion.div initial={{ x: -60, opacity: 0, rotate: -8 }} animate={{ x: 0, opacity: 1, rotate: 0 }} transition={{ delay: instant ? 0 : 1.2, type: 'spring', stiffness: 130, damping: 13 }}>
            <Buddy who="kuro" says={agreed ? stubborn.agreed : stubborn.kuro} saysKey={agreed} size="w-32 sm:w-40" className="!w-44 sm:!w-48">
              <Kuro mood={agreed ? 'pleased' : 'grumpy'} />
            </Buddy>
          </motion.div>
          </div>
          <motion.div initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: instant ? 0 : 2.2, type: 'spring' }}>
            <Buddy who="mochi" says={stubborn.mochi} size="w-20 sm:w-28" className="!w-32 sm:!w-36">
              <Mochi />
            </Buddy>
          </motion.div>
        </div>
      </Stage>

      <div className="mt-6">
        <ElegantButton quiet onClick={() => setAgreed((n) => n + 1)}>{stubborn.agree}</ElegantButton>
      </div>
      <NextButton ready={done} onClick={onNext} />
    </Spread>
  )
}
