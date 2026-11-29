import type { ReactNode } from 'react'
import Stars from './Stars'

export type Sky = 'sunny' | 'sky' | 'sunset' | 'blossom' | 'meadow'

interface Props {
  children: ReactNode
  sky?: Sky
  className?: string
}

/** An arched, softly lit illustration panel, so the characters belong to the page. */
export default function Stage({ children, sky = 'sunny', className = '' }: Props) {
  return (
    <div className={`stage stage-${sky} relative isolate flex w-full max-w-md flex-col items-center justify-end px-4 pt-8 pb-4 ${className}`}>
      <div className="stage-clip pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <Stars count={10} color="#E4CB92" maxOpacity={0.7} />
      </div>
      <div className="absolute inset-x-[12%] bottom-3 -z-10 h-8 rounded-[50%] bg-[radial-gradient(closest-side,rgb(52_48_46/0.22),transparent)]" aria-hidden="true" />
      {children}
    </div>
  )
}
