import { motion } from 'framer-motion'
import Buddy from '../components/Buddy'
import ChapterHeader from '../components/ChapterHeader'
import NextButton from '../components/NextButton'
import Prose from '../components/Prose'
import Spread from '../components/Spread'
import Stage from '../components/Stage'
import { Maple } from '../components/art'
import { start } from '../content'
import { useSequence } from '../hooks/useSequence'
import type { ChapterProps } from './types'

const hexagon = (x: number, y: number, r: number) =>
  Array.from({ length: 6 }, (_, i) => `${x + r * Math.cos((Math.PI / 3) * i)},${y + r * Math.sin((Math.PI / 3) * i)}`).join(' ')

/** A honeycomb starting point, and two paths that slowly find each other. */
function MeetingPaths({ instant }: { instant: boolean }) {
  const draw = (delay: number) => ({
    initial: { pathLength: instant ? 1 : 0 },
    animate: { pathLength: 1 },
    transition: { delay, duration: 2.6, ease: 'easeInOut' as const },
  })
  return (
    <svg viewBox="0 0 360 130" className="w-[88%] max-w-xs" role="img" aria-label="Two paths starting apart and gradually coming together">
      {[28, 102].map((y) => (
        <g key={y}>
          <polygon points={hexagon(32, y, 20)} fill="#C9A45C" stroke="#C7A76C" strokeWidth="1.5" />
          <polygon points={hexagon(32, y, 11)} fill="#12202F" />
          <circle cx="32" cy={y} r="3.5" fill="#ECD59C" />
        </g>
      ))}
      {[[11, 65], [62, 50], [62, 80]].map(([x, y]) => (
        <polygon key={`${x}-${y}`} points={hexagon(x, y, 9)} fill="none" stroke="#C7A76C" strokeOpacity="0.6" />
      ))}
      <motion.path d="M54 28C130 20 150 88 220 76S280 63 306 65" fill="none" stroke="#D9B66A" strokeWidth="3.6" strokeLinecap="round" {...draw(0.5)} />
      <motion.path d="M54 102C130 112 150 42 220 54S280 67 306 65" fill="none" stroke="#7FB4DC" strokeWidth="3.6" strokeLinecap="round" {...draw(0.9)} />
      <motion.g initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: instant ? 0 : 3.2, type: 'spring' }}>
        <path d="M326 44c3 13 8 18 21 21-13 3-18 8-21 21-3-13-8-18-21-21 13-3 18-8 21-21Z" fill="#C7A76C" />
      </motion.g>
      {[[132, 14], [188, 112], [268, 28], [284, 108]].map(([x, y]) => (
        <circle key={x} className="star" cx={x} cy={y} r="2.5" fill="#C7A76C" style={{ transformOrigin: `${x}px ${y}px`, animationDuration: `${3 + (x % 3)}s` }} />
      ))}
    </svg>
  )
}

export default function HowItStarted({ onNext, instant }: ChapterProps) {
  const { step, done, finish } = useSequence(start.paragraphs.length, 1500, instant)

  return (
    <Spread
      aside={
        <>
          <ChapterHeader eyebrow={start.eyebrow} title={start.title} numeral="I" split />
          <Stage sky="sunny" className="lg:min-h-[22rem]">
            <MeetingPaths instant={instant} />
            <Buddy who="maple" size="w-28 sm:w-32" className="self-end">
              <Maple />
            </Buddy>
          </Stage>
        </>
      }
    >
      <Prose paragraphs={start.paragraphs} shown={step} onShowAll={finish} />
      <NextButton ready={done} onClick={onNext} label={start.button} />
    </Spread>
  )
}
