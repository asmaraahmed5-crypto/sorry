/** Mochi: an original little cloud sprite with a leaf sprout. */
const INK = '#34304F'

export default function Mochi() {
  return (
    <svg viewBox="0 0 200 210" className="size-full overflow-visible" aria-hidden="true">
      <ellipse cx="100" cy="198" rx="54" ry="7" fill={INK} opacity="0.14" />
      <g className="tail" style={{ transformOrigin: '100px 62px' }}>
        <path d="M100 66C99 50 101 40 106 31" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />
        <path d="M106 32C108 12 128 4 148 11c-5 20-23 29-42 21Z" fill="#5FD6A4" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        <path d="M104 36C90 36 78 27 78 13c17-2 29 7 26 23Z" fill="#8BE8C0" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      </g>
      <ellipse cx="76" cy="188" rx="16" ry="9" fill="#C9D6FF" stroke={INK} strokeWidth="3" />
      <ellipse cx="124" cy="188" rx="16" ry="9" fill="#C9D6FF" stroke={INK} strokeWidth="3" />
      <path d="M52 178C24 180 14 146 36 132 22 106 44 82 68 90 72 56 126 52 136 88c26-10 50 18 31 42 23 14 11 50-19 48-12 18-84 18-96 0Z" fill="#FBFCFF" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M163 135c15 17 4 40-17 39-13 17-69 20-91 5 36 6 74 0 88-13 14-4 22-17 20-31Z" fill="#C9D6FF" opacity="0.85" />
      <g className="blink" style={{ transformOrigin: '100px 128px' }}>
        <ellipse cx="78" cy="128" rx="8" ry="11" fill={INK} />
        <ellipse cx="122" cy="128" rx="8" ry="11" fill={INK} />
        <circle cx="81" cy="123" r="3.5" fill="#fff" />
        <circle cx="125" cy="123" r="3.5" fill="#fff" />
        <circle cx="76" cy="133" r="1.6" fill="#fff" />
        <circle cx="120" cy="133" r="1.6" fill="#fff" />
      </g>
      <ellipse cx="60" cy="147" rx="11" ry="6" fill="#FF8FA8" opacity="0.75" />
      <ellipse cx="140" cy="147" rx="11" ry="6" fill="#FF8FA8" opacity="0.75" />
      <path d="M89 145q11 15 22 0Z" fill="#E8546A" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
    </svg>
  )
}
