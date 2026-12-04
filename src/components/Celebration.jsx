import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { content } from '../data/content'

// Fixed set of 22 lightweight heart & petal particles (finite fall, removed after completion)
const PARTICLES = [
  { id: 1, kind: 'heart', left: 6, size: 13, drift: 18, delay: 0.0, duration: 4.8, startRot: -15, endRot: 140, opacity: 0.72, tone: 'text-accent' },
  { id: 2, kind: 'petal', left: 13, size: 11, drift: -22, delay: 0.35, duration: 5.2, startRot: 20, endRot: 260, opacity: 0.6, tone: 'bg-accent-soft' },
  { id: 3, kind: 'heart', left: 21, size: 10, drift: 14, delay: 0.7, duration: 4.5, startRot: -30, endRot: 110, opacity: 0.65, tone: 'text-accent-soft' },
  { id: 4, kind: 'petal', left: 29, size: 13, drift: -16, delay: 0.15, duration: 5.5, startRot: 45, endRot: 310, opacity: 0.55, tone: 'bg-accent' },
  { id: 5, kind: 'heart', left: 37, size: 14, drift: 24, delay: 0.9, duration: 4.9, startRot: 10, endRot: -150, opacity: 0.7, tone: 'text-accent' },
  { id: 6, kind: 'petal', left: 45, size: 10, drift: -14, delay: 0.25, duration: 4.6, startRot: 70, endRot: 280, opacity: 0.58, tone: 'bg-accent-soft' },
  { id: 7, kind: 'heart', left: 53, size: 12, drift: 16, delay: 1.1, duration: 5.1, startRot: -25, endRot: 170, opacity: 0.68, tone: 'text-accent' },
  { id: 8, kind: 'petal', left: 61, size: 12, drift: -20, delay: 0.45, duration: 5.4, startRot: 15, endRot: -210, opacity: 0.55, tone: 'bg-accent/80' },
  { id: 9, kind: 'heart', left: 69, size: 11, drift: 22, delay: 0.8, duration: 4.7, startRot: 35, endRot: 200, opacity: 0.64, tone: 'text-accent-soft' },
  { id: 10, kind: 'petal', left: 77, size: 13, drift: -18, delay: 0.1, duration: 5.3, startRot: -40, endRot: 230, opacity: 0.6, tone: 'bg-accent' },
  { id: 11, kind: 'heart', left: 85, size: 14, drift: -15, delay: 0.6, duration: 4.9, startRot: 12, endRot: -160, opacity: 0.72, tone: 'text-accent' },
  { id: 12, kind: 'petal', left: 92, size: 10, drift: -24, delay: 1.0, duration: 5.0, startRot: 60, endRot: 300, opacity: 0.56, tone: 'bg-accent-soft' },
  { id: 13, kind: 'petal', left: 10, size: 9, drift: 20, delay: 1.25, duration: 5.4, startRot: -20, endRot: 240, opacity: 0.52, tone: 'bg-accent/75' },
  { id: 14, kind: 'heart', left: 25, size: 11, drift: -12, delay: 1.4, duration: 5.1, startRot: 28, endRot: -130, opacity: 0.66, tone: 'text-accent' },
  { id: 15, kind: 'petal', left: 33, size: 12, drift: 18, delay: 0.55, duration: 5.6, startRot: 80, endRot: 340, opacity: 0.54, tone: 'bg-accent-soft' },
  { id: 16, kind: 'heart', left: 49, size: 10, drift: -18, delay: 1.5, duration: 4.8, startRot: -10, endRot: 160, opacity: 0.62, tone: 'text-accent-soft' },
  { id: 17, kind: 'petal', left: 57, size: 11, drift: 22, delay: 1.2, duration: 5.5, startRot: 50, endRot: -240, opacity: 0.56, tone: 'bg-accent' },
  { id: 18, kind: 'heart', left: 65, size: 13, drift: -16, delay: 0.3, duration: 4.6, startRot: -35, endRot: 150, opacity: 0.7, tone: 'text-accent' },
  { id: 19, kind: 'petal', left: 73, size: 10, drift: 16, delay: 1.35, duration: 5.3, startRot: 25, endRot: 270, opacity: 0.58, tone: 'bg-accent-soft' },
  { id: 20, kind: 'heart', left: 81, size: 11, drift: -20, delay: 1.6, duration: 4.9, startRot: 18, endRot: -175, opacity: 0.64, tone: 'text-accent' },
  { id: 21, kind: 'petal', left: 41, size: 10, drift: 14, delay: 0.95, duration: 5.7, startRot: -50, endRot: 210, opacity: 0.52, tone: 'bg-accent/80' },
  { id: 22, kind: 'heart', left: 89, size: 12, drift: -14, delay: 1.45, duration: 5.2, startRot: 40, endRot: 220, opacity: 0.66, tone: 'text-accent-soft' },
]

const PARTICLE_CLEANUP_MS = 7600

function HeartIcon({ className = '', style }) {
  return (
    <svg aria-hidden="true" className={className} fill="currentColor" style={style} viewBox="0 0 24 24">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  )
}

function BlossomIcon({ className = '' }) {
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
      <path
        d="M12 4C10 7.5 10 11 12 14C14 11 14 7.5 12 4Z"
        fill="currentColor"
        fillOpacity="0.25"
      />
      <path
        d="M12 14C8.5 12 5.5 13 4 15.5C6.5 17 9.5 16.5 12 14Z"
        fill="currentColor"
        fillOpacity="0.2"
      />
      <path
        d="M12 14C15.5 12 18.5 13 20 15.5C17.5 17 14.5 16.5 12 14Z"
        fill="currentColor"
        fillOpacity="0.2"
      />
      <path d="M12 14V20" />
    </svg>
  )
}

function LeafIcon({ className = '' }) {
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
      <path
        d="M12 20C12 13 16 8 20 5C14 5 9 8 7 14C6 16.5 7 19 10 19.5"
        fill="currentColor"
        fillOpacity="0.2"
      />
      <path d="M4 20C7 17 11 13 15 9" />
    </svg>
  )
}

function LaurelDivider({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.3"
      viewBox="0 0 180 24"
    >
      <path d="M12 14 C42 14, 62 12, 82 12" />
      <path d="M168 14 C138 14, 118 12, 98 12" />
      <path d="M48 13 C52 7, 60 6, 62 12" fill="currentColor" fillOpacity="0.18" />
      <path d="M132 13 C128 7, 120 6, 118 12" fill="currentColor" fillOpacity="0.18" />
      <circle cx="90" cy="12" fill="currentColor" r="2.2" />
    </svg>
  )
}

function PhotoFallbackIcon({ className = '' }) {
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
      <rect height="16" rx="2" width="18" x="3" y="4" />
      <circle cx="8.5" cy="9.5" r="1.5" />
      <path d="M21 15l-4.5-4.5L11 16l-2.5-2.5L3 19" />
    </svg>
  )
}

export default function Celebration() {
  const prefersReducedMotion = useReducedMotion()
  const [showParticles, setShowParticles] = useState(() => !prefersReducedMotion)
  const [imageFailed, setImageFailed] = useState(false)
  const [fallDistance] = useState(() =>
    typeof window !== 'undefined' ? window.innerHeight + 64 : 920
  )

  useEffect(() => {
    if (prefersReducedMotion) {
      setShowParticles(false)
      return
    }

    const timer = window.setTimeout(() => {
      setShowParticles(false)
    }, PARTICLE_CLEANUP_MS)

    return () => window.clearTimeout(timer)
  }, [prefersReducedMotion])

  return (
    <section
      aria-labelledby="celebration-heading"
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden px-5 py-12"
    >
      {/* Fixed Pointer-Events-None Falling Hearts & Petals Overlay (Removed After Finish) */}
      {showParticles && !prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
        >
          {PARTICLES.map((p) => (
            <motion.div
              animate={{
                opacity: [0, p.opacity, p.opacity, 0],
                rotate: p.endRot,
                x: [0, p.drift, p.drift * 0.45],
                y: fallDistance,
              }}
              className="pointer-events-none absolute -top-6 will-change-transform"
              initial={{
                opacity: 0,
                rotate: p.startRot,
                x: 0,
                y: 0,
              }}
              key={p.id}
              style={{ left: `${p.left}%` }}
              transition={{
                delay: p.delay,
                duration: p.duration,
                ease: 'easeInOut',
                opacity: {
                  delay: p.delay,
                  duration: p.duration,
                  times: [0, 0.12, 0.82, 1],
                },
              }}
            >
              {p.kind === 'heart' ? (
                <HeartIcon
                  className={p.tone}
                  style={{ width: p.size, height: p.size }}
                />
              ) : (
                <span
                  className={`block ${p.tone}`}
                  style={{
                    width: p.size,
                    height: Math.round(p.size * 1.45),
                    borderRadius: '60% 0 60% 0',
                  }}
                />
              )}
            </motion.div>
          ))}
        </div>
      )}

      {/* Subtle Ambient Rose Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-12 h-64 w-64 rounded-full bg-accent/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -left-16 h-56 w-56 rounded-full bg-accent/10 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-16 h-72 w-72 rounded-full bg-accent/15 blur-3xl"
      />

      {/* Top Botanical Laurel Flourish */}
      <motion.div
        animate={{ opacity: 1 }}
        aria-hidden="true"
        className="relative z-10 mb-6 flex justify-center text-accent/65"
        initial={{ opacity: 0 }}
        transition={{ duration: prefersReducedMotion ? 0.25 : 0.45, ease: 'easeOut' }}
      >
        <LaurelDivider className="h-6 w-44" />
      </motion.div>

      {/* Centerpiece Polaroid Photo Frame */}
      <motion.div
        animate={
          prefersReducedMotion
            ? { opacity: 1 }
            : { opacity: 1, y: 0, rotate: 1 }
        }
        className="relative z-10 mx-auto flex w-full max-w-[332px] flex-col items-center"
        initial={
          prefersReducedMotion
            ? { opacity: 0 }
            : { opacity: 0, y: 16, rotate: -1 }
        }
        transition={{ duration: prefersReducedMotion ? 0.3 : 0.55, ease: 'easeOut' }}
      >
        {/* Washi Tape Accent at Top Center */}
        <div
          aria-hidden="true"
          className="absolute -top-3.5 z-30 -rotate-1 rounded-sm border border-accent/30 bg-accent-deep/80 px-4 py-1 shadow-card backdrop-blur-sm"
        >
          <span className="font-ui text-[10px] leading-[14px] font-semibold uppercase tracking-[0.08em] text-accent">
            {content.celebration.tapeLabel}
          </span>
        </div>

        {/* Polaroid Shell */}
        <figure className="relative w-full rounded border border-accent/15 bg-surface p-3.5 pb-6 shadow-card">
          {/* Corner Wax Stamp Medallion */}
          <div
            aria-hidden="true"
            className="absolute -top-3 -right-3 z-30 flex h-10 w-10 rotate-12 items-center justify-center rounded-full bg-accent text-on-accent shadow-glow ring-2 ring-surface"
          >
            <BlossomIcon className="h-5 w-5" />
          </div>

          {/* Square Photo Frame */}
          <div className="relative aspect-square w-full overflow-hidden rounded border border-text/10 bg-surface-deep">
            {imageFailed ? (
              <div className="flex h-full w-full flex-col items-center justify-center gap-2 px-4 text-center text-text-muted">
                <PhotoFallbackIcon className="h-8 w-8 text-accent/60" />
                <span className="font-body text-[14px] italic">
                  {content.celebration.imageUnavailableText}
                </span>
              </div>
            ) : (
              <>
                <img
                  alt={content.celebration.photoAlt}
                  className="h-full w-full object-cover select-none"
                  height={content.celebration.height}
                  onError={() => setImageFailed(true)}
                  src={content.celebration.photo}
                  width={content.celebration.width}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-accent/15 via-transparent to-bg/30"
                />
              </>
            )}
          </div>

          {/* Polaroid Caption */}
          {content.celebration.caption && (
            <figcaption className="pt-4 pb-1 text-center font-body text-[16px] leading-[24px] italic tracking-wide text-text">
              {content.celebration.caption}
            </figcaption>
          )}
        </figure>
      </motion.div>

      {/* Celebratory Announcement & Sign-Off */}
      <motion.div
        animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
        className="relative z-10 mt-6 flex flex-col items-center text-center"
        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
        transition={{
          duration: prefersReducedMotion ? 0.3 : 0.5,
          delay: prefersReducedMotion ? 0 : 0.12,
          ease: 'easeOut',
        }}
      >
        {/* "Promise Accepted" Chip */}
        <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-surface px-3 py-1 shadow-card">
          <HeartIcon className="h-3.5 w-3.5 text-accent" />
          <span className="font-ui text-[12px] leading-[16px] font-semibold tracking-[0.06em] text-accent">
            {content.celebration.chipLabel}
          </span>
        </div>

        {/* Main Celebration Heading */}
        <h2
          className="max-w-xs font-display text-[26px] leading-[34px] font-normal text-text"
          id="celebration-heading"
        >
          {content.celebration.headingLine1}
          <br />
          <span className="italic text-accent">
            {content.celebration.headingHighlight}
          </span>
          <HeartIcon className="ml-1.5 inline-block h-5 w-5 align-middle text-accent" />
        </h2>

        {/* Subheading */}
        <p className="mt-2.5 max-w-[290px] font-body text-[16px] leading-[26px] text-text-muted">
          {content.celebration.subheading}
        </p>

        {/* Botanical Divider */}
        <div
          aria-hidden="true"
          className="my-5 flex items-center justify-center gap-2.5 text-accent/60"
        >
          <span className="h-px w-10 bg-accent/30" />
          <BlossomIcon className="h-4 w-4 text-accent" />
          <span className="h-px w-10 bg-accent/30" />
        </div>

        {/* Sender Sign-Off */}
        <p className="flex items-center justify-center gap-1.5 font-body text-[14px] leading-[22px] italic text-text-muted">
          <span>
            {content.celebration.signOffPrefix} {content.names.sender}
          </span>
          <LeafIcon className="h-3.5 w-3.5 text-accent" />
        </p>
      </motion.div>
    </section>
  )
}
