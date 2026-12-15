# Monetunes hero rebuild

A rebuild of the [monetunes.com](https://www.monetunes.com) homepage hero in the site's own stack: **React 18, TypeScript, Vite, Tailwind CSS and Framer Motion**.

**Live demo:** https://monetunes-hero-roan.vercel.app

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # typecheck + production build into dist/
npm run preview    # serve the production build
```

Node 18 or newer.

## Deploy

- **Vercel:** import the repo. Vercel detects Vite; no settings needed.
- **Netlify:** import the repo. `netlify.toml` already sets `npm run build` and `dist`.

The page sets `noindex` so a test deploy never competes with monetunes.com in search.

## Structure

```
src/
  components/
    SiteHeader.tsx          fixed header: transparent at the top, blurred once you scroll; Use Cases menu; mobile menu
    hero/
      Hero.tsx              layout, copy and entrance choreography
      RoyaltySearch.tsx     artist / Spotify link search with validation and loading state
      RoyaltyFlow.tsx       the animated "200+ societies into Monetunes" diagram
      SocietyMarquee.tsx    logo strip
    Toast.tsx               status messages for this standalone build
  content.ts                copy, links and logo sources in one place (ready to move to Contentful)
  lib/analytics.ts          Mixpanel wrapper using the live event names
  index.css                 the site's HSL design tokens
tailwind.config.ts          tokens exposed as Tailwind colours (bg-canvas, text-fg-primary, bg-accent-brand, ...)
```

## Decisions

**Matches the live hero.** Colours, type scale, spacing, the diagram's geometry and each wire's pulse timing were read from the live page, and the Tailwind tokens use the same names (`--bg-canvas`, `--fg-primary`, `--accent-brand`...). That makes the components a drop-in rather than a lookalike.

**Responsive, with two layout fixes over the live page.**
- At tablet widths (768 to 1023px) the live two-column split squeezes the headline onto four lines next to a small diagram. Here the hero stays single-column until 1024px, so the headline holds at two lines at every width from 375px up.
- On phones the live page hides the diagram. Here it sits under the search, scaled down, because it explains the product at a glance.
- The full nav needs about 1000px, so it appears from 1280px; below that it moves into the menu instead of wrapping.

**Motion is subtle and cheap.**
- Framer Motion handles the entrance: copy rises in sequence, wires draw out from the hub, then the pulses start.
- The headline is never faded in. It is the LCP element, and fading it would delay LCP. Only "owed" warms from white to brand red.
- Each wire's pulse is driven by a single motion value that positions an 8-segment tapered tail. The live version animates 16 stacked paths per wire (96 in total). Pulses also unmount when the hero scrolls out of view.
- The logo strip is plain CSS, a single transform animation on the compositor, and it pauses on hover.
- `prefers-reduced-motion` turns all of it off and shows the final state.

**Performance.**
- The live logo strip loads the original PNGs from Contentful: 566 KB for 12 logos. This build asks Contentful's Images API for WebP at display size (`?fm=webp&q=80&h=160`): 47 KB for the same 12 logos.
- A single variable Inter file replaces five static weights.
- React and Framer Motion are split into their own long-cached chunks.

**Accessibility.** Labelled search input with inline validation (`role="alert"`), a polite live region for status, visible focus rings, a skip link, Escape and outside-click to close menus, and a 16px input so iOS doesn't zoom on focus.

**Integration.** `Hero` takes `onSearch(query)` and `onBookDemo(ctaLocation)`, so it plugs into the existing `runSearch()` and demo-booking modal. Analytics events keep their live names and properties (`findMyRoyaltiesClicked`, `heroSearchSubmitted`, `demoBookingClicked`). Mixpanel only exists on the page after the visitor accepts cookies, so the consent setup is respected. In this standalone build, search and demo show a short toast instead.

## Next steps on the real site

- Lead the logo strip with the societies artists recognise (PRS, GEMA, SACEM, ASCAP, JASRAC). Today it shows the first 12 alphabetically (AACIMH to AMAR).
- Pre-render each route so its title, description and preview image are in the HTML that crawlers and link previews read. Right now every route serves the homepage tags.
