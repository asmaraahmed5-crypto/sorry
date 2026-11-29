import { ChevronLeft } from 'lucide-react'

interface Props {
  index: number
  total: number
  onBack: () => void
}

export default function StoryNav({ index, total, onBack }: Props) {
  return (
    <nav aria-label="Story progress" className="mx-auto flex h-16 w-full max-w-6xl items-center gap-3 px-3 sm:px-6">
      <button type="button" onClick={onBack} className="flex min-h-11 w-20 cursor-pointer touch-manipulation items-center gap-1 rounded-full px-2 text-sm">
        <ChevronLeft size={16} aria-hidden="true" />
        Back
      </button>
      <div className="mx-auto flex w-full max-w-xs gap-1" role="img" aria-label={`Page ${index} of ${total}`}>
        {Array.from({ length: total }, (_, i) => (
          <span key={i} className="h-[3px] flex-1 overflow-hidden rounded-full">
            <span className="block size-full bg-white/20" />
            <span className={`-mt-[3px] block size-full origin-left bg-gradient-to-r from-[#A8843F] to-[#ECD59C] transition-transform duration-700 ${i < index ? 'scale-x-100' : 'scale-x-0'}`} />
          </span>
        ))}
      </div>
      <span className="w-20 text-right font-serif text-base tabular-nums italic" aria-hidden="true">{index} of {total}</span>
    </nav>
  )
}
