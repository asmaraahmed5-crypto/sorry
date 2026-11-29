import type { ReactNode } from 'react'

/** One column on phones; an open storybook (two facing pages) on wide screens. */
export default function Spread({ aside, children }: { aside: ReactNode; children: ReactNode }) {
  return (
    <div className="grid w-full max-w-6xl grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-20">
      <div className="flex min-w-0 flex-col items-center gap-6 lg:items-start">{aside}</div>
      <div className="flex min-w-0 flex-col items-center">{children}</div>
    </div>
  )
}
