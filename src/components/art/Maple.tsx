/** Maple: an original small owl in a sunny scarf. */
const INK = '#28324A'

export default function Maple() {
  return (
    <svg viewBox="0 0 200 210" className="size-full overflow-visible" aria-hidden="true">
      <ellipse cx="100" cy="198" rx="56" ry="7" fill={INK} opacity="0.14" />
      <g className="ear-left" style={{ transformOrigin: '66px 66px' }}>
        <path d="M54 82 46 30l40 28Z" fill="#3E8FB8" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
      </g>
      <g className="ear-right" style={{ transformOrigin: '134px 66px' }}>
        <path d="M146 82l8-52-40 28Z" fill="#3E8FB8" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
      </g>
      <path d="M100 46c44 0 64 36 64 82 0 42-24 64-64 64s-64-22-64-64c0-46 20-82 64-82Z" fill="#4FB0D8" stroke={INK} strokeWidth="3.5" />
      <ellipse cx="100" cy="158" rx="36" ry="30" fill="#FFF3DC" />
      <path d="M84 156l6 6 6-6M104 156l6 6 6-6M94 172l6 6 6-6" fill="none" stroke="#E3B778" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M100 84c-14-24-54-18-54 14 0 30 34 36 54 22 20 14 54 8 54-22 0-32-40-38-54-14Z" fill="#FFF3DC" />
      <g className="blink" style={{ transformOrigin: '100px 98px' }}>
        <circle cx="76" cy="98" r="14" fill={INK} />
        <circle cx="124" cy="98" r="14" fill={INK} />
        <circle cx="81" cy="93" r="5" fill="#fff" />
        <circle cx="129" cy="93" r="5" fill="#fff" />
        <circle cx="72" cy="104" r="2.2" fill="#fff" />
        <circle cx="120" cy="104" r="2.2" fill="#fff" />
      </g>
      <path d="M91 112h18l-9 14Z" fill="#FF9F43" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d="M44 132c34 18 78 18 112 0l3 15c-36 20-82 20-118 0Z" fill="#FFD23F" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M128 150l12 30-18-3-5-24Z" fill="#FFB829" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M38 118c-18 20-14 48 8 60 6-20 2-40-8-60ZM162 118c18 20 14 48-8 60-6-20-2-40 8-60Z" fill="#3E8FB8" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M72 192v6M84 192v6M116 192v6M128 192v6" stroke="#FF9F43" strokeWidth="7" strokeLinecap="round" />
    </svg>
  )
}
