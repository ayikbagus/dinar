import { useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { content } from '../data/content'
import Lightbox from './Lightbox'

function CameraIcon({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.6"
      viewBox="0 0 24 24"
    >
      <path d="M4 8a2 2 0 0 1 2-2h2.2l1.3-2h5l1.3 2H18a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8z" />
      <circle cx="12" cy="13" r="3.5" />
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

function BlossomStampIcon({ className = '' }) {
  return (
    <svg aria-hidden="true" className={className} fill="currentColor" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="2.2" />
      <ellipse cx="12" cy="6.5" rx="2.2" ry="3.2" opacity="0.85" />
      <ellipse cx="12" cy="17.5" rx="2.2" ry="3.2" opacity="0.85" />
      <ellipse cx="6.5" cy="12" rx="3.2" ry="2.2" opacity="0.85" />
      <ellipse cx="17.5" cy="12" rx="3.2" ry="2.2" opacity="0.85" />
    </svg>
  )
}

function SprigMiniIcon({ className = '' }) {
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
      <path d="M4 18C9 15 14 10 20 6" />
      <path d="M9 14C7 11 8 8 11 9C12 11 11 13 9 14Z" fill="currentColor" fillOpacity="0.25" />
      <path d="M14 10C15 7 18 6 19 9C17 11 15 11 14 10Z" fill="currentColor" fillOpacity="0.25" />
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

const CARD_TILTS = [
  '-rotate-1',
  'rotate-[1.5deg]',
  'rotate-[1.2deg]',
  '-rotate-[1.5deg]',
  '-rotate-[0.6deg]',
  'rotate-1',
  'rotate-1',
  '-rotate-1',
]

export default function Gallery() {
  const prefersReducedMotion = useReducedMotion()
  const photos = Array.isArray(content.gallery) ? content.gallery : []

  const [activeIndex, setActiveIndex] = useState(null)
  const [failedImages, setFailedImages] = useState({})
  const buttonRefs = useRef([])
  const openedFromIndexRef = useRef(null)

  const handleOpen = (index) => {
    openedFromIndexRef.current = index
    setActiveIndex(index)
  }

  const handleClose = () => {
    const returnIndex = openedFromIndexRef.current
    setActiveIndex(null)
    if (returnIndex !== null && returnIndex !== undefined) {
      window.requestAnimationFrame(() => {
        buttonRefs.current[returnIndex]?.focus()
      })
    }
  }

  const leftItems = []
  const rightItems = []
  photos.forEach((photo, index) => {
    if (index % 2 === 0) {
      leftItems.push({ photo, index })
    } else {
      rightItems.push({ photo, index })
    }
  })

  const initialProps = prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }

  const renderPolaroid = ({ photo, index }) => {
    const tiltClass = CARD_TILTS[index % CARD_TILTS.length]
    const hasFailed = Boolean(failedImages[photo.src])
    const aspectRatio =
      photo.width && photo.height ? `${photo.width} / ${photo.height}` : '4 / 5'

    const showWashiCenter = index === 0 || index === 7
    const showWashiRight = index === 5
    const showFloralStamp = index === 2
    const showPaperclip = index === 6

    return (
      <motion.div
        initial={initialProps}
        key={photo.id ?? index}
        transition={{
          duration: 0.45,
          delay: prefersReducedMotion ? 0 : Math.min((index % 4) * 0.05, 0.15),
          ease: 'easeOut',
        }}
        viewport={{ once: true, amount: 0.12 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        <button
          aria-label={`${content.gallerySection.openPhotoAriaPrefix} ${photo.caption || photo.alt}`}
          className={`relative block w-full cursor-pointer rounded border border-border-muted/60 bg-surface p-2 pb-3.5 text-left shadow-card transition-transform duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg ${tiltClass}`}
          onClick={() => handleOpen(index)}
          ref={(el) => {
            buttonRefs.current[index] = el
          }}
          type="button"
        >
          {/* Subtle Stitch Polaroid Stationery Accents */}
          {showWashiCenter && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2.5 left-1/2 z-10 h-3 w-10 -translate-x-1/2 -rotate-2 rounded-sm border border-accent/30 bg-accent/35"
            />
          )}
          {showWashiRight && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 right-3 z-10 h-3 w-9 rotate-3 rounded-sm border border-accent/30 bg-accent/35"
            />
          )}
          {showFloralStamp && (
            <BlossomStampIcon className="pointer-events-none absolute -top-2 -right-1.5 z-10 h-4 w-4 text-accent/80" />
          )}
          {showPaperclip && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 left-3 z-10 h-5 w-3.5 rounded-t-sm border-t border-r border-l border-accent/60"
            />
          )}

          {/* Explicit Aspect-Ratio Photo Well (Prevents Layout Shift) */}
          <div
            className="relative w-full overflow-hidden rounded bg-surface-deep"
            style={{ aspectRatio }}
          >
            {hasFailed ? (
              <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 px-2 text-center text-text-muted">
                <PhotoFallbackIcon className="h-6 w-6 text-accent/60" />
                <span className="font-body text-[11px] italic">
                  {content.gallerySection.imageUnavailableText}
                </span>
              </div>
            ) : (
              <>
                <img
                  alt={photo.alt}
                  className="h-full w-full object-cover"
                  height={photo.height}
                  loading="lazy"
                  onError={() =>
                    setFailedImages((prev) => ({
                      ...prev,
                      [photo.src]: true,
                    }))
                  }
                  src={photo.src}
                  width={photo.width}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface/55 via-transparent to-transparent"
                />
              </>
            )}
          </div>

          {/* Caption & Optional Date Label */}
          <div className="px-1 pt-2 text-center">
            {photo.caption && (
              <p className="font-body text-[12px] leading-[16px] italic text-text">
                {photo.caption}
              </p>
            )}
            {photo.dateLabel && (
              <span className="mt-0.5 block font-ui text-[9px] leading-[13px] font-medium uppercase tracking-[0.06em] text-text-muted/80">
                {photo.dateLabel}
              </span>
            )}
          </div>
        </button>
      </motion.div>
    )
  }

  return (
    <section
      aria-labelledby="gallery-heading"
      className="relative flex w-full flex-col px-5 py-12"
    >
      {/* Section Header */}
      <motion.header
        className="mb-6 flex flex-col items-center text-center"
        initial={initialProps}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        viewport={{ once: true, amount: 0.25 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center justify-center gap-2">
          <h2
            className="font-display text-[26px] leading-[34px] font-normal italic tracking-tight text-text"
            id="gallery-heading"
          >
            {content.gallerySection.heading}
          </h2>
          <CameraIcon className="h-5 w-5 text-accent" />
        </div>

        <div className="mt-2 flex items-center justify-center gap-2">
          <SprigMiniIcon className="h-4 w-4 text-accent/80" />
          <p className="font-body text-[14px] leading-[22px] italic text-text-muted">
            {content.gallerySection.subheading}
          </p>
          <HeartIcon className="h-3.5 w-3.5 text-accent" />
        </div>

        <div aria-hidden="true" className="mt-3 h-px w-24 rounded-full bg-border-muted" />
      </motion.header>

      {/* 2-Column Staggered Masonry Polaroid Grid */}
      <div className="grid grid-cols-2 items-start gap-3.5">
        <div className="flex flex-col gap-4">{leftItems.map(renderPolaroid)}</div>
        <div className="mt-3 flex flex-col gap-4">{rightItems.map(renderPolaroid)}</div>
      </div>

      {/* Fullscreen Lightbox Overlay */}
      {activeIndex !== null && (
        <Lightbox
          activeIndex={activeIndex}
          onChangeIndex={setActiveIndex}
          onClose={handleClose}
          photos={photos}
        />
      )}
    </section>
  )
}
