const SPOTS = [
  [8, 30, 0, 14], [20, 4, 0.25, 10], [37, -14, 0.1, 16], [58, -6, 0.4, 9],
  [74, -18, 0.18, 13], [90, 10, 0.05, 11], [97, 44, 0.5, 15], [2, 62, 0.35, 9],
]

/** A single, brief shimmer around the envelope as it opens. */
export default function Sparkles() {
  return (
    <div className="pointer-events-none absolute inset-0 z-50" aria-hidden="true">
      {SPOTS.map(([x, y, delay, size], i) => (
        <svg
          key={i}
          className="animate-twinkle absolute"
          style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${0.3 + delay}s` }}
          width={size}
          height={size}
          viewBox="0 0 20 20"
        >
          <path d="M10 0c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10C6 9 9 6 10 0Z" fill={['#ECD59C', '#C9A45C', '#8FB8D8'][i % 3]} />
        </svg>
      ))}
    </div>
  )
}
