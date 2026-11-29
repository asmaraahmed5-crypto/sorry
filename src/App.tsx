import { Suspense, useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import Footer from './components/Footer'
import Motes from './components/Motes'
import SceneShell from './components/SceneShell'
import Stars from './components/Stars'
import StoryNav from './components/StoryNav'
import Wipe from './components/Wipe'
import Opening from './chapters/Opening'
import { pages, preloadPages } from './chapters'

export default function App() {
  // Page 0 is the envelope; the rest come from `pages`.
  const [index, setIndex] = useState(0)
  const [furthest, setFurthest] = useState(0)
  const [opened, setOpened] = useState(false)

  const page = index > 0 ? pages[index - 1] : undefined
  const mood = page?.mood ?? 'day'
  const theme = page?.theme ?? 'hello'

  // Fetch the later chapters quietly while the envelope is on screen.
  useEffect(() => {
    const timer = setTimeout(preloadPages, 1200)
    return () => clearTimeout(timer)
  }, [])

  function goTo(next: number) {
    setIndex(next)
    setFurthest((f) => Math.max(f, next))
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="pointer-events-none fixed inset-0" aria-hidden="true">
        <AnimatePresence initial={false}>
          {/* Each new sky fades in over the one before it. */}
          <motion.div key={theme} className={`theme-${theme} absolute inset-0`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 1, transition: { duration: 1 } }} transition={{ duration: 0.9 }} />
        </AnimatePresence>
        <Stars count={20} color="#D9BF84" maxOpacity={0.5} />
        <div className={`sky-dusk absolute inset-0 transition-opacity duration-1000 ${mood === 'dusk' ? 'opacity-100' : 'opacity-0'}`} />
        <div className={`sky-night absolute inset-0 transition-opacity duration-1000 ${mood === 'night' ? 'opacity-100' : 'opacity-0'}`} />
        <div className="grain absolute inset-0" />
      </div>
      {opened && mood === 'day' && (
        <div className="pointer-events-none fixed inset-0">
          <Motes count={12} color="#C9A45C" />
        </div>
      )}
      {index > 0 && <Wipe key={index} />}

      <div className={`relative flex min-h-dvh flex-col overflow-x-clip text-ivory`}>
        {page ? <StoryNav index={index} total={pages.length} onBack={() => goTo(index - 1)} /> : null}
        <main className="flex flex-1 flex-col">
          <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo(0, 0)}>
            <SceneShell key={index} label={page?.label ?? 'A note for you'} autoFocus={furthest > 0}>
              {page ? (
                <Suspense fallback={<p className="font-serif italic">Turning the page…</p>}>
                  {/* A page that has been read before shows all of its text at once. */}
                  <page.Component onNext={() => goTo(index + 1)} instant={index < furthest} />
                </Suspense>
              ) : (
                <Opening onOpening={() => setOpened(true)} onOpened={() => goTo(1)} />
              )}
            </SceneShell>
          </AnimatePresence>
        </main>
        <Footer secret={index > 0} />
      </div>
    </MotionConfig>
  )
}
