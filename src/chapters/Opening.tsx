import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { MailOpen } from 'lucide-react'
import ElegantButton from '../components/ElegantButton'
import Envelope from '../components/Envelope'
import Sprig from '../components/Sprig'
import { Mochi } from '../components/art'
import { characters, opening } from '../content'

interface Props {
  onOpening: () => void
  onOpened: () => void
}

export default function Opening({ onOpening, onOpened }: Props) {
  const [open, setOpen] = useState(false)
  const [tapped, setTapped] = useState(0)
  const reduceMotion = useReducedMotion()
  const next = useRef(onOpened)
  next.current = onOpened

  // Give the seal, flap and letter time to finish before turning the page.
  useEffect(() => {
    if (!open) return
    const timer = setTimeout(() => next.current(), reduceMotion ? 700 : 3700)
    return () => clearTimeout(timer)
  }, [open, reduceMotion])

  useEffect(() => {
    if (!tapped) return
    const timer = setTimeout(() => setTapped(0), 4200)
    return () => clearTimeout(timer)
  }, [tapped])

  function start() {
    if (open) return
    setOpen(true)
    onOpening()
  }

  const fadeWhenOpen = { animate: { opacity: open ? 0 : 1 }, transition: { duration: 0.7 } }

  return (
    <>
      <motion.div {...fadeWhenOpen} className="pointer-events-none fixed inset-0 hidden md:block" aria-hidden="true">
        <Sprig className="bottom-0 left-4 h-72 lg:left-14 lg:h-96" />
        <Sprig className="top-0 right-4 h-72 rotate-180 lg:right-14 lg:h-96" />
      </motion.div>
      <motion.div {...fadeWhenOpen} className="max-w-3xl">
        <p className="font-hand text-lg text-brown">{opening.eyebrow}</p>
        <h1 className="mt-2 text-[1.5rem] leading-[1.25] font-semibold tracking-tight sm:text-[2rem] lg:text-[2.5rem]">{opening.title}</h1>
        <p className="mt-3 font-serif text-base text-brown italic">{opening.subtitle}</p>
      </motion.div>

      <motion.div className="relative mt-12 sm:mt-14" initial={false} animate={{ y: open ? 46 : 0 }} transition={{ delay: 1.5, duration: 1.5, ease: 'easeInOut' }}>
        <Envelope open={open} onOpen={start} />

        {/* Mochi sits at the envelope's side: below its corner on phones, beside it on wider screens. */}
        <motion.div {...fadeWhenOpen} inert={open} className="relative z-40 -mt-3 flex items-end justify-end gap-2 sm:absolute sm:bottom-[-1.5rem] sm:left-full sm:mt-0 sm:ml-1 sm:flex-col sm:items-center">
          <p className="bubble bubble-side mb-3 max-w-48 font-play sm:mb-3 sm:w-44" role="status">
            {tapped ? characters.mochi.tap : opening.mochi}
          </p>
          <button type="button" onClick={() => setTapped((n) => n + 1)} aria-label="Say hello to Mochi" className="aspect-[200/210] w-24 shrink-0 cursor-pointer rounded-3xl transition-transform hover:scale-105 active:-translate-y-2 sm:w-28">
            <span className="breathe block size-full">
              <Mochi />
            </span>
          </button>
        </motion.div>
      </motion.div>

      <motion.div {...fadeWhenOpen} className="mt-7 sm:mt-12">
        <ElegantButton disabled={open} onClick={start}>
          <MailOpen size={18} strokeWidth={1.4} aria-hidden="true" />
          {opening.button}
        </ElegantButton>
      </motion.div>
    </>
  )
}
