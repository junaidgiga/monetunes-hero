import { useCallback, useState } from 'react'
import { SiteHeader } from '@/components/SiteHeader'
import { Toast } from '@/components/Toast'
import { Hero } from '@/components/hero/Hero'
import { SITE_URL } from '@/content'
import { track } from '@/lib/analytics'

const wait = (ms: number) => new Promise((resolve) => window.setTimeout(resolve, ms))

export default function App() {
  const [toast, setToast] = useState<string | null>(null)
  const dismissToast = useCallback(() => setToast(null), [])

  // In the real site these call runSearch() and open the existing demo-booking modal.
  // The standalone build just confirms the hand-off.
  const handleSearch = useCallback(async (query: string) => {
    await wait(900)
    setToast(`Scanning 200+ societies for “${query}”. On monetunes.com this hands off to the existing royalty search.`)
  }, [])

  const handleBookDemo = useCallback((ctaLocation: string) => {
    track('demoBookingClicked', { from: window.location.pathname, cta_location: ctaLocation })
    setToast('On monetunes.com this opens the demo-booking modal.')
  }, [])

  return (
    <>
      <a
        href="#main"
        className="focus-ring sr-only z-[70] rounded-sm bg-surface-2 px-4 py-2 text-sm focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <SiteHeader onBookDemo={handleBookDemo} />
      <main id="main">
        <Hero onSearch={handleSearch} onBookDemo={handleBookDemo} />
        <section className="border-t border-fg-primary/[0.08]">
          <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-14 text-sm text-fg-muted sm:flex-row sm:items-center sm:justify-between">
            <p>Hero section rebuild in React, TypeScript, Tailwind CSS and Framer Motion.</p>
            <a
              href={SITE_URL}
              className="focus-ring rounded-sm text-fg-secondary underline-offset-4 hover:text-fg-primary hover:underline"
            >
              See the full page on monetunes.com →
            </a>
          </div>
        </section>
      </main>
      <Toast message={toast} onDismiss={dismissToast} />
    </>
  )
}
