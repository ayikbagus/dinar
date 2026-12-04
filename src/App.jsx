import { useRef, useState } from 'react'
import Celebration from './components/Celebration'
import Gallery from './components/Gallery'
import Hero from './components/Hero'
import LoveLetter from './components/LoveLetter'
import Opening from './components/Opening'
import Proposal from './components/Proposal'
import Reasons from './components/Reasons'
import { content } from './data/content'
import { useAudio } from './hooks/useAudio'

export default function App() {
  const [isOpened, setIsOpened] = useState(false)
  const [isAccepted, setIsAccepted] = useState(false)
  const section6Ref = useRef(null)
  const audio = useAudio(content.music.audioSrc)

  const handleOpenStart = () => {
    void audio.play()
  }

  const handleProposalYes = () => {
    if (isAccepted) return
    setIsAccepted(true)

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    window.requestAnimationFrame(() => {
      section6Ref.current?.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        block: 'start',
      })
    })
  }

  return (
    <div className="flex min-h-[100dvh] w-full justify-center bg-bg font-body text-text">
      {!isOpened && (
        <Opening
          onComplete={() => setIsOpened(true)}
          onOpenStart={handleOpenStart}
        />
      )}

      <main className="paper-texture relative min-h-[100dvh] w-full max-w-[480px] overflow-x-hidden bg-bg">
        <Hero />
        <LoveLetter />
        <Reasons />
        <Gallery />

        {/* Section 6: Swaps in-place from Proposal to Celebration (keeps min-h-[100dvh]) */}
        <div className="min-h-[100dvh]" ref={section6Ref}>
          {isAccepted ? (
            <Celebration />
          ) : (
            <Proposal onYes={handleProposalYes} />
          )}
        </div>
      </main>
    </div>
  )
}
