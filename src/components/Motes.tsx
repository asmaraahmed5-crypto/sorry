import { useMemo, type CSSProperties } from 'react'

/** Small points of light that float upwards. */
export default function Motes({ count, color = '#E8CF98' }: { count: number; color?: string }) {
  const motes = useMemo(
    () =>
      Array.from({ length: count }, () => {
        const size = 2 + Math.random() * 4
        const duration = 3 + Math.random() * 5
        return {
          left: `${Math.random() * 100}%`,
          top: `${35 + Math.random() * 65}%`,
          width: size,
          height: size,
          animationDuration: `${duration}s`,
          animationDelay: `${-Math.random() * duration}s`,
          '--sway': `${(Math.random() - 0.5) * 50}px`,
        } as CSSProperties
      }),
    [count],
  )

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {motes.map((style, i) => (
        <span key={i} className="mote absolute rounded-full" style={{ ...style, background: color, boxShadow: `0 0 8px ${color}` }} />
      ))}
    </div>
  )
}
