import { useMemo, type CSSProperties } from 'react'

/** Gently shimmering stars. */
export default function Stars({ count, color, maxOpacity = 0.9 }: { count: number; color: string; maxOpacity?: number }) {
  const stars = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        size: 4 + Math.random() * 7,
        style: {
          left: `${Math.random() * 98}%`,
          top: `${Math.random() * 96}%`,
          animationDuration: `${3 + Math.random() * 4}s`,
          animationDelay: `${-Math.random() * 6}s`,
          '--star-opacity': maxOpacity,
        } as CSSProperties,
      })),
    [count, maxOpacity],
  )

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {stars.map((star, i) => (
        <svg key={i} className="star absolute" style={star.style} width={star.size} height={star.size} viewBox="0 0 20 20">
          <path d="M10 0c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10C6 9 9 6 10 0Z" fill={color} />
        </svg>
      ))}
    </div>
  )
}
