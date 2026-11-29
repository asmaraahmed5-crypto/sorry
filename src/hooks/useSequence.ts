import { useCallback, useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

/**
 * Counts from 0 to `total`, one step at a time, for gentle one-by-one reveals.
 * With `instant` (a page already read), everything is shown straight away.
 */
export function useSequence(total: number, interval: number, instant = false, firstDelay = 700) {
  const reduceMotion = useReducedMotion()
  const [step, setStep] = useState(instant || reduceMotion ? total : 0)

  useEffect(() => {
    if (step >= total) return
    const timer = setTimeout(() => setStep((s) => s + 1), step === 0 ? firstDelay : interval)
    return () => clearTimeout(timer)
  }, [step, total, interval, firstDelay])

  const finish = useCallback(() => setStep(total), [total])

  return { step, done: step >= total, finish }
}
