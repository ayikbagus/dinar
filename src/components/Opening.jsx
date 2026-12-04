import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { content } from '../data/content'

function CornerSprig({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.6"
      viewBox="0 0 100 100"
    >
      <path d="M15 85 C 20 50, 45 25, 80 15" />
      <path
        d="M30 68 C 22 58, 25 45, 36 50 C 40 52, 42 62, 30 68 Z"
        fill="currentColor"
        fillOpacity="0.14"
      />
      <path
        d="M48 50 C 42 38, 48 26, 58 32 C 62 35, 61 46, 48 50 Z"
        fill="currentColor"
        fillOpacity="0.14"
      />
      <path
        d="M66 32 C 60 20, 68 10, 77 16 C 81 19, 78 29, 66 32 Z"
        fill="currentColor"
        fillOpacity="0.14"
      />
      <circle cx="28" cy="74" fill="currentColor" r="1.5" />
      <circle cx="45" cy="56" fill="currentColor" r="1.5" />
    </svg>
  )
}

function HeaderSprigIcon({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      viewBox="0 0 24 24"
    >
      <path d="M12 21C12 15 16 11 20 9" />
      <path d="M12 21C12 14 7 10 3 9" />
      <path d="M12 21V3" />
      <path
        d="M12 6C13.5 4.5 15.5 4 17 5C17.5 6.5 17 8.5 15.5 10C14 11.5 12 11 12 11"
        fill="currentColor"
        fillOpacity="0.25"
      />
      <path
        d="M12 10C10.5 8.5 8.5 8 7 9C6.5 10.5 7 12.5 8.5 14C10 15.5 12 15 12 15"
        fill="currentColor"
        fillOpacity="0.25"
      />
    </svg>
  )
}

function SparkleIcon({ className = '' }) {
  return (
    <svg aria-hidden="true" className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2L14.3 9.7L22 12L14.3 14.3L12 22L9.7 14.3L2 12L9.7 9.7L12 2Z" />
    </svg>
  )
}

function HeartIcon({ className = '' }) {
  return (
    <svg aria-hidden="true" className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  )
}

export default function Opening({ onOpenStart, onComplete }) {
  const prefersReducedMotion = useReducedMotion()
  const [phase, setPhase] = useState('idle') // 'idle' | 'opening' | 'fading'
  const triggeredRef = useRef(false)
  const timersRef = useRef([])

  useEffect(() => {
    const htmlOverflow = document.documentElement.style.overflow
    const bodyOverflow = document.body.style.overflow
    document.documentElement.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'

    return () => {
      document.documentElement.style.overflow = htmlOverflow
      document.body.style.overflow = bodyOverflow
      timersRef.current.forEach((id) => window.clearTimeout(id))
      timersRef.current = []
    }
  }, [])

  const handleOpen = () => {
    if (triggeredRef.current) return
    triggeredRef.current = true

    if (onOpenStart) {
      onOpenStart()
    }

    if (prefersReducedMotion) {
      setPhase('fading')
      const doneTimer = window.setTimeout(() => {
        onComplete?.()
      }, 360)
      timersRef.current.push(doneTimer)
      return
    }

    setPhase('opening')

    const fadeTimer = window.setTimeout(() => {
      setPhase('fading')
    }, 1250)

    const doneTimer = window.setTimeout(() => {
      onComplete?.()
    }, 1800)

    timersRef.current.push(fadeTimer, doneTimer)
  }

  const isOpening = phase !== 'idle'
  const isFading = phase === 'fading'

  return (
    <motion.div
      animate={{ opacity: isFading ? 0 : 1 }}
      className="fixed inset-0 z-50 flex justify-center bg-bg"
      initial={{ opacity: 1 }}
      transition={{ duration: prefersReducedMotion ? 0.35 : 0.55, ease: 'easeOut' }}
    >
      <div className="relative flex min-h-[100dvh] w-full max-w-[480px] flex-col items-center justify-between overflow-hidden bg-bg px-6 py-8 select-none">
        {/* Corner Botanical Sprigs */}
        <CornerSprig className="pointer-events-none absolute top-3 left-3 h-16 w-16 -rotate-12 text-accent/25" />
        <CornerSprig className="pointer-events-none absolute top-3 right-3 h-16 w-16 rotate-45 -scale-x-100 text-accent/25" />
        <CornerSprig className="pointer-events-none absolute bottom-4 left-3 h-14 w-14 -rotate-6 -scale-y-100 text-accent/20" />
        <CornerSprig className="pointer-events-none absolute bottom-4 right-3 h-14 w-14 rotate-12 -scale-x-100 -scale-y-100 text-accent/20" />

        {/* Soft Nocturnal Ambient Rose Halo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[46%] left-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-deep/25 blur-3xl"
        />

        {/* Top Header */}
        <motion.header
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 flex flex-col items-center pt-4 text-center"
          initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <div className="mb-3 flex items-center justify-center gap-2 text-accent/75">
            <span className="h-px w-8 bg-border-soft" />
            <HeaderSprigIcon className="h-5 w-5" />
            <span className="h-px w-8 bg-border-soft" />
          </div>

          <h1 className="relative inline-block px-3 font-display text-[26px] leading-[34px] font-normal italic tracking-tight text-text">
            {content.opening.heading}
            <SparkleIcon className="absolute -top-1 -right-1 h-3.5 w-3.5 rotate-12 text-accent" />
          </h1>

          <p className="mt-1.5 font-body text-[16px] leading-[26px] italic text-text-muted">
            {content.opening.subheading}
          </p>
        </motion.header>

        {/* Center Stage: Sealed Envelope + Emerging Letter */}
        <div className="relative z-10 my-6 flex flex-1 flex-col items-center justify-center">
          <button
            aria-label={content.opening.envelopeAriaLabel}
            className="group relative cursor-pointer rounded-2xl bg-transparent p-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-bg disabled:cursor-default"
            disabled={isOpening}
            onClick={handleOpen}
            type="button"
          >
            {/* Ambient Glow directly behind envelope */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-full bg-accent/15 blur-2xl"
            />

            <motion.div
              animate={{
                rotate: isOpening ? 0 : -2.5,
                scale: isOpening ? 1.02 : 1,
              }}
              className="relative"
              initial={{ rotate: -2.5, scale: 1 }}
              style={{ perspective: 900 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
            >
              {/* Envelope Outer Frame */}
              <div className="relative w-[300px] max-w-[82vw] aspect-[300/236] rounded-2xl border border-border-muted/60 bg-surface p-1.5 shadow-card">
                <div className="relative h-full w-full rounded-xl bg-surface-deep">
                  {/* Inner Dark Well */}
                  <div className="absolute inset-0 overflow-hidden rounded-xl bg-surface-deep">
                    <div className="absolute inset-0 bg-gradient-to-br from-surface-raised/60 via-surface/40 to-surface-deep" />
                  </div>

                  {/* Rising Letter Sheet (unfolding visual reference) */}
                  <motion.div
                    animate={
                      isOpening && !prefersReducedMotion
                        ? { y: -76, opacity: 1, scale: 1 }
                        : { y: 12, opacity: 0, scale: 0.94 }
                    }
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-4 top-4 bottom-4 z-10 flex flex-col items-center justify-start rounded-lg border border-border-soft bg-surface-raised px-5 py-4 text-center shadow-card"
                    initial={{ y: 12, opacity: 0, scale: 0.94 }}
                    transition={{
                      delay: isOpening ? 0.38 : 0,
                      duration: 0.72,
                      ease: 'easeOut',
                    }}
                  >
                    <HeaderSprigIcon className="mb-1.5 h-4 w-4 text-accent/70" />
                    <span className="font-display text-[20px] leading-[26px] italic text-text">
                      {content.letter.greeting}
                    </span>
                    <div className="mt-3 w-full space-y-2">
                      <div className="mx-auto h-1.5 w-4/5 rounded-full bg-text/15" />
                      <div className="mx-auto h-1.5 w-full rounded-full bg-text/10" />
                      <div className="mx-auto h-1.5 w-2/3 rounded-full bg-text/10" />
                    </div>
                  </motion.div>

                  {/* Front Envelope Pocket (Side + Bottom Folds) */}
                  <svg
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-20 h-full w-full rounded-xl"
                    preserveAspectRatio="none"
                    viewBox="0 0 300 236"
                  >
                    {/* Left fold */}
                    <path className="fill-surface" d="M0 10 L132 122 L0 236 Z" />
                    {/* Right fold */}
                    <path className="fill-surface-deep" d="M300 10 L168 122 L300 236 Z" />
                    {/* Bottom fold */}
                    <path className="fill-surface-raised" d="M0 236 L150 124 L300 236 Z" />
                    {/* Subtle seam highlights */}
                    <path
                      className="stroke-accent/20"
                      d="M0 236 L150 124 L300 236"
                      fill="none"
                      strokeWidth="1.2"
                    />
                  </svg>

                  {/* Top Hinged Flap */}
                  <motion.div
                    animate={
                      isOpening && !prefersReducedMotion
                        ? { rotateX: -175, zIndex: 5 }
                        : { rotateX: 0, zIndex: 30 }
                    }
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[62%] origin-top"
                    initial={{ rotateX: 0, zIndex: 30 }}
                    style={{ transformStyle: 'preserve-3d' }}
                    transition={{
                      rotateX: { duration: 0.5, ease: 'easeOut' },
                      zIndex: { delay: isOpening ? 0.22 : 0, duration: 0 },
                    }}
                  >
                    <svg
                      className="h-full w-full drop-shadow-md"
                      preserveAspectRatio="none"
                      viewBox="0 0 300 146"
                    >
                      <path
                        className="fill-surface-raised stroke-accent/25"
                        d="M0 0 L150 140 L300 0 Z"
                        strokeWidth="1.4"
                      />
                    </svg>
                  </motion.div>

                  {/* Wax Seal Medallion */}
                  <motion.div
                    animate={
                      isOpening && !prefersReducedMotion
                        ? { scale: 0.4, opacity: 0 }
                        : { scale: 1, opacity: 1 }
                    }
                    aria-hidden="true"
                    className="pointer-events-none absolute top-[57%] left-1/2 z-40 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-accent-soft/50 bg-accent shadow-glow"
                    initial={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-full border border-dashed border-text/30 bg-accent-deep/20">
                      <HeartIcon className="h-6 w-6 text-on-accent" />
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </button>

          {/* Pulsing "Tap to open" CTA (only allowed infinite loop) + credit */}
          <div className="mt-8 flex flex-col items-center space-y-2">
            <motion.button
              animate={
                !isOpening && !prefersReducedMotion
                  ? { opacity: [0.82, 1, 0.82], scale: [1, 1.03, 1] }
                  : { opacity: isOpening ? 0.45 : 1, scale: 1 }
              }
              className="inline-flex cursor-pointer items-center gap-2.5 rounded-xl border border-accent/30 bg-surface px-6 py-2.5 shadow-glow transition-colors active:scale-95 disabled:cursor-default"
              disabled={isOpening}
              onClick={handleOpen}
              transition={
                !isOpening && !prefersReducedMotion
                  ? { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
                  : { duration: 0.25 }
              }
              type="button"
            >
              <span className="font-ui text-[14px] leading-[20px] font-semibold tracking-[0.06em] uppercase text-text">
                {content.opening.ctaLabel}
              </span>
              <HeartIcon className="h-4 w-4 text-accent" />
            </motion.button>

            <span className="font-ui text-[11px] leading-[14px] font-medium italic tracking-[0.04em] text-text-muted">
              {content.opening.creditPrefix} {content.names.sender}
            </span>
          </div>
        </div>

        {/* Bottom Balance Spacer */}
        <div aria-hidden="true" className="h-2 w-full" />
      </div>
    </motion.div>
  )
}
