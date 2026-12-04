import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { content } from '../data/content'

const MAX_YES_SCALE = 1.6
const YES_SCALE_STEP = 0.12
const YES_CLEARANCE_MARGIN = 16
const POINTER_AVOID_RADIUS = 30
const VIEWPORT_SAFE_PAD_X = 16
const VIEWPORT_SAFE_PAD_Y = 20
const SAMPLE_ATTEMPTS = 40

const LABEL_CYCLE = [
  content.proposal.noInitialLabel,
  ...(Array.isArray(content.proposal.noTaunts) ? content.proposal.noTaunts : []),
]

function HeartIcon({ className = '' }) {
  return (
    <svg aria-hidden="true" className={className} fill="currentColor" viewBox="0 0 24 24">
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
        fillOpacity="0.22"
      />
      <path
        d="M12 14C8.5 12 5.5 13 4 15.5C6.5 17 9.5 16.5 12 14Z"
        fill="currentColor"
        fillOpacity="0.18"
      />
      <path
        d="M12 14C15.5 12 18.5 13 20 15.5C17.5 17 14.5 16.5 12 14Z"
        fill="currentColor"
        fillOpacity="0.18"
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
        fillOpacity="0.18"
      />
      <path d="M4 20C7 17 11 13 15 9" />
    </svg>
  )
}

function rectsOverlap(a, b) {
  return !(
    a.right <= b.left ||
    a.left >= b.right ||
    a.bottom <= b.top ||
    a.top >= b.bottom
  )
}

function pointInsideRect(point, rect, radius = 0) {
  if (!point) return false
  return (
    point.x >= rect.left - radius &&
    point.x <= rect.right + radius &&
    point.y >= rect.top - radius &&
    point.y <= rect.bottom + radius
  )
}

function getSafeViewportBounds() {
  const vv = window.visualViewport
  const vpLeft = (vv ? vv.offsetLeft : 0) + VIEWPORT_SAFE_PAD_X
  const vpTop = (vv ? vv.offsetTop : 0) + VIEWPORT_SAFE_PAD_Y
  const vpWidth = vv ? vv.width : window.innerWidth
  const vpHeight = vv ? vv.height : window.innerHeight
  return {
    left: vpLeft,
    top: vpTop,
    right: vpLeft + vpWidth - VIEWPORT_SAFE_PAD_X * 2,
    bottom: vpTop + vpHeight - VIEWPORT_SAFE_PAD_Y * 2,
  }
}

export default function Proposal({ onYes }) {
  const prefersReducedMotion = useReducedMotion()
  const arenaRef = useRef(null)
  const yesBtnRef = useRef(null)
  const noBtnRef = useRef(null)

  const [dodgeCount, setDodgeCount] = useState(0)
  const [noPos, setNoPos] = useState({ x: 0, y: 0, ready: false })
  const [yesAccepted, setYesAccepted] = useState(false)

  const dodgeCountRef = useRef(0)
  const noPosRef = useRef({ x: 0, y: 0, ready: false })
  const lastDodgeTsRef = useRef(0)
  const yesFiredRef = useRef(false)

  const currentNoLabel = LABEL_CYCLE[dodgeCount % LABEL_CYCLE.length]
  const yesScale = Math.min(MAX_YES_SCALE, Number((1 + dodgeCount * YES_SCALE_STEP).toFixed(2)))

  // Compute safe arena-local coordinates intersected with visible viewport when in view
  const computeValidBounds = useCallback((btnWidth, btnHeight) => {
    const arenaEl = arenaRef.current
    if (!arenaEl) return null

    const arenaRect = arenaEl.getBoundingClientRect()
    const safeVp = getSafeViewportBounds()

    const arenaMinX = 4
    const arenaMaxX = Math.max(arenaMinX, arenaRect.width - btnWidth - 4)
    const arenaMinY = 4
    const arenaMaxY = Math.max(arenaMinY, arenaRect.height - btnHeight - 4)

    const inViewportY =
      arenaRect.bottom - btnHeight - 8 > safeVp.top &&
      arenaRect.top + btnHeight + 8 < safeVp.bottom

    const allowedLeft = Math.max(arenaRect.left + 4, safeVp.left)
    const allowedRight = Math.min(arenaRect.right - 4, safeVp.right)
    const minX = Math.max(arenaMinX, allowedLeft - arenaRect.left)
    const maxX = Math.max(minX, Math.min(arenaMaxX, allowedRight - arenaRect.left - btnWidth))

    if (!inViewportY) {
      return { arenaRect, minX, maxX, minY: arenaMinY, maxY: arenaMaxY }
    }

    const allowedTop = Math.max(arenaRect.top + 4, safeVp.top)
    const allowedBottom = Math.min(arenaRect.bottom - 4, safeVp.bottom)
    const minY = Math.max(arenaMinY, allowedTop - arenaRect.top)
    const maxY = Math.max(minY, Math.min(arenaMaxY, allowedBottom - arenaRect.top - btnHeight))

    return { arenaRect, minX, maxX, minY, maxY }
  }, [])

  // Compute Yes button's bounding rect scaled to `targetYesScale` plus clearance margin
  const getYesProtectedRect = useCallback((currentScale, targetScale) => {
    const yesEl = yesBtnRef.current
    if (!yesEl) return null

    const rect = yesEl.getBoundingClientRect()
    const ratio = currentScale > 0 ? targetScale / currentScale : 1
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const halfW = (rect.width * ratio) / 2 + YES_CLEARANCE_MARGIN
    const halfH = (rect.height * ratio) / 2 + YES_CLEARANCE_MARGIN

    return {
      left: cx - halfW,
      right: cx + halfW,
      top: cy - halfH,
      bottom: cy + halfH,
      cx,
      cy,
    }
  }, [])

  // Sample candidates and choose a valid position (or farthest valid candidate from Yes)
  const pickNextPosition = useCallback(
    ({ btnWidth, btnHeight, currentScale, targetScale, pointerPoint, requireMove }) => {
      const bounds = computeValidBounds(btnWidth, btnHeight)
      if (!bounds) return null

      const { arenaRect, minX, maxX, minY, maxY } = bounds
      const yesRect = getYesProtectedRect(currentScale, targetScale)
      const prev = noPosRef.current
      const minMoveDist = requireMove
        ? Math.min(68, Math.max(36, Math.min(arenaRect.width, arenaRect.height) * 0.25))
        : 0

      const buildCandidate = (x, y) => {
        const clampedX = Math.max(minX, Math.min(maxX, x))
        const clampedY = Math.max(minY, Math.min(maxY, y))
        const screenRect = {
          left: arenaRect.left + clampedX,
          top: arenaRect.top + clampedY,
          right: arenaRect.left + clampedX + btnWidth,
          bottom: arenaRect.top + clampedY + btnHeight,
        }
        const overlapsYes = yesRect ? rectsOverlap(screenRect, yesRect) : false
        const hitsPointer = pointInsideRect(pointerPoint, screenRect, POINTER_AVOID_RADIUS)
        const moveDist = prev.ready
          ? Math.hypot(clampedX - prev.x, clampedY - prev.y)
          : Number.POSITIVE_INFINITY
        const distFromYes = yesRect
          ? Math.hypot(
              screenRect.left + btnWidth / 2 - yesRect.cx,
              screenRect.top + btnHeight / 2 - yesRect.cy
            )
          : 0

        return {
          x: clampedX,
          y: clampedY,
          overlapsYes,
          hitsPointer,
          moveDist,
          distFromYes,
        }
      }

      const spanX = Math.max(0, maxX - minX)
      const spanY = Math.max(0, maxY - minY)
      const sampled = []

      // 1. Sample random candidates
      for (let i = 0; i < SAMPLE_ATTEMPTS; i++) {
        const rx = minX + Math.random() * spanX
        const ry = minY + Math.random() * spanY
        const cand = buildCandidate(rx, ry)
        if (!cand.overlapsYes && !cand.hitsPointer && cand.moveDist >= minMoveDist) {
          return { x: cand.x, y: cand.y }
        }
        sampled.push(cand)
      }

      // 2. Deterministic corner/edge fallback grid so we always have reliable escape options
      const gridXs = [minX, minX + spanX * 0.5, maxX]
      const gridYs = [minY, minY + spanY * 0.5, maxY]
      for (const gx of gridXs) {
        for (const gy of gridYs) {
          sampled.push(buildCandidate(gx, gy))
        }
      }

      // Prefer valid non-overlapping + non-pointer candidates farthest from Yes
      const validStrict = sampled.filter((c) => !c.overlapsYes && !c.hitsPointer)
      if (validStrict.length > 0) {
        validStrict.sort((a, b) => b.distFromYes - a.distFromYes)
        return { x: validStrict[0].x, y: validStrict[0].y }
      }

      // Next fallback: non-overlapping with Yes, farthest from Yes
      const validNoOverlap = sampled.filter((c) => !c.overlapsYes)
      if (validNoOverlap.length > 0) {
        validNoOverlap.sort((a, b) => b.distFromYes - a.distFromYes)
        return { x: validNoOverlap[0].x, y: validNoOverlap[0].y }
      }

      // Absolute last resort: farthest in-bounds spot from Yes
      sampled.sort((a, b) => b.distFromYes - a.distFromYes)
      return { x: sampled[0].x, y: sampled[0].y }
    },
    [computeValidBounds, getYesProtectedRect]
  )

  // Place "No" cleanly centered below "Yes" inside the arena on initial mount
  const placeInitialNo = useCallback(() => {
    const arenaEl = arenaRef.current
    const yesEl = yesBtnRef.current
    const noEl = noBtnRef.current
    if (!arenaEl || !yesEl || !noEl) return

    const arenaRect = arenaEl.getBoundingClientRect()
    const yesRect = yesEl.getBoundingClientRect()
    const noRect = noEl.getBoundingClientRect()

    const maxX = Math.max(4, arenaRect.width - noRect.width - 4)
    const maxY = Math.max(4, arenaRect.height - noRect.height - 4)
    const idealX = (arenaRect.width - noRect.width) / 2
    const idealY = yesRect.bottom - arenaRect.top + 22

    const x = Math.max(4, Math.min(maxX, idealX))
    const y = Math.max(4, Math.min(maxY, idealY))

    const next = { x, y, ready: true }
    noPosRef.current = next
    setNoPos(next)
  }, [])

  // Validate current "No" position against actual rendered width/height (e.g., after label change or resize)
  const revalidatePosition = useCallback(() => {
    const noEl = noBtnRef.current
    const arenaEl = arenaRef.current
    if (!noEl || !arenaEl) return

    if (!noPosRef.current.ready) {
      placeInitialNo()
      return
    }

    const noRect = noEl.getBoundingClientRect()
    const bounds = computeValidBounds(noRect.width, noRect.height)
    if (!bounds) return

    const curScale = Math.min(
      MAX_YES_SCALE,
      Number((1 + dodgeCountRef.current * YES_SCALE_STEP).toFixed(2))
    )
    const yesRect = getYesProtectedRect(curScale, curScale)

    const { arenaRect, minX, maxX, minY, maxY } = bounds
    const curX = noPosRef.current.x
    const curY = noPosRef.current.y
    const outOfBounds = curX < minX || curX > maxX || curY < minY || curY > maxY
    const curScreenRect = {
      left: arenaRect.left + curX,
      top: arenaRect.top + curY,
      right: arenaRect.left + curX + noRect.width,
      bottom: arenaRect.top + curY + noRect.height,
    }
    const overlapsYes = yesRect ? rectsOverlap(curScreenRect, yesRect) : false

    if (outOfBounds || overlapsYes) {
      const fixed = pickNextPosition({
        btnWidth: noRect.width,
        btnHeight: noRect.height,
        currentScale: curScale,
        targetScale: curScale,
        pointerPoint: null,
        requireMove: false,
      })
      if (fixed) {
        const next = { x: fixed.x, y: fixed.y, ready: true }
        noPosRef.current = next
        setNoPos(next)
      }
    }
  }, [computeValidBounds, getYesProtectedRect, pickNextPosition, placeInitialNo])

  // Initial placement and post-dodge width validation
  useLayoutEffect(() => {
    if (dodgeCount === 0 && !noPosRef.current.ready) {
      placeInitialNo()
    } else {
      revalidatePosition()
    }
  }, [dodgeCount, placeInitialNo, revalidatePosition])

  // Recompute bounds on viewport resize / orientation change
  useEffect(() => {
    const handleViewportChange = () => {
      if (dodgeCountRef.current === 0) {
        placeInitialNo()
      } else {
        revalidatePosition()
      }
    }

    window.addEventListener('resize', handleViewportChange)
    window.addEventListener('orientationchange', handleViewportChange)
    window.visualViewport?.addEventListener('resize', handleViewportChange)

    return () => {
      window.removeEventListener('resize', handleViewportChange)
      window.removeEventListener('orientationchange', handleViewportChange)
      window.visualViewport?.removeEventListener('resize', handleViewportChange)
    }
  }, [placeInitialNo, revalidatePosition])

  const triggerDodge = useCallback(
    (pointerPoint) => {
      const now = performance.now()
      if (now - lastDodgeTsRef.current < 110) return
      lastDodgeTsRef.current = now

      const nextCount = dodgeCountRef.current + 1
      const currentScale = Math.min(
        MAX_YES_SCALE,
        Number((1 + dodgeCountRef.current * YES_SCALE_STEP).toFixed(2))
      )
      const targetScale = Math.min(
        MAX_YES_SCALE,
        Number((1 + nextCount * YES_SCALE_STEP).toFixed(2))
      )

      const noEl = noBtnRef.current
      const noRect = noEl?.getBoundingClientRect()
      const nextLabel = LABEL_CYCLE[nextCount % LABEL_CYCLE.length]
      // Estimate next button width conservatively before text re-renders
      const estWidth = Math.max(noRect?.width || 80, nextLabel.length * 8.2 + 34)
      const estHeight = Math.max(noRect?.height || 42, 42)

      const chosen = pickNextPosition({
        btnWidth: estWidth,
        btnHeight: estHeight,
        currentScale,
        targetScale,
        pointerPoint,
        requireMove: true,
      })

      dodgeCountRef.current = nextCount
      if (chosen) {
        const nextPos = { x: chosen.x, y: chosen.y, ready: true }
        noPosRef.current = nextPos
        setNoPos(nextPos)
      }
      setDodgeCount(nextCount)
    },
    [pickNextPosition]
  )

  // Non-passive native touchstart listener so preventDefault() never warns in console
  useEffect(() => {
    const noEl = noBtnRef.current
    if (!noEl) return

    const handleNativeTouchStart = (event) => {
      event.preventDefault()
      event.stopPropagation()
      const touch = event.touches?.[0]
      triggerDodge(touch ? { x: touch.clientX, y: touch.clientY } : null)
    }

    noEl.addEventListener('touchstart', handleNativeTouchStart, { passive: false })
    return () => {
      noEl.removeEventListener('touchstart', handleNativeTouchStart)
    }
  }, [triggerDodge])

  const handleNoPointerDown = (event) => {
    event.preventDefault()
    event.stopPropagation()
    triggerDodge({ x: event.clientX, y: event.clientY })
  }

  const handleNoClick = (event) => {
    event.preventDefault()
    event.stopPropagation()
    triggerDodge(null)
  }

  const handleNoKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      event.stopPropagation()
      triggerDodge(null)
    }
  }

  const handleYesClick = () => {
    if (yesFiredRef.current) return
    yesFiredRef.current = true
    setYesAccepted(true)
    onYes?.()
  }

  const enterInitial = prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }

  return (
    <section
      aria-labelledby="proposal-heading"
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden px-5 py-12"
    >
      {/* Subtle Ambient Rose Glows (Static — No Infinite Loops) */}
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

      {/* Static Decorative Botanical & Heart Accents */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <HeartIcon className="absolute top-10 left-6 h-4 w-4 text-accent/40" />
        <BlossomIcon className="absolute top-24 right-7 h-5 w-5 -rotate-12 text-accent/35" />
        <LeafIcon className="absolute bottom-24 left-7 h-5 w-5 rotate-12 text-accent/30" />
        <HeartIcon className="absolute right-8 bottom-16 h-3.5 w-3.5 rotate-12 text-accent/35" />
      </div>

      {/* Main Proposal Card */}
      <motion.div
        className="relative z-10 flex w-full flex-col items-center rounded-lg border border-accent/25 bg-surface/85 p-5 text-center shadow-card backdrop-blur-md sm:p-6"
        initial={enterInitial}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        viewport={{ once: true, amount: 0.15 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        {/* Botanical Flourish Divider */}
        <div className="mb-3 flex items-center justify-center gap-2.5 text-accent">
          <span className="h-px w-8 bg-accent/40" />
          <BlossomIcon className="h-4 w-4" />
          <span className="h-px w-8 bg-accent/40" />
        </div>

        {/* Climax Question Heading */}
        <h2
          className="font-display text-[26px] leading-[34px] font-normal tracking-tight text-text"
          id="proposal-heading"
        >
          {content.proposal.headingLine1}
          <span className="mt-1 block font-display text-[32px] leading-[40px] font-normal italic text-accent drop-shadow-sm">
            {content.proposal.headingHighlight}
          </span>
        </h2>

        {/* Decorative Underline Accent */}
        <div
          aria-hidden="true"
          className="mt-2 mb-4 h-0.5 w-20 bg-gradient-to-r from-transparent via-accent to-transparent"
        />

        {/* Poetic Subheading */}
        <p className="max-w-xs font-body text-[16px] leading-[26px] italic text-text">
          {content.proposal.subheading}
        </p>

        {/* Generous Playful Arena (Transform-only movement — never shifts layout) */}
        <div
          className="relative mt-6 flex h-72 w-full items-center justify-center"
          ref={arenaRef}
        >
          {/* Yes Button: Grows on each No dodge (max 1.6x), always clickable */}
          <motion.button
            animate={{ scale: yesScale }}
            aria-label={content.proposal.yesAriaLabel}
            className="relative z-10 inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 font-ui text-[14px] leading-[20px] font-semibold tracking-[0.06em] text-on-accent shadow-glow transition-shadow duration-200 active:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface disabled:cursor-default"
            disabled={yesAccepted}
            onClick={handleYesClick}
            ref={yesBtnRef}
            transition={{ duration: prefersReducedMotion ? 0 : 0.25, ease: 'easeOut' }}
            type="button"
          >
            <HeartIcon className="h-4 w-4 shrink-0 text-on-accent" />
            <span>{content.proposal.yesLabel}</span>
          </motion.button>

          {/* Runaway No Button: Moves strictly via transform, never completes a click */}
          <button
            aria-describedby="proposal-no-description"
            aria-label={`${currentNoLabel}. ${content.proposal.noAriaDescription}`}
            className="absolute top-0 left-0 z-20 inline-flex min-h-[42px] cursor-pointer items-center justify-center rounded-full border border-accent/35 bg-bg/85 px-4 py-2 font-ui text-[12px] leading-[16px] font-semibold tracking-[0.06em] whitespace-nowrap text-text shadow-card touch-none select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            onClick={handleNoClick}
            onContextMenu={(event) => event.preventDefault()}
            onKeyDown={handleNoKeyDown}
            onPointerDown={handleNoPointerDown}
            ref={noBtnRef}
            style={{
              opacity: noPos.ready ? 1 : 0,
              transform: `translate3d(${noPos.x}px, ${noPos.y}px, 0)`,
              transition: prefersReducedMotion
                ? 'none'
                : 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            type="button"
          >
            {currentNoLabel}
          </button>

          {/* Accessible description & polite live announcements for taunt changes */}
          <span className="sr-only" id="proposal-no-description">
            {content.proposal.noAriaDescription}
          </span>
          <span aria-live="polite" className="sr-only">
            {dodgeCount > 0 ? currentNoLabel : ''}
          </span>
        </div>
      </motion.div>

      {/* Bottom Watermark Inscription */}
      <motion.div
        className="relative z-10 mt-8 flex flex-col items-center justify-center text-center"
        initial={enterInitial}
        transition={{ duration: 0.5, delay: prefersReducedMotion ? 0 : 0.1, ease: 'easeOut' }}
        viewport={{ once: true, amount: 0.25 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        <div className="mb-1.5 flex items-center justify-center gap-2 opacity-75">
          <span className="h-px w-6 bg-border-muted" />
          <HeartIcon className="h-3 w-3 text-accent" />
          <span className="h-px w-6 bg-border-muted" />
        </div>
        <p className="font-body text-[14px] leading-[22px] italic text-text-muted">
          {content.proposal.footerText}
        </p>
      </motion.div>
    </section>
  )
}
