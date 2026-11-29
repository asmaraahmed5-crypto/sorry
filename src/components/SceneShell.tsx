import { useEffect, useRef, type ReactNode } from 'react'
import { motion, useIsPresent } from 'framer-motion'

interface Props {
  children: ReactNode
  label: string
  /** Move focus here on arrival, so keyboard and screen-reader users follow along. */
  autoFocus?: boolean
}

/** The shared page transition and centred layout for every chapter. */
export default function SceneShell({ children, label, autoFocus = true }: Props) {
  const ref = useRef<HTMLElement>(null)
  const isPresent = useIsPresent()

  useEffect(() => {
    if (autoFocus) ref.current?.focus({ preventScroll: true })
  }, [autoFocus])

  return (
    <motion.section
      ref={ref}
      tabIndex={-1}
      aria-label={label}
      inert={!isPresent}
      className="flex flex-1 flex-col items-center justify-center px-5 py-6 text-center outline-none sm:px-8"
      initial={{ opacity: 0, x: 22 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -18, transition: { duration: 0.4, ease: 'easeIn' } }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.section>
  )
}
