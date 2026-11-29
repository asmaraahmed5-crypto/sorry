/** Ren: an original panda cub in a teal training jacket. */
const INK = '#26252E'
const TEAL = '#1FA7A0'
const WHITE = '#FFFDF7'

/** `charging` brings both paws together to one side, ready to gather energy. */
export default function Ren({ charging = false }: { charging?: boolean }) {
  return (
    <svg viewBox="0 0 200 230" className="size-full overflow-visible" aria-hidden="true">
      <ellipse cx="100" cy="219" rx="56" ry="7" fill={INK} opacity="0.16" />
      <ellipse cx="74" cy="208" rx="22" ry="12" fill={INK} />
      <ellipse cx="126" cy="208" rx="22" ry="12" fill={INK} />
      <path d="M68 134c-16 20-18 48-8 68 14 12 66 12 80 0 10-20 8-48-8-68Z" fill={TEAL} stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M82 134l18 30 18-30Z" fill={WHITE} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d="M62 178c24 9 52 9 76 0v13c-24 9-52 9-76 0Z" fill="#FF6B5E" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      {charging ? (
        <g stroke={INK} strokeWidth="3.5" strokeLinejoin="round">
          <path d="M128 142c14 22-10 38-40 34l-26-6 3-18 28 4c14 2 20-4 18-14Z" fill={TEAL} />
          <path d="M72 141c-16 3-26 8-32 16l13 12c6-6 13-9 23-11Z" fill={TEAL} />
          <circle cx="45" cy="149" r="11" fill={INK} />
          <circle cx="53" cy="170" r="11" fill={INK} />
        </g>
      ) : (
        <g stroke={INK} strokeWidth="3.5" strokeLinejoin="round">
          <path d="M70 142c-18 6-28 24-26 40l18 2c0-12 6-22 18-26Z" fill={TEAL} />
          <path d="M130 142c18 0 32-14 34-34l-18-3c-2 13-10 19-22 20Z" fill={TEAL} />
          <circle cx="52" cy="187" r="12" fill={INK} />
          <circle cx="156" cy="101" r="12" fill={INK} />
        </g>
      )}
      <circle cx="56" cy="46" r="21" fill={INK} />
      <circle cx="144" cy="46" r="21" fill={INK} />
      <ellipse cx="100" cy="88" rx="58" ry="52" fill={WHITE} stroke={INK} strokeWidth="3.5" />
      <path d="M46 70c32-18 76-18 108 0l-3 15c-31-16-71-16-102 0Z" fill="#FFD23F" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <ellipse cx="76" cy="100" rx="16" ry="19" transform="rotate(32 76 100)" fill={INK} />
      <ellipse cx="124" cy="100" rx="16" ry="19" transform="rotate(-32 124 100)" fill={INK} />
      <g className="blink" style={{ transformOrigin: '100px 99px' }}>
        <circle cx="79" cy="99" r="7" fill={WHITE} />
        <circle cx="121" cy="99" r="7" fill={WHITE} />
        <circle cx="79" cy="100" r="4.5" fill={INK} />
        <circle cx="121" cy="100" r="4.5" fill={INK} />
        <circle cx="81" cy="98" r="1.8" fill={WHITE} />
        <circle cx="123" cy="98" r="1.8" fill={WHITE} />
      </g>
      <ellipse cx="100" cy="115" rx="7" ry="5" fill={INK} />
      {charging ? (
        <path d="M89 124h22c-2 11-20 11-22 0Z" fill="#E8546A" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      ) : (
        <path d="M88 123q6 9 12 0 6 9 12 0" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      )}
    </svg>
  )
}
