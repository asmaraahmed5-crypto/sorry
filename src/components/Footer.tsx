import { footer } from '../content'
import GiftSurprise from './GiftSurprise'

export default function Footer({ secret }: { secret: boolean }) {
  return (
    <footer className="relative px-14 pt-2 pb-[max(1.25rem,env(safe-area-inset-bottom))] text-center font-serif text-sm tracking-wider text-balance italic">
      {footer}
      {secret && <GiftSurprise />}
    </footer>
  )
}
