import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { content } from '../data/content'

function CloseIcon({ className = '' }) {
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
      <path d="M18 6L6 18M6 6l12 12" />
    </svg>
  )
}

function ChevronLeftIcon({ className = '' }) {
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
      <path d="M15 18l-6-6 6-6" />
    </svg>
  )
}

function ChevronRightIcon({ className = '' }) {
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
      <path d="M9 18l6-6-6-6" />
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

export default function Lightbox({ photos, activeIndex, onChangeIndex, onClose }) {
  const prefersReducedMotion = useReducedMotion()
  const closeBtnRef = useRef(null)
  const touchStartRef = useRef(null)
  const [failedSrcs, setFailedSrcs] = useState({})

  const total = photos.length
  const photo = photos[activeIndex]
  const hasMultiple = total > 1

  const goPrev = () => {
    if (!hasMultiple) return
    onChangeIndex((activeIndex - 1 + total) % total)
  }

  const goNext = () => {
    if (!hasMultiple) return
    onChangeIndex((activeIndex + 1) % total)
  }

  // Lock body scroll while open and always restore on close or unmount
  useEffect(() => {
    const prevHtmlOverflow = document.documentElement.style.overflow
    const prevBodyOverflow = document.body.style.overflow
    document.documentElement.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'

    closeBtnRef.current?.focus()

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow
      document.body.style.overflow = prevBodyOverflow
    }
  }, [])

  // Keyboard navigation: Escape closes, Left/Right arrows switch photos
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      } else if (event.key === 'ArrowLeft' && total > 1) {
        event.preventDefault()
        onChangeIndex((activeIndex - 1 + total) % total)
      } else if (event.key === 'ArrowRight' && total > 1) {
        event.preventDefault()
        onChangeIndex((activeIndex + 1) % total)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeIndex, total, onChangeIndex, onClose])

  // Preload adjacent (previous and next) images
  useEffect(() => {
    if (total <= 1) return
    const prevPhoto = photos[(activeIndex - 1 + total) % total]
    const nextPhoto = photos[(activeIndex + 1) % total]

    if (prevPhoto?.src) {
      const prevImg = new Image()
      prevImg.src = prevPhoto.src
    }
    if (nextPhoto?.src) {
      const nextImg = new Image()
      nextImg.src = nextPhoto.src
    }
  }, [activeIndex, photos, total])

  // Horizontal swipe gesture (single-touch only; ignores vertical scroll and pinch-zoom)
  const handleTouchStart = (event) => {
    if (event.touches.length !== 1) {
      touchStartRef.current = null
      return
    }
    const touch = event.touches[0]
    touchStartRef.current = { x: touch.clientX, y: touch.clientY }
  }

  const handleTouchMove = (event) => {
    if (event.touches.length > 1) {
      touchStartRef.current = null
    }
  }

  const handleTouchEnd = (event) => {
    const start = touchStartRef.current
    touchStartRef.current = null
    if (!start || event.changedTouches.length !== 1) return

    const end = event.changedTouches[0]
    const dx = end.clientX - start.x
    const dy = end.clientY - start.y

    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      if (dx < 0) {
        goNext()
      } else {
        goPrev()
      }
    }
  }

  if (!photo) return null

  const counterText = `${String(activeIndex + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`
  const isImageFailed = Boolean(failedSrcs[photo.src])

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) {
      onClose()
    }
  }

  return (
    <motion.div
      animate={{ opacity: 1 }}
      aria-label={content.gallerySection.dialogAriaLabel}
      aria-modal="true"
      className="fixed inset-0 z-50 flex h-[100dvh] w-full justify-center bg-bg/90 backdrop-blur-md"
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
      onClick={handleBackdropClick}
      role="dialog"
      transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: 'easeOut' }}
    >
      <div
        className="relative flex h-full w-full max-w-[480px] flex-col justify-between overflow-hidden px-4 py-5"
        onClick={handleBackdropClick}
      >
        {/* Subtle Ambient Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
        />

        {/* Top Header Bar: Position Indicator + Close Button */}
        <header
          className="relative z-20 flex w-full items-center justify-between pt-1"
          onClick={handleBackdropClick}
        >
          <span aria-hidden="true" className="h-10 w-10" />

          <p className="font-ui text-[14px] leading-[20px] font-semibold tracking-[0.06em] text-accent">
            {counterText}
          </p>

          <button
            aria-label={content.gallerySection.closeAriaLabel}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-accent/25 bg-surface text-accent shadow-card transition-transform duration-150 active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
            onClick={onClose}
            ref={closeBtnRef}
            type="button"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </header>

        {/* Center Photo Stage (native pinch-zoom preserved) */}
        <div
          className="relative z-10 my-auto flex w-full items-center justify-center py-4"
          onClick={handleBackdropClick}
          onTouchEnd={handleTouchEnd}
          onTouchMove={handleTouchMove}
          onTouchStart={handleTouchStart}
        >
          {hasMultiple && (
            <button
              aria-label={content.gallerySection.prevAriaLabel}
              className="absolute left-0 z-20 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-accent/30 bg-surface/90 text-accent shadow-card backdrop-blur-sm transition-transform duration-150 active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
              onClick={goPrev}
              type="button"
            >
              <ChevronLeftIcon className="h-6 w-6" />
            </button>
          )}

          <motion.figure
            animate={{ opacity: 1, scale: 1 }}
            className="relative mx-8 flex max-h-[76dvh] w-full max-w-[336px] flex-col rounded-lg border border-accent/15 bg-surface p-3 pb-4 shadow-card"
            initial={prefersReducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
            key={photo.id ?? activeIndex}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: 'easeOut' }}
          >
            {/* Delicate Translucent Tape Accent */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-3 left-1/2 h-5 w-20 -translate-x-1/2 rotate-1 rounded bg-text/15 backdrop-blur-sm"
            />

            <div className="relative flex w-full items-center justify-center overflow-hidden rounded bg-surface-deep">
              {isImageFailed ? (
                <div className="flex h-64 w-full flex-col items-center justify-center gap-2 px-4 text-center text-text-muted">
                  <PhotoFallbackIcon className="h-8 w-8 text-accent/60" />
                  <span className="font-body text-[14px] italic">
                    {content.gallerySection.imageUnavailableText}
                  </span>
                </div>
              ) : (
                <img
                  alt={photo.alt}
                  className="max-h-[58dvh] w-full object-contain"
                  height={photo.height}
                  onError={() =>
                    setFailedSrcs((prev) => ({
                      ...prev,
                      [photo.src]: true,
                    }))
                  }
                  src={photo.src}
                  style={{ touchAction: 'pinch-zoom pan-y' }}
                  width={photo.width}
                />
              )}
            </div>

            {(photo.caption || photo.dateLabel) && (
              <figcaption className="mt-3 px-1 text-center">
                {photo.caption && (
                  <p className="font-body text-[14px] leading-[22px] italic text-text">
                    {photo.caption}
                  </p>
                )}
                {photo.dateLabel && (
                  <p className="mt-1 font-ui text-[10px] leading-[14px] font-medium uppercase tracking-[0.06em] text-text-muted">
                    {photo.dateLabel}
                  </p>
                )}
              </figcaption>
            )}
          </motion.figure>

          {hasMultiple && (
            <button
              aria-label={content.gallerySection.nextAriaLabel}
              className="absolute right-0 z-20 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-accent/30 bg-surface/90 text-accent shadow-card backdrop-blur-sm transition-transform duration-150 active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
              onClick={goNext}
              type="button"
            >
              <ChevronRightIcon className="h-6 w-6" />
            </button>
          )}
        </div>

        {/* Bottom Balance Spacer */}
        <div aria-hidden="true" className="h-4 w-full" onClick={handleBackdropClick} />
      </div>
    </motion.div>
  )
}
