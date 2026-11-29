interface Props {
  eyebrow: string
  title: string
  /** Left-aligned on wide screens, for the two-page spreads. */
  split?: boolean
  numeral?: string
}

export default function ChapterHeader({ eyebrow, title, split, numeral }: Props) {
  return (
    <header className={`max-w-2xl ${split ? 'lg:text-left' : ''}`}>
      <div className={`flex items-center justify-center gap-3 ${split ? 'lg:justify-start' : ''}`}>
        {numeral && (
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-gold font-serif text-base text-gold italic" aria-hidden="true">
            {numeral}
          </span>
        )}
        <p className="text-xs font-medium tracking-[0.2em] uppercase">{eyebrow}</p>
      </div>
      <h2 className="mt-4 text-[1.55rem] leading-[1.25] font-semibold tracking-tight sm:text-[2rem] xl:text-[2.3rem]">{title}</h2>
      <span className={`mx-auto mt-4 flex w-32 items-center gap-2 text-gold ${split ? 'lg:mx-0' : ''}`} aria-hidden="true">
        <span className="h-px flex-1 bg-current" />
        <span className="size-1.5 rotate-45 bg-current" />
        <span className="h-px flex-1 bg-current" />
      </span>
    </header>
  )
}
