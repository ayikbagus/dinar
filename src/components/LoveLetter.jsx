import { motion, useReducedMotion } from 'framer-motion'
import { content } from '../data/content'

function FlourishRule({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="1.2"
      viewBox="0 0 48 12"
    >
      <path d="M1 6 C14 6, 26 2, 47 6" />
      <path d="M28 5 C31 2.5, 35 2.5, 37 5" fill="currentColor" fillOpacity="0.2" />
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

function PressedSprig({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.4"
      viewBox="0 0 64 80"
    >
      <path d="M52 10 C42 26, 30 46, 18 70" />
      <path
        d="M44 22 C34 18, 28 24, 34 32 C38 30, 42 26, 44 22 Z"
        fill="currentColor"
        fillOpacity="0.16"
      />
      <path
        d="M35 38 C45 36, 50 43, 42 49 C38 46, 36 42, 35 38 Z"
        fill="currentColor"
        fillOpacity="0.16"
      />
      <path
        d="M27 52 C18 49, 14 55, 21 62 C24 59, 26 56, 27 52 Z"
        fill="currentColor"
        fillOpacity="0.16"
      />
    </svg>
  )
}

function LeafOrnament({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.4"
      viewBox="0 0 24 24"
    >
      <path d="M12 20C12 13 16 8 20 5C14 5 9 8 7 14C6 16.5 7 19 10 19.5" fill="currentColor" fillOpacity="0.2" />
      <path d="M4 20C7 17 11 13 15 9" />
    </svg>
  )
}

export default function LoveLetter() {
  const prefersReducedMotion = useReducedMotion()
  const paragraphs = Array.isArray(content.letter.paragraphs) ? content.letter.paragraphs : []

  const initialProps = prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }

  return (
    <section
      aria-labelledby="love-letter-heading"
      className="relative flex w-full flex-col px-5 py-12"
    >
      {/* Section Header */}
      <motion.header
        className="mb-6 flex flex-col items-center text-center"
        initial={initialProps}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        viewport={{ once: true, amount: 0.2 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        <h2
          className="font-display text-[26px] leading-[34px] font-normal tracking-tight text-text"
          id="love-letter-heading"
        >
          {content.letter.heading}
        </h2>

        {/* Heart & Botanical Flourish Divider */}
        <div className="mt-2.5 flex items-center justify-center gap-3 text-accent">
          <FlourishRule className="h-3 w-12 text-accent/60" />
          <HeartIcon className="h-4 w-4 text-accent" />
          <FlourishRule className="h-3 w-12 -scale-x-100 text-accent/60" />
        </div>
      </motion.header>

      {/* Physical Letter Card */}
      <motion.article
        className="relative z-10 w-full rounded-lg border border-border-soft bg-surface p-5 shadow-card sm:p-6"
        initial={initialProps}
        transition={{ duration: 0.55, delay: prefersReducedMotion ? 0 : 0.08, ease: 'easeOut' }}
        viewport={{ once: true, amount: 0.12 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        {/* Subtle Layered Paper Sheet Backings */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 translate-y-1 -rotate-1 rounded-lg border border-accent/10 bg-surface-deep/80"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20 translate-y-1.5 rotate-1 rounded-lg border border-accent/5 bg-surface-deep/60"
        />

        {/* Pressed Botanical Sprig Decoration (Top-Right) */}
        <PressedSprig className="pointer-events-none absolute top-2 right-2 h-20 w-16 text-accent/35" />

        {/* Inner Rose-Bordered Letter Sheet */}
        <div className="relative w-full rounded-lg border border-accent/15 bg-surface/95 p-4 sm:p-5">
          {/* Greeting */}
          <p className="mb-4 pr-10 font-display text-[24px] leading-[32px] font-normal italic tracking-wide text-text">
            {content.letter.greeting}
          </p>

          {/* Variable-Length Letter Paragraphs */}
          <div className="space-y-4 font-body text-[16px] leading-[27px] text-text break-words">
            {paragraphs.map((paragraph, index) => (
              <p
                className={
                  index === 0
                    ? 'first-letter:float-left first-letter:mr-1.5 first-letter:mt-0.5 first-letter:font-display first-letter:text-[28px] first-letter:leading-none first-letter:text-accent'
                    : ''
                }
                key={index}
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Sign-Off & Decorative Wax Seal Medallion */}
          <div className="mt-6 flex items-center justify-end gap-3 pt-2">
            <div className="text-right">
              <p className="font-ui text-[11px] leading-[14px] font-medium uppercase tracking-[0.06em] text-text-muted">
                {content.letter.signOffLabel}
              </p>
              <p className="font-display text-[20px] leading-[28px] font-normal italic text-text">
                {content.letter.signature}
              </p>
            </div>

            {/* Decorative Wax Seal (Non-Interactive) */}
            <div
              aria-hidden="true"
              className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent shadow-glow-soft"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent-deep">
                <HeartIcon className="h-4 w-4 text-accent" />
              </div>
              <span className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-tr from-transparent via-text/20 to-transparent" />
            </div>
          </div>
        </div>
      </motion.article>

      {/* Subtle Bottom Divider Ornament */}
      <div
        aria-hidden="true"
        className="mt-10 flex items-center justify-center gap-2.5 text-accent/60"
      >
        <span className="h-px w-8 bg-border-soft" />
        <LeafOrnament className="h-4 w-4 text-accent/70" />
        <span className="h-px w-8 bg-border-soft" />
      </div>
    </section>
  )
}
