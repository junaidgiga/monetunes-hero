/**
 * Copy, links and logo sources for the hero. Kept in one place so it can later be swapped for
 * Contentful entries without touching the components.
 */

export const SITE_URL = 'https://www.monetunes.com'
export const APP_URL = 'https://app.monetunes.com'

export const NAV_LINKS = [
  { label: 'Pricing', href: `${SITE_URL}/pricing` },
  { label: 'Partners', href: `${SITE_URL}/partners` },
  { label: 'How it works', href: `${SITE_URL}/how-it-works` },
] as const

export const BLOG_LINK = { label: 'Blog', href: `${SITE_URL}/blog` } as const
export const CALCULATOR_LINK = {
  label: 'Free Royalty Calculator',
  href: `${SITE_URL}/free-royalty-calculator`,
} as const

export const USE_CASES = [
  { label: 'Artists', href: `${SITE_URL}/for/artists` },
  { label: 'Songwriters', href: `${SITE_URL}/for/songwriters` },
  { label: 'Producers', href: `${SITE_URL}/for/producers` },
  { label: 'Record labels', href: `${SITE_URL}/for/record-labels` },
  { label: 'Management agencies', href: `${SITE_URL}/for/management-agencies` },
  { label: 'Booking agencies', href: `${SITE_URL}/for/booking-agencies` },
] as const

export const AUTH_LINKS = {
  signIn: `${APP_URL}/login`,
  signUp: `${APP_URL}/signup`,
} as const

export const HERO_COPY = {
  titleLead: 'Find royalties you’re',
  titleHighlight: 'owed',
  subtitle:
    'Monetunes scans 200+ collection societies to find black box royalties that belong to you. Keep 100% ownership.',
  searchLabel: 'Artist name or Spotify link',
  searchCta: 'Find my royalties',
  demoPrompt: 'Label, publisher or manager?',
  demoCta: 'Book a demo',
  societiesLabel: 'We reconcile across 200+ societies',
} as const

/**
 * The live strip's logos, served from the site's Contentful space. The Images API resizes and
 * re-encodes on the CDN, so we ask for WebP at display size instead of the original PNGs.
 */
const CTF = 'https://images.ctfassets.net/g85915qzar4g'
export const SOCIETY_LOGOS = [
  { name: 'AACIMH', src: `${CTF}/7snA9Om1Sap8WBI7i6hxtM/8a40c5a9fd026d389fbd02cfb516f040/AACIMH__1_.png` },
  { name: 'ABRAMUS', src: `${CTF}/15QMMneDEas5Suqp9vUDuL/886fb30c7458b22c3c071f2d1ec47b67/Abramus.png` },
  { name: 'ACAM', src: `${CTF}/aZAZX9FfJIVIQ7ckmsHqd/dba7ece7ae5a5246787473bc269f43ce/ACAM__1_.png` },
  { name: 'ACDAM', src: `${CTF}/23pNRiK0B4qP23cSEhVCXH/dd00e3dbdf8965bc6ee191507c2296ab/ACDAM__2_.png` },
  { name: 'ACUM', src: `${CTF}/1mVWdiZhPPzGGV3bhXubcK/61a8865b81d00157e6adf9fcb29b74cb/ACUM__1_.png` },
  { name: 'ADDAF', src: `${CTF}/7DdR5ScXhyYxWZ9pEQbrF0/e3f7c5c9e6d19646277eb54a70517126/ADDAF__1_.png` },
  { name: 'AEI Guatemala', src: `${CTF}/gqnEt7zRC49ucJNEicXgG/7c1eb79b80d6715dbd56cdff94966a08/AEI.png` },
  { name: 'AGADU', src: `${CTF}/319pAwEfWIQn8Sp2MTFoLS/bb897bb22972a4a48bf0bd1c7b6f1a6c/AGADU__2_.png` },
  { name: 'AKKA-LAA', src: `${CTF}/3uKFeU8rAInn7Z0ZPAyP7I/0a930525d582c610f0c5437d3910afec/AKKA-LAA.png` },
  { name: 'AKM', src: `${CTF}/3WiSQKjpKJudUnfjV8ulLY/370718b1da6e33518e3865a8d353c588/AKM.png` },
  { name: 'ALBAUTOR', src: `${CTF}/7I2RQrH8mlUHsSRysR2BhY/322d4ccc3761805823627bdd37376ab0/ALBAUTOR.png` },
  { name: 'AMAR', src: `${CTF}/7jIaFwlquRgC9UGP3UC6gJ/d7251edeb960e3398ae64231d5e2eced/amar_2.png` },
] as const

/** Contentful Images API: resize and convert on the CDN. */
export const ctfImage = (src: string, height: number) => `${src}?fm=webp&q=80&h=${height}`
