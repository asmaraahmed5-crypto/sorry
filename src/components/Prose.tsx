import { motion } from 'framer-motion'
import type { Paragraph } from '../content'

interface Props {
  paragraphs: Paragraph[]
  /** How many paragraphs are showing. */
  shown: number
  /** Shows all of it, for anyone who reads ahead. */
  onShowAll: () => void
  /** `story` is the sans-serif page text, with a larger serif opening line. */
  variant?: 'story' | 'letter'
  className?: string
}

export default function Prose({ paragraphs, shown, onShowAll, variant = 'story', className = '' }: Props) {
  const story = variant === 'story'
  return (
    <div className={`w-full text-left ${story ? 'mx-auto max-w-[33rem]' : ''}`}>
      <div onClick={onShowAll} className={`space-y-4 ${story ? 'text-[1.03rem] leading-[1.75]' : ''} ${className}`}>
        {paragraphs.map((paragraph, i) => (
          <motion.p
            key={i}
            className={story && i === 0 ? 'font-serif text-[1.1rem] leading-snug text-brown' : ''}
            initial={false}
            animate={{ opacity: i < shown ? 1 : 0, y: i < shown ? 0 : 8 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            {typeof paragraph === 'string'
              ? paragraph
              : paragraph.map((segment, j) =>
                  typeof segment === 'string' ? (
                    segment
                  ) : (
                    <span key={j} className="font-hand text-[1.02em] leading-snug text-brown">{segment.hand}</span>
                  ),
                )}
          </motion.p>
        ))}
      </div>
      <div className="flex h-11 justify-end">
        {shown < paragraphs.length && (
          <button type="button" onClick={onShowAll} className="min-h-11 cursor-pointer px-2 font-sans text-sm text-brown underline decoration-gold underline-offset-4">
            Show all
          </button>
        )}
      </div>
    </div>
  )
}
