import type { ReactNode } from 'react'

interface Props {
  children: ReactNode
  onClick: () => void
  /** With an address, the button is a real link that opens in a new tab. */
  href?: string
  disabled?: boolean
  /** `light` is for the night-time scenes. */
  tone?: 'dark' | 'light'
  /** Each page has one solid button; anything else is `quiet`. */
  quiet?: boolean
}

const STYLES = {
  dark: {
    solid: 'btn-power on-light shadow-[0_16px_30px_-16px_rgb(0_0_0/0.9)] focus-visible:outline-ivory',
    quiet: 'border border-gold/70 text-ivory hover:bg-white/10 focus-visible:outline-ivory',
  },
  light: {
    solid: 'btn-power on-light shadow-[0_0_28px_-6px_rgb(228_203_146/0.6)] focus-visible:outline-ivory',
    quiet: 'border border-gold/70 text-ivory hover:bg-white/10 focus-visible:outline-ivory',
  },
}

export default function ElegantButton({ children, onClick, href, disabled, tone = 'dark', quiet = false }: Props) {
  const Tag = href ? 'a' : 'button'
  return (
    <Tag
      {...(href ? { href, target: '_blank', rel: 'noopener noreferrer' } : { type: 'button' as const, disabled })}
      onClick={onClick}
      className={`relative inline-flex min-h-[3.25rem] cursor-pointer touch-manipulation items-center justify-center rounded-full px-8 py-3 font-serif text-[0.95rem] font-medium tracking-wide transition-[transform,background-color,border-color] duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 ${STYLES[tone][quiet ? 'quiet' : 'solid']}`}
    >
      <span className="relative inline-flex items-center gap-3">{children}</span>
    </Tag>
  )
}
