import { useEffect, useState, type ComponentType } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import ElegantButton from '../components/ElegantButton'
import Motes from '../components/Motes'
import Stars from '../components/Stars'
import { Maple } from '../components/art'
import { Ren } from '../components/art'
import { Mochi } from '../components/art'
import { Kuro } from '../components/art'
import { characters, finale, whatsappNumber, type CharacterName } from '../content'
import type { ChapterProps } from './types'

const chatLink = whatsappNumber ? `https://wa.me/${whatsappNumber}` : undefined

const CAST: Array<{ who: CharacterName; Art: ComponentType; place: string }> = [
  { who: 'maple', Art: Maple, place: 'w-[21%] z-10' },
  { who: 'ren', Art: Ren, place: 'w-[31%] -mx-[2%] mb-4' },
  { who: 'kuro', Art: Kuro, place: 'w-[31%] -mx-[2%] mb-4' },
  { who: 'mochi', Art: Mochi, place: 'w-[21%] z-10' },
]

/** The four of them on a moonlit hill. Tap any one; they share a speech bubble. */
function Gathering() {
  const [speaker, setSpeaker] = useState<{ who: CharacterName; at: number }>()

  useEffect(() => {
    if (!speaker) return
    const timer = setTimeout(() => setSpeaker(undefined), 4200)
    return () => clearTimeout(timer)
  }, [speaker])

  return (
    <div className="relative w-full max-w-lg">
      <div className="flex min-h-20 items-end justify-center pb-2" role="status">
        <AnimatePresence mode="wait">
          {speaker && (
            <motion.p key={speaker.who} className="on-light rounded-xl bg-ivory px-4 py-2 font-play text-sm leading-snug shadow-lg" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              {characters[speaker.who].tap}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
      <div className="absolute inset-x-[-6%] bottom-[-0.75rem] h-10 rounded-[50%] bg-[radial-gradient(closest-side,rgb(244_220_160/0.3),transparent)]" aria-hidden="true" />
      <div className="relative flex items-end justify-center">
        {CAST.map(({ who, Art, place }, i) => (
          <motion.button
            key={who}
            type="button"
            aria-label={`Say hello to ${characters[who].name}`}
            onClick={() => setSpeaker({ who, at: Date.now() })}
            className={`relative aspect-[200/220] cursor-pointer rounded-2xl drop-shadow-[0_0_14px_rgb(240_220_170/0.28)] focus-visible:outline-ivory ${place}`}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + i * 0.2, duration: 0.9 }}
            whileHover={{ y: -6 }}
            whileTap={{ y: -12 }}
          >
            <span className="breathe block size-full" style={{ animationDelay: `${-i * 0.9}s` }}>
              <Art />
            </span>
          </motion.button>
        ))}
      </div>
    </div>
  )
}

export default function Finale({ instant }: ChapterProps) {
  const [answered, setAnswered] = useState(false)
  const rise = (delay: number) => ({ initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, transition: { delay: instant ? delay / 5 : delay, duration: 1.4 } })

  return (
    <>
      <div className="pointer-events-none fixed inset-0" aria-hidden="true">
        <Stars count={60} color="#FBF1D8" />
        <Motes count={20} />
        <span className="shooting-star" />
        <span className="shooting-star" style={{ top: '34%', left: '55%', animationDelay: '9s' }} />
        <span className="anime-cloud" style={{ top: '22%', animationDelay: '-12s' }} />
        <span className="anime-cloud" style={{ top: '58%', animationDelay: '-55s', animationDuration: '90s' }} />
        {/* a soft crescent moon inside two faint halos */}
        <div className="absolute top-20 right-[7%] sm:top-24 sm:right-[11%]">
          <div className="warm-light absolute top-1/2 left-1/2 size-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(244_231_196/0.22),transparent)]" />
          <svg viewBox="0 0 100 100" className="relative size-16 sm:size-24">
            <path d="M62 6C34 12 18 34 22 58s28 40 54 34c-8 6-19 8-30 6C20 93 4 68 8 44S34 3 62 6Z" fill="#F6E9C6" />
            <circle cx="20" cy="52" r="4" fill="#E2CF9F" opacity="0.7" />
            <circle cx="30" cy="76" r="2.5" fill="#E2CF9F" opacity="0.7" />
          </svg>
        </div>
        {/* distant hills */}
        <svg viewBox="0 0 1440 260" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-44 w-full sm:h-60">
          <path d="M0 150C220 70 400 90 620 140S1060 190 1440 80v180H0Z" fill="#12283C" opacity="0.65" />
          <path d="M0 210C280 140 520 170 760 205s460 20 680-45v100H0Z" fill="#0A1522" opacity="0.8" />
        </svg>
      </div>

      <div className="relative flex w-full flex-col items-center">
        <Gathering />
        <motion.h2 {...rise(1.5)} className="mt-12 max-w-2xl text-[1.3rem] leading-snug font-medium sm:text-[1.75rem]">
          {finale.title}
        </motion.h2>
        <motion.p {...rise(3.2)} className="mt-4 max-w-md text-balance text-ivory/85">
          {finale.support}
        </motion.p>
        <motion.p {...rise(5)} className="mt-9 font-serif text-[2rem] font-light text-[#EBD29B] italic sm:text-5xl">
          {finale.continued}
        </motion.p>
        <motion.p {...rise(6.2)} className="mt-3 font-hand text-lg">
          {finale.ready}
        </motion.p>
        <motion.div {...rise(7)} className="mt-6">
          {/* A tap opens the WhatsApp chat. No message is written or sent for him. */}
          <ElegantButton tone="light" href={chatLink} onClick={() => setAnswered(true)}>{finale.button}</ElegantButton>
        </motion.div>
        <p className="mt-3 min-h-10 font-hand text-lg text-[#EBD29B]" role="status">
          {answered && (
            <motion.span className="inline-block" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2 }}>
              {finale.reply}
            </motion.span>
          )}
        </p>
      </div>
    </>
  )
}
