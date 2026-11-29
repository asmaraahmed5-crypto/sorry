import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { surprise } from '../content'
import Buddy from './Buddy'
import ElegantButton from './ElegantButton'
import Motes from './Motes'
import { Mochi } from './art'
import GiftBox from './art/GiftBox'

/** The hidden surprise: a small gift tucked into the corner of the page. */
export default function GiftSurprise() {
  const [active, setActive] = useState(false)

  return (
    <>
      <button
        type="button"
        onClick={() => setActive(true)}
        aria-label={surprise.trigger}
        className="group absolute right-1 bottom-[max(0.5rem,env(safe-area-inset-bottom))] flex size-11 cursor-pointer items-center justify-center rounded-full opacity-70 transition-opacity hover:opacity-100 sm:right-5"
      >
        <span className="wobble block size-6 transition-transform group-hover:scale-125">
          <GiftBox />
        </span>
      </button>
      {active && <SurpriseDialog onClose={() => setActive(false)} />}
    </>
  )
}

function SurpriseDialog({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    // A native modal dialog traps focus and closes on Escape for us.
    if (!ref.current?.open) ref.current?.showModal()
    const timer = setTimeout(() => setOpen(true), 900)
    return () => clearTimeout(timer)
  }, [])

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      aria-label="A little surprise"
      className="m-auto max-h-[94svh] w-[min(92vw,26rem)] overflow-x-hidden rounded-3xl on-light bg-ivory p-0 shadow-2xl"
    >
      <div className="relative flex flex-col items-center px-6 pt-4 pb-7 text-center">
        <Motes count={14} color="#C7A76C" />
        <div className="relative h-72 w-full">
          <motion.div
            className="absolute top-0 left-1/2 -ml-[5.5rem] w-44"
            initial={{ opacity: 0, y: 90, scale: 0.2 }}
            animate={open ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 90, scale: 0.2 }}
            transition={{ type: 'spring', stiffness: 150, damping: 15, delay: 0.25 }}
            inert={!open}
          >
            <Buddy who="mochi" size="w-28" className="!w-44">
              <Mochi />
            </Buddy>
          </motion.div>
          <motion.div
            className="pointer-events-none absolute bottom-0 left-1/2 -ml-10 size-20"
            animate={open ? { rotate: 0, y: 6 } : { rotate: [0, -18, 16, -10, 0] }}
            transition={{ duration: 0.8 }}
          >
            <GiftBox open={open} />
          </motion.div>
        </div>
        <motion.div className="mt-5 space-y-3 font-hand text-[1.05rem] leading-snug text-brown" initial={{ opacity: 0 }} animate={{ opacity: open ? 1 : 0 }} transition={{ delay: 0.9, duration: 1 }}>
          {surprise.lines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </motion.div>
        <div className="mt-6">
          <ElegantButton onClick={() => ref.current?.close()}>{surprise.button}</ElegantButton>
        </div>
      </div>
    </dialog>
  )
}
