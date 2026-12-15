import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { type FormEvent, useId, useRef, useState } from 'react'
import { HERO_COPY } from '@/content'
import { track } from '@/lib/analytics'
import { cn } from '@/lib/cn'
import { EASE_OUT } from '@/lib/motion'

const isSpotifyLink = (value: string) => /open\.spotify\.com\/|^spotify:/i.test(value.trim())

interface RoyaltySearchProps {
  /** Called with the trimmed query. Plug the site's existing runSearch() in here. */
  onSearch: (query: string) => Promise<void> | void
  className?: string
}

export function RoyaltySearch({ onSearch, className }: RoyaltySearchProps) {
  const [value, setValue] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [pending, setPending] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const reduceMotion = useReducedMotion()
  const inputId = useId()
  const errorId = useId()
  const spotify = isSpotifyLink(value)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const query = value.trim()

    // Same events and properties the live hero sends.
    track('findMyRoyaltiesClicked', {
      cta_location: 'hero',
      search_type: query.includes('spotify.com') ? 'spotify_link' : 'artist_name',
    })

    if (query.length < 2) {
      setError('Enter an artist name or paste a Spotify link.')
      inputRef.current?.focus()
      return
    }

    setError(null)
    track('heroSearchSubmitted', { queryLength: query.length })
    setPending(true)
    try {
      await onSearch(query)
    } finally {
      setPending(false)
    }
  }

  return (
    <form role="search" noValidate onSubmit={handleSubmit} className={cn('w-full max-w-xl', className)}>
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <label htmlFor={inputId} className="sr-only">
            {HERO_COPY.searchLabel}
          </label>
          <svg
            className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-fg-secondary"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            ref={inputRef}
            id={inputId}
            type="text"
            value={value}
            onChange={(e) => {
              setValue(e.target.value)
              if (error) setError(null)
            }}
            placeholder={HERO_COPY.searchLabel}
            autoComplete="off"
            spellCheck={false}
            enterKeyHint="search"
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? errorId : undefined}
            className={cn(
              // 16px text stops iOS Safari zooming in on focus.
              'h-12 w-full rounded-sm border bg-surface-1 pl-11 text-base text-fg-primary placeholder:text-fg-secondary',
              'transition-colors duration-150 hover:border-fg-primary/25 focus:border-accent-brand focus:outline-none',
              spotify ? 'pr-28' : 'pr-4',
              error ? 'border-accent-brand' : 'border-fg-primary/[0.14]',
            )}
          />
          <AnimatePresence>
            {spotify && (
              <motion.span
                initial={reduceMotion ? false : { opacity: 0, x: 6 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 6 }}
                transition={{ duration: 0.2, ease: EASE_OUT }}
                className="pointer-events-none absolute right-3 top-1/2 flex -translate-y-1/2 items-center gap-1.5 rounded-sm bg-surface-3 px-2 py-1 text-[11px] font-medium text-fg-secondary"
              >
                <span className="size-1.5 rounded-full bg-[#1ED760]" aria-hidden="true" />
                Spotify link
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        <motion.button
          type="submit"
          disabled={pending}
          whileTap={reduceMotion ? undefined : { scale: 0.98 }}
          className={cn(
            'focus-ring inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-sm px-7 text-[14px] font-semibold',
            'bg-accent-brand text-accent-brand-fg transition-colors duration-150 hover:bg-accent-brand-press active:bg-accent-brand-press',
            'disabled:cursor-progress disabled:opacity-90 sm:min-w-[172px]',
          )}
        >
          {pending ? (
            <>
              <span
                className="size-3.5 animate-spin rounded-full border-2 border-white/40 border-t-white"
                aria-hidden="true"
              />
              Scanning…
            </>
          ) : (
            HERO_COPY.searchCta
          )}
        </motion.button>
      </div>

      <AnimatePresence initial={false}>
        {error && (
          <motion.p
            id={errorId}
            role="alert"
            initial={reduceMotion ? false : { opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            className="mt-2 text-sm text-[#FF6B7F]"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  )
}
