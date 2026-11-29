import { useEffect, useState, type ReactNode } from 'react'
import { AnimatePresence, motion, useAnimationControls } from 'framer-motion'
import { characters, type CharacterName } from '../content'
import Burst from './Burst'

interface Props {
  who: CharacterName
  children: ReactNode
  /** What the character says before anyone taps them. */
  says?: string
  /** Tailwind width classes for the artwork. */
  size?: string
  /** Fixed-width bubble area, so the layout does not jump when words change. */
  className?: string
  /** A change here (from a story button) drops any tapped reply. */
  saysKey?: number
}

/** A tappable character with a speech bubble. */
export default function Buddy({ who, children, says, size = 'w-28 sm:w-36', className = '', saysKey }: Props) {
  const [taps, setTaps] = useState(0)
  const [replying, setReplying] = useState(false)
  const controls = useAnimationControls()
  const { name, tap } = characters[who]

  useEffect(() => {
    if (!taps) return
    setReplying(true)
    const timer = setTimeout(() => setReplying(false), 4200)
    return () => clearTimeout(timer)
  }, [taps])

  useEffect(() => setReplying(false), [saysKey, says])

  const words = replying ? tap : says

  return (
    <div className={`flex w-44 flex-col items-center sm:w-52 ${className}`}>
      <div className="flex min-h-24 w-full items-end justify-center pb-3" role="status">
        {!words && !taps && <span className="rounded-full border border-current/30 px-3 py-1 text-xs opacity-80" aria-hidden="true">Tap {name}</span>}
        <AnimatePresence mode="wait">
          {words && (
            <motion.p
              key={words}
              className="bubble font-play"
              initial={{ opacity: 0, y: 8, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.18 } }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            >
              {words}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
      <div className="relative flex w-full justify-center">
        {taps > 0 && <Burst key={taps} />}
      <motion.button
        type="button"
        aria-label={`Say hello to ${name}`}
        className={`relative aspect-[200/220] cursor-pointer rounded-3xl ${size}`}
        animate={controls}
        whileHover={{ scale: 1.04 }}
        onClick={() => {
          setTaps((n) => n + 1)
          void controls.start({ y: [0, 4, -26, 0, -7, 0], scaleX: [1, 1.14, 0.92, 1.08, 1, 1], scaleY: [1, 0.86, 1.1, 0.93, 1, 1], transition: { duration: 0.75 } })
        }}
      >
        <span className="breathe block size-full">{children}</span>
      </motion.button>
      </div>
    </div>
  )
}
