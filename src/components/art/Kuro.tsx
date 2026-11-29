/** Kuro: an original, unimpressed black cat in a violet cape. */
const INK = '#17141F'
const FUR = '#3B354A'

export type Mood = 'grumpy' | 'pleased' | 'sideeye'

/** Arms folded, as always. The mood changes only the face. */
export default function Kuro({ mood = 'grumpy' }: { mood?: Mood }) {
  const look = mood === 'sideeye' ? -5 : 0
  return (
    <svg viewBox="0 0 200 230" className="size-full overflow-visible" aria-hidden="true">
      <ellipse cx="100" cy="219" rx="56" ry="7" fill={INK} opacity="0.16" />
      <g className="tail" style={{ transformOrigin: '138px 200px' }}>
        <path d="M136 202c40 6 52-26 34-48-8-10-6-22 6-26" fill="none" stroke={INK} strokeWidth="17" strokeLinecap="round" />
        <path d="M136 202c40 6 52-26 34-48-8-10-6-22 6-26" fill="none" stroke={FUR} strokeWidth="11" strokeLinecap="round" />
      </g>
      <path d="M62 138 36 208c36 12 92 12 128 0l-26-70Z" fill="#7B5BD6" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M72 136c-12 22-14 48-6 70 12 9 56 9 68 0 8-22 6-48-6-70Z" fill={FUR} stroke={INK} strokeWidth="3.5" />
      <ellipse cx="82" cy="209" rx="17" ry="9" fill={FUR} stroke={INK} strokeWidth="3.5" />
      <ellipse cx="118" cy="209" rx="17" ry="9" fill={FUR} stroke={INK} strokeWidth="3.5" />
      <g stroke={INK} strokeWidth="3.5" strokeLinejoin="round" fill="#4A435C">
        <path d="M68 152c-8 14 0 26 18 26l44-8-4-17-42 7Z" />
        <path d="M132 152c8 14 0 26-18 26l-40-4 3-16 38 2Z" />
      </g>
      <g className="ear-left" style={{ transformOrigin: '66px 62px' }}>
        <path d="M46 84 44 22l48 30Z" fill={FUR} stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M54 66l-1-28 22 15Z" fill="#E98BA6" />
      </g>
      <g className="ear-right" style={{ transformOrigin: '134px 62px' }}>
        <path d="M154 84l2-62-48 30Z" fill={FUR} stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M146 66l1-28-22 15Z" fill="#E98BA6" />
      </g>
      <path d="M100 46c40 0 62 24 62 52 0 16-6 22-2 34-14 0-16 2-22 8-10 5-24 7-38 7s-28-2-38-7c-6-6-8-8-22-8 4-12-2-18-2-34 0-28 22-52 62-52Z" fill={FUR} stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M66 142q34 16 68 0l-8 18q-26 10-52 0Z" fill="#7B5BD6" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
      <circle cx="100" cy="155" r="7" fill="#FFD23F" stroke={INK} strokeWidth="3" />
      <g className="blink" style={{ transformOrigin: '100px 101px' }}>
        <path d="M63 96h30c0 20-30 20-30 0ZM107 96h30c0 20-30 20-30 0Z" fill="#FFE45E" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        <ellipse cx={79 + look} cy="103" rx="3.5" ry="7" fill={INK} />
        <ellipse cx={123 + look} cy="103" rx="3.5" ry="7" fill={INK} />
      </g>
      <path d={mood === 'pleased' ? 'M62 88l32 2M138 88l-32 2' : mood === 'sideeye' ? 'M62 87l32 7M138 82l-32 9' : 'M61 84l33 12M139 84l-33 12'} fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <path d="M95 115h10l-5 5Z" fill="#E98BA6" />
      <path d={mood === 'pleased' ? 'M90 126q10 9 22-3' : mood === 'sideeye' ? 'M91 128l20-3' : 'M90 130q10-8 20 0'} fill="none" stroke="#FFF3E8" strokeWidth="3" strokeLinecap="round" />
      <path d="M56 114l-24-4M57 124l-23 5M144 114l24-4M143 124l23 5" stroke="#FFF3E8" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
    </svg>
  )
}
