import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import ElegantButton from './ElegantButton'

interface Props {
  ready: boolean
  onClick: () => void
  label?: string
  tone?: 'dark' | 'light'
}

/** Keeps its place in the layout, and fades in once the page has been told. */
export default function NextButton({ ready, onClick, label = 'Turn the page', tone }: Props) {
  return (
    <motion.div className="mt-6" initial={false} animate={{ opacity: ready ? 1 : 0, y: ready ? 0 : 8 }} transition={{ duration: 0.8 }} inert={!ready}>
      <ElegantButton onClick={onClick} tone={tone}>
        {label}
        <ArrowRight size={18} strokeWidth={1.4} aria-hidden="true" />
      </ElegantButton>
    </motion.div>
  )
}
