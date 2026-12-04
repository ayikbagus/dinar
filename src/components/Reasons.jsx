import { motion, useReducedMotion } from 'framer-motion'
import { content } from '../data/content'

function HeartIcon({ className = '' }) {
  return (
    <svg aria-hidden="true" className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  )
}

function StarIcon({ className = '' }) {
  return (
    <svg aria-hidden="true" className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2.5l2.82 5.72 6.31.92-4.57 4.45 1.08 6.29L12 16.9l-5.64 2.98 1.08-6.29-4.57-4.45 6.31-.92L12 2.5z" />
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

function HomeIcon({ className = '' }) {
  return (
    <svg aria-hidden="true" className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 3.2L3 10.6V20a1 1 0 0 0 1 1h5.5v-5.5h5V21H20a1 1 0 0 0 1-1v-9.4L12 3.2z" />
    </svg>
  )
}

export default function Reasons() {
  const prefersReducedMotion = useReducedMotion()
  const items = Array.isArray(content.reasons) ? content.reasons : []
  const initialProps = prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }

  return (
    <section
      aria-labelledby="reasons-heading"
      className="relative flex w-full flex-col px-5 py-12"
    >
      {/* Section Header */}
      <motion.header
        className="mb-8 flex flex-col items-center text-center"
        initial={initialProps}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        viewport={{ once: true, amount: 0.25 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        <h2
          className="font-display text-[26px] leading-[34px] font-normal tracking-tight text-text"
          id="reasons-heading"
        >
          {content.reasonsSection.heading}
        </h2>

        {/* Botanical Heart Divider */}
        <div className="mt-3 flex items-center justify-center gap-2.5 text-accent">
          <span className="h-px w-12 bg-accent/25" />
          <div className="flex items-center gap-1.5">
            <BlossomIcon className="h-4 w-4 text-accent/85" />
            <HeartIcon className="h-3.5 w-3.5 text-accent" />
            <BlossomIcon className="h-4 w-4 -scale-x-100 text-accent/85" />
          </div>
          <span className="h-px w-12 bg-accent/25" />
        </div>
      </motion.header>

      {/* Vertical Timeline List */}
      <div className="relative flex w-full flex-col">
        {/* Continuous Timeline Thread */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-6 bottom-10 left-6 w-px bg-accent/30"
        />

        <ol className="flex w-full flex-col space-y-6">
          {items.map((reason, index) => {
            const isLast = index === items.length - 1
            const displayNumber = reason.number || String(index + 1).padStart(2, '0')

            return (
              <motion.li
                className="relative flex items-start gap-4"
                initial={initialProps}
                key={displayNumber}
                transition={{
                  duration: 0.48,
                  delay: prefersReducedMotion ? 0 : Math.min(index * 0.06, 0.24),
                  ease: 'easeOut',
                }}
                viewport={{ once: true, amount: 0.2 }}
                whileInView={{ opacity: 1, y: 0 }}
              >
                {/* Numbered Circular Badge */}
                <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-accent/40 bg-surface shadow-card">
                  <span className="font-display text-[20px] leading-none font-normal text-accent">
                    {displayNumber}
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute -right-1 -bottom-1 flex h-5 w-5 items-center justify-center rounded-full border border-accent/25 bg-bg text-accent"
                  >
                    {isLast ? (
                      <StarIcon className="h-2.5 w-2.5" />
                    ) : (
                      <HeartIcon className="h-2.5 w-2.5" />
                    )}
                  </span>
                </div>

                {/* Reason Card */}
                <article className="relative min-w-0 flex-1 overflow-hidden rounded-[20px] border border-border-soft bg-surface p-4 shadow-card">
                  {isLast && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-6 -bottom-6 h-24 w-24 rounded-full bg-accent/10"
                    />
                  )}

                  <div className="mb-1.5 flex items-start justify-between gap-2">
                    <h3 className="min-w-0 font-display text-[20px] leading-[26px] font-normal tracking-tight text-text break-words">
                      {reason.title}
                    </h3>
                    {isLast ? (
                      <HomeIcon className="mt-1 h-4 w-4 shrink-0 text-accent" />
                    ) : (
                      <HeartIcon className="mt-1 h-4 w-4 shrink-0 text-accent" />
                    )}
                  </div>

                  <p className="font-body text-[14px] leading-[22px] text-text-muted break-words">
                    {reason.description}
                  </p>
                </article>
              </motion.li>
            )
          })}
        </ol>
      </div>

      {/* Subtle Bottom Hairline */}
      <div aria-hidden="true" className="mx-auto mt-10 h-px w-10 bg-accent/30" />
    </section>
  )
}
