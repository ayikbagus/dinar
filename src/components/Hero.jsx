import { useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { content } from '../data/content'
import { useAudio } from '../hooks/useAudio'

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00'
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}

function LaurelBranch({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="1.3"
      viewBox="0 0 32 20"
    >
      <path d="M1 18C8 14 12 7 14 1M14 1C11 3 7 3 5 5M14 1C14 4 14 8 12 11M8 11C11 11 13 13 13 15M2 8C5 7 8 8 9 10" />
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
      <path d="M12 4C10 7.5 10 11 12 14C14 11 14 7.5 12 4Z" fill="currentColor" fillOpacity="0.25" />
      <path d="M12 14C8.5 12 5.5 13 4 15.5C6.5 17 9.5 16.5 12 14Z" fill="currentColor" fillOpacity="0.2" />
      <path d="M12 14C15.5 12 18.5 13 20 15.5C17.5 17 14.5 16.5 12 14Z" fill="currentColor" fillOpacity="0.2" />
      <path d="M12 14V20" />
    </svg>
  )
}

function MusicNoteIcon({ className = '' }) {
  return (
    <svg aria-hidden="true" className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
    </svg>
  )
}

function HeartIcon({ className = '', filled = true }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill={filled ? 'currentColor' : 'none'}
      stroke={filled ? 'none' : 'currentColor'}
      strokeWidth={filled ? undefined : '1.8'}
      viewBox="0 0 24 24"
    >
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  )
}

function PlayIcon({ className = '' }) {
  return (
    <svg aria-hidden="true" className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M8 5.14v13.72a1 1 0 0 0 1.53.85l10.86-6.86a1 1 0 0 0 0-1.7L9.53 4.29A1 1 0 0 0 8 5.14z" />
    </svg>
  )
}

function PauseIcon({ className = '' }) {
  return (
    <svg aria-hidden="true" className={className} fill="currentColor" viewBox="0 0 24 24">
      <rect height="15" rx="1.5" width="4.5" x="6" y="4.5" />
      <rect height="15" rx="1.5" width="4.5" x="13.5" y="4.5" />
    </svg>
  )
}

function ChevronDownIcon({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  )
}

export default function Hero() {
  const prefersReducedMotion = useReducedMotion()
  const audio = useAudio(content.music.audioSrc)
  const trackRef = useRef(null)
  const draggingRef = useRef(false)

  const canSeek = audio.isAvailable && audio.duration > 0
  const progressPercent = canSeek ? Math.min(100, Math.max(0, audio.progress * 100)) : 0

  const seekFromClientX = (clientX) => {
    if (!canSeek || !trackRef.current) return
    const rect = trackRef.current.getBoundingClientRect()
    if (rect.width <= 0) return
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width))
    audio.seek(ratio * audio.duration)
  }

  const handleTrackPointerDown = (event) => {
    if (!canSeek) return
    draggingRef.current = true
    event.currentTarget.setPointerCapture?.(event.pointerId)
    seekFromClientX(event.clientX)
  }

  const handleTrackPointerMove = (event) => {
    if (!draggingRef.current || !canSeek) return
    seekFromClientX(event.clientX)
  }

  const handleTrackPointerUp = (event) => {
    if (!draggingRef.current) return
    draggingRef.current = false
    event.currentTarget.releasePointerCapture?.(event.pointerId)
  }

  const handleTrackKeyDown = (event) => {
    if (!canSeek) return
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      audio.seek(audio.currentTime + 5)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      audio.seek(audio.currentTime - 5)
    }
  }

  const enterInitial = prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }

  return (
    <section
      aria-label="Hero dedication and music player"
      className="relative flex min-h-[100dvh] w-full flex-col justify-between overflow-hidden px-5 py-8"
    >
      {/* Subtle Atmospheric Rose Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -left-8 h-44 w-44 rounded-full bg-accent/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-12 h-48 w-48 rounded-full bg-accent/10 blur-3xl"
      />

      {/* Top Dedication Header */}
      <motion.header
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 flex flex-col items-center pt-6 text-center"
        initial={enterInitial}
        transition={{ duration: 0.55, ease: 'easeOut' }}
      >
        {/* Floral Line-Art Laurel Ornament */}
        <div className="mb-4 flex items-center justify-center gap-3 text-accent/85">
          <LaurelBranch className="h-5 w-7 -scale-x-100" />
          <BlossomIcon className="h-5 w-5 text-accent" />
          <LaurelBranch className="h-5 w-7" />
        </div>

        {/* Fixed Hero Heading */}
        <h1 className="font-display text-[20px] leading-[28px] font-normal tracking-tight text-text">
          {content.hero.headingLine1}
          <br />
          <span className="italic">{content.hero.headingLine2}</span>
        </h1>

        {/* Recipient Name in Italic Playfair Display */}
        <div className="relative mt-2 mb-1">
          <p className="inline-block -rotate-1 font-display text-[52px] leading-[1.15] font-normal italic tracking-wide text-accent">
            {content.names.girlfriend}
          </p>
          <svg
            aria-hidden="true"
            className="mx-auto -mt-1.5 h-3 w-28 text-accent/40"
            fill="currentColor"
            viewBox="0 0 100 12"
          >
            <path d="M2 7C22 2 78 1 98 6C74 8 30 11 2 7Z" opacity="0.75" />
          </svg>
        </div>
      </motion.header>

      {/* Music Player Card */}
      <motion.div
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 my-8 w-full"
        initial={enterInitial}
        transition={{ duration: 0.55, delay: prefersReducedMotion ? 0 : 0.12, ease: 'easeOut' }}
      >
        {/* Micro-Header Labels */}
        <div className="mb-2.5 flex items-center justify-between px-1.5">
          <div className="flex items-center gap-1.5 text-accent">
            <MusicNoteIcon className="h-3.5 w-3.5" />
            <span className="font-ui text-[11px] leading-[14px] font-semibold uppercase tracking-[0.08em] text-text-muted">
              {content.hero.musicLabel}
            </span>
          </div>
          <div className="flex items-center gap-1 text-accent">
            <HeartIcon className="h-3 w-3" filled={false} />
            <span className="font-body text-[14px] leading-[22px] italic text-text-muted">
              {content.hero.musicHint}
            </span>
          </div>
        </div>

        {/* Player Card Surface */}
        <div className="relative rounded-3xl border border-border-soft bg-surface p-4 shadow-card">
          <div className="flex items-center gap-4">
            {/* Album Cover */}
            <div className="relative shrink-0">
              <div className="relative h-24 w-24 overflow-hidden rounded-2xl border border-accent/25 bg-surface-deep">
                <img
                  alt={content.music.coverAlt}
                  className="h-full w-full object-cover"
                  height={96}
                  src={content.music.cover}
                  width={96}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/50 via-transparent to-transparent"
                />
              </div>
              {/* Small Decorative Paperclip Accent */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-2 left-2.5 h-4 w-2.5 rounded-full bg-accent"
              />
            </div>

            {/* Track Info, Progress Bar & Single Play/Pause Button */}
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <h2 className="truncate font-display text-[20px] leading-[26px] font-normal text-text">
                    {content.music.title}
                  </h2>
                  <p className="mt-0.5 truncate font-body text-[14px] leading-[20px] text-text-muted">
                    {content.music.artist}
                  </p>
                </div>

                {/* Single Play/Pause Button */}
                <button
                  aria-label={
                    audio.isPlaying ? content.music.pauseAriaLabel : content.music.playAriaLabel
                  }
                  aria-pressed={audio.isPlaying}
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-transform duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface ${
                    audio.isAvailable
                      ? 'cursor-pointer bg-accent text-on-accent shadow-glow active:scale-95'
                      : 'cursor-not-allowed border border-border-muted bg-surface-raised text-text-muted opacity-60'
                  }`}
                  disabled={!audio.isAvailable}
                  onClick={audio.toggle}
                  type="button"
                >
                  {audio.isPlaying ? (
                    <PauseIcon className="h-5 w-5" />
                  ) : (
                    <PlayIcon className="ml-0.5 h-5 w-5" />
                  )}
                </button>
              </div>

              {/* Progress Bar */}
              <div className="mt-3.5">
                <div
                  aria-disabled={!canSeek}
                  aria-label={content.music.progressAriaLabel}
                  aria-valuemax={Math.round(audio.duration || 0)}
                  aria-valuemin={0}
                  aria-valuenow={Math.round(audio.currentTime || 0)}
                  className={`relative flex h-5 w-full touch-none items-center ${
                    canSeek ? 'cursor-pointer' : 'cursor-default'
                  }`}
                  onKeyDown={handleTrackKeyDown}
                  onPointerDown={handleTrackPointerDown}
                  onPointerMove={handleTrackPointerMove}
                  onPointerUp={handleTrackPointerUp}
                  ref={trackRef}
                  role="slider"
                  tabIndex={canSeek ? 0 : -1}
                >
                  <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-border-soft">
                    <div
                      className="h-full rounded-full bg-accent transition-[width] duration-150 ease-out"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                  {canSeek && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-text shadow-glow-soft"
                      style={{ left: `${progressPercent}%` }}
                    />
                  )}
                </div>

                {/* Timestamps or Quiet Missing-Audio Fallback */}
                {audio.isAvailable ? (
                  <div className="mt-0.5 flex items-center justify-between font-ui text-[11px] leading-[14px] font-medium tracking-[0.04em] text-text-muted">
                    <span>{formatTime(audio.currentTime)}</span>
                    <span>{audio.duration > 0 ? formatTime(audio.duration) : '--:--'}</span>
                  </div>
                ) : (
                  <p className="mt-0.5 font-body text-[12px] leading-[16px] italic text-text-muted">
                    {content.music.unavailableText}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Bottom Divider & Scroll-Down Hint (only allowed infinite loop in Hero) */}
      <motion.div
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 flex flex-col items-center pb-2 text-center"
        initial={enterInitial}
        transition={{ duration: 0.55, delay: prefersReducedMotion ? 0 : 0.2, ease: 'easeOut' }}
      >
        <div className="mb-5 flex items-center justify-center gap-3 text-accent/80">
          <span className="h-px w-14 bg-border-soft" />
          <HeartIcon className="h-3.5 w-3.5 text-accent" />
          <span className="h-px w-14 bg-border-soft" />
        </div>

        <span className="mb-2 font-ui text-[11px] leading-[14px] font-semibold uppercase tracking-[0.08em] text-text-muted">
          {content.hero.scrollHint}
        </span>

        <motion.div
          animate={prefersReducedMotion ? { y: 0 } : { y: [0, 5, 0] }}
          aria-hidden="true"
          className="flex h-7 w-7 items-center justify-center rounded-full border border-accent/30 bg-surface text-accent"
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }
          }
        >
          <ChevronDownIcon className="h-4 w-4" />
        </motion.div>
      </motion.div>
    </section>
  )
}
