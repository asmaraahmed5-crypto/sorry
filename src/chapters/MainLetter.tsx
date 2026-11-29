import { motion } from 'framer-motion'
import ChapterHeader from '../components/ChapterHeader'
import NextButton from '../components/NextButton'
import Prose from '../components/Prose'
import Seal from '../components/Seal'
import { mainLetter } from '../content'
import { useSequence } from '../hooks/useSequence'
import type { ChapterProps } from './types'

/** The heart of the story. Deliberately quiet: no characters, just the letter. */
export default function MainLetter({ onNext, instant }: ChapterProps) {
  const { step, done, finish } = useSequence(mainLetter.paragraphs.length, 1900, instant, 1400)

  return (
    <>
      <ChapterHeader eyebrow={mainLetter.eyebrow} title={mainLetter.title} />
      <div className="relative mt-8 w-full max-w-2xl">
        {/* two loose sheets beneath the letter */}
        <div className="absolute inset-0 -rotate-[1.6deg] rounded-sm bg-cream shadow-md" aria-hidden="true" />
        <div className="absolute inset-0 rotate-[1.1deg] rounded-sm bg-[#F6F0E6] shadow-md" aria-hidden="true" />
        <motion.article
          className="paper relative origin-top rounded-sm p-3"
          style={{ transformPerspective: 1600 }}
          initial={instant ? false : { rotateX: -30, opacity: 0 }}
          animate={{ rotateX: 0, opacity: 1 }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* a strip of paper tape holding it in place */}
          <span className="absolute -top-3 left-1/2 h-7 w-28 -translate-x-1/2 -rotate-2 bg-[#E3D3B4]/85 shadow-sm" aria-hidden="true" />
          <div className="border border-gold/60 px-5 pt-10 pb-2 outline outline-1 outline-offset-4 outline-gold/25 sm:px-14 sm:pt-12">
            <Prose variant="letter" paragraphs={mainLetter.paragraphs} shown={step} onShowAll={finish} className="font-serif text-[0.95rem] leading-[1.55] text-[#2a2f3a] sm:text-[1rem]" />
          </div>
          <motion.span className="mx-auto mt-3 block size-14 drop-shadow-md" initial={false} animate={{ opacity: done ? 1 : 0, scale: done ? 1 : 1.5 }} transition={{ type: 'spring', stiffness: 170, damping: 15 }} aria-hidden="true">
            <Seal broken={false} />
          </motion.span>
        </motion.article>
      </div>
      <NextButton ready={done} onClick={onNext} />
    </>
  )
}
