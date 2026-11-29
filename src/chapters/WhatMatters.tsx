import { motion } from 'framer-motion'
import { Ear, MessageCircle, Scale } from 'lucide-react'
import Buddy from '../components/Buddy'
import ChapterHeader from '../components/ChapterHeader'
import NextButton from '../components/NextButton'
import Prose from '../components/Prose'
import Spread from '../components/Spread'
import Stage from '../components/Stage'
import { Mochi } from '../components/art'
import { matters } from '../content'
import { useSequence } from '../hooks/useSequence'
import type { ChapterProps } from './types'

const ICONS = [Ear, MessageCircle, Scale]

export default function WhatMatters({ onNext, instant }: ChapterProps) {
  const count = matters.paragraphs.length
  // the paragraphs, then the three statements, then the closing line
  const { step, done, finish } = useSequence(count + matters.statements.length + 1, 1100, instant)
  const show = (visible: boolean) => ({ initial: false as const, animate: { opacity: visible ? 1 : 0, y: visible ? 0 : 12 }, transition: { duration: 0.8 } })

  return (
    <Spread
      aside={
        <>
          <ChapterHeader eyebrow={matters.eyebrow} title={matters.title} numeral="VII" split />
          <Stage sky="meadow" className="!max-w-72 lg:!max-w-md lg:min-h-80">
            <Buddy who="mochi" size="w-32 lg:w-44" className="!w-64">
              <span className="relative block size-full">
                <Mochi />
                {/* the tiny sign, held in both paws */}
                <span className="absolute inset-x-[2%] top-[70%] block rotate-[-3deg] rounded-md on-light border border-gold bg-[#F7F2E7] px-1 py-1.5 text-center font-play text-xs leading-tight shadow-md lg:text-sm">
                  <span className="absolute -top-2 left-3 block size-3.5 rounded-full border border-gold bg-white" />
                  <span className="absolute -top-2 right-3 block size-3.5 rounded-full border border-gold bg-white" />
                  {matters.sign}
                </span>
              </span>
            </Buddy>
          </Stage>
        </>
      }
    >
      <Prose paragraphs={matters.paragraphs} shown={step} onShowAll={finish} />

      <ul className="grid w-full max-w-[33rem] gap-2.5">
        {matters.statements.map((statement, i) => {
          const Icon = ICONS[i]
          return (
            <motion.li key={statement} {...show(step > count + i)} className="flex items-center gap-4 rounded-xl border border-gold/45 bg-white/[0.06] px-4 py-3 text-left">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-gold/60 text-gold">
                <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
              </span>
              <span className="font-serif text-[1rem] leading-snug">{statement}</span>
            </motion.li>
          )
        })}
      </ul>

      <motion.blockquote {...show(done)} className="mt-8 max-w-lg border-y border-gold/50 py-4 font-hand text-[1.1rem] leading-snug text-brown">
        {matters.creed}
      </motion.blockquote>
      <NextButton ready={done} onClick={onNext} />
    </Spread>
  )
}
