type EventProps = Record<string, string | number | boolean>

declare global {
  interface Window {
    mixpanel?: { track: (event: string, props?: EventProps) => void }
  }
}

/**
 * Thin wrapper around the site's existing Mixpanel tracking.
 *
 * Event names and properties match the live hero (findMyRoyaltiesClicked, heroSearchSubmitted,
 * demoBookingClicked), so dashboards keep working after a swap. Mixpanel only exists on the page
 * once the visitor accepts analytics cookies, so calling through `window.mixpanel` respects the
 * consent banner automatically. In development we log instead.
 */
export function track(event: string, props: EventProps = {}) {
  if (typeof window !== 'undefined' && window.mixpanel?.track) {
    window.mixpanel.track(event, props)
    return
  }
  if (import.meta.env.DEV) {
    console.debug('[track]', event, props)
  }
}
