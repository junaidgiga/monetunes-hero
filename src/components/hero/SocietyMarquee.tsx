import { HERO_COPY, SOCIETY_LOGOS, ctfImage } from '@/content'

/**
 * Infinite logo strip. Pure CSS (one transform animation on the compositor), so it costs nothing
 * on the main thread. Hover pauses it; prefers-reduced-motion stops it.
 */
export function SocietyMarquee() {
  return (
    <div className="shrink-0 overflow-hidden border-t border-fg-primary/[0.08] pb-10 pt-7 md:pb-16">
      <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.2em] text-fg-secondary">
        {HERO_COPY.societiesLabel}
      </p>
      <div className="group relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-canvas to-transparent md:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-canvas to-transparent md:w-32" />
        <div className="flex w-max animate-marquee items-center will-change-transform group-hover:[animation-play-state:paused] motion-reduce:animate-none">
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex items-center" aria-hidden={copy === 1 ? true : undefined}>
              {SOCIETY_LOGOS.map((logo) => (
                <li
                  key={logo.name}
                  className="flex h-14 w-[132px] shrink-0 items-center justify-center px-3 md:h-20 md:w-[178px]"
                >
                  <img
                    src={ctfImage(logo.src, 160)}
                    alt={copy === 0 ? `${logo.name} logo` : ''}
                    width={80}
                    height={80}
                    loading="lazy"
                    decoding="async"
                    className="max-h-full max-w-full object-contain opacity-60 brightness-0 invert transition-opacity duration-200 hover:opacity-100"
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  )
}
