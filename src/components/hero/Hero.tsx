import { motion, useReducedMotion, type Variants } from 'framer-motion'
import { HERO_COPY } from '@/content'
import { EASE_OUT } from '@/lib/motion'
import { RoyaltyFlow } from './RoyaltyFlow'
import { RoyaltySearch } from './RoyaltySearch'
import { SocietyMarquee } from './SocietyMarquee'

interface HeroProps {
  onSearch: (query: string) => Promise<void> | void
  onBookDemo: (ctaLocation: string) => void
}

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.12 } },
}

const rise: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE_OUT } },
}

export function Hero({ onSearch, onBookDemo }: HeroProps) {
  const reduceMotion = useReducedMotion()

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-canvas">
      <div className="relative z-10 flex min-h-[calc(100svh-80px)] flex-col md:min-h-[calc(100svh-96px)]">
        <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-6">
          <div className="flex flex-1 flex-col justify-center pb-12 pt-28 md:pt-32 lg:pb-10 lg:pt-36">
            {/* Single column up to lg: at tablet widths the live 2-column split squeezes the
                headline onto four lines, so the diagram moves under the copy instead. */}
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-12 xl:gap-16">
              <motion.div initial={reduceMotion ? false : 'hidden'} animate="show" variants={stagger}>
                {/* The H1 is the LCP element, so it is never faded in. Only "owed" warms up. */}
                <h1
                  id="hero-title"
                  className="max-w-2xl text-balance text-[2.625rem] font-extrabold leading-[0.98] tracking-tight text-fg-primary min-[375px]:text-5xl sm:text-6xl md:text-7xl lg:text-6xl xl:text-7xl"
                >
                  {HERO_COPY.titleLead}{' '}
                  <motion.span
                    className="text-accent-brand"
                    initial={reduceMotion ? false : { color: '#FAFAFA' }}
                    animate={{ color: '#D51A36' }}
                    transition={{ delay: 0.35, duration: 0.7, ease: EASE_OUT }}
                  >
                    {HERO_COPY.titleHighlight}
                  </motion.span>
                  .
                </h1>

                <motion.p
                  variants={rise}
                  className="mt-6 max-w-[48ch] text-base leading-relaxed text-fg-secondary md:mt-7 md:text-lg"
                >
                  {HERO_COPY.subtitle}
                </motion.p>

                <motion.div variants={rise} id="find-royalties" className="mt-8 md:mt-10">
                  <RoyaltySearch onSearch={onSearch} />
                </motion.div>

                <motion.div variants={rise} className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2">
                  <span className="text-sm text-fg-secondary">{HERO_COPY.demoPrompt}</span>
                  <button
                    type="button"
                    onClick={() => onBookDemo('hero')}
                    className="focus-ring inline-flex h-9 items-center justify-center whitespace-nowrap rounded-sm border border-fg-primary/[0.22] px-3.5 text-[13px] font-semibold text-fg-primary transition-colors duration-150 hover:border-fg-primary/[0.32] hover:bg-surface-3"
                  >
                    {HERO_COPY.demoCta}
                  </button>
                </motion.div>
              </motion.div>

              <RoyaltyFlow className="mx-auto block h-auto w-full max-w-[26rem] sm:max-w-lg md:max-w-xl lg:max-w-none" />
            </div>
          </div>

          <SocietyMarquee />
        </div>
      </div>
    </section>
  )
}
