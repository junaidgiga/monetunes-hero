import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useId, useRef, useState } from 'react'
import wordmark from '@/assets/wordmark.webp'
import { AUTH_LINKS, BLOG_LINK, CALCULATOR_LINK, NAV_LINKS, SITE_URL, USE_CASES } from '@/content'
import { cn } from '@/lib/cn'
import { EASE_OUT } from '@/lib/motion'

const navLink =
  'focus-ring whitespace-nowrap rounded-sm px-2.5 py-1.5 text-[13px] font-medium text-fg-secondary transition-colors duration-150 hover:text-fg-primary'

export function SiteHeader({ onBookDemo }: { onBookDemo: (ctaLocation: string) => void }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock page scroll and listen for Escape while the mobile menu is open.
  useEffect(() => {
    if (!menuOpen) return
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = overflow
      window.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300',
          scrolled || menuOpen
            ? 'border-fg-primary/[0.08] bg-canvas/80 backdrop-blur-md'
            : 'border-transparent bg-transparent',
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-6">
          <a href={SITE_URL} className="focus-ring -ml-1 shrink-0 rounded-sm p-1" aria-label="Monetunes home">
            <img src={wordmark} alt="" width={150} height={28} className="h-7 w-auto" />
          </a>

          {/* The full nav needs ~1000px; below xl it lives in the menu so nothing wraps. */}
          <nav aria-label="Main" className="hidden items-center gap-1 xl:flex">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className={navLink}>
                {link.label}
              </a>
            ))}
            <UseCasesMenu />
            <a href={BLOG_LINK.href} className={navLink}>
              {BLOG_LINK.label}
            </a>
            <a
              href={CALCULATOR_LINK.href}
              className="focus-ring ml-1 whitespace-nowrap rounded-sm border border-accent-brand/40 px-2.5 py-1 text-[13px] font-medium text-accent-brand transition-colors duration-150 hover:border-accent-brand/70 hover:bg-accent-brand/10"
            >
              {CALCULATOR_LINK.label}
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onBookDemo('header')}
              className="focus-ring hidden h-9 items-center whitespace-nowrap rounded-sm bg-accent-brand px-3.5 text-[13px] font-semibold text-accent-brand-fg transition-colors duration-150 hover:bg-accent-brand-press md:inline-flex"
            >
              Book a demo
            </button>
            <span className="mx-1 hidden h-5 w-px bg-fg-primary/10 xl:block" aria-hidden="true" />
            <a href={AUTH_LINKS.signIn} className={cn(navLink, 'hidden xl:inline-flex')}>
              Sign in
            </a>
            <a
              href={AUTH_LINKS.signUp}
              className="focus-ring inline-flex h-9 items-center whitespace-nowrap rounded-sm border border-fg-primary/[0.22] px-3.5 text-[13px] font-semibold text-fg-primary transition-colors duration-150 hover:bg-surface-3 xl:border-transparent xl:px-2.5 xl:font-medium xl:text-fg-secondary xl:hover:bg-transparent xl:hover:text-fg-primary"
            >
              Sign up
            </a>
            <MenuToggle open={menuOpen} onToggle={() => setMenuOpen((v) => !v)} />
          </div>
        </div>
      </header>

      {/* Rendered outside <header>: its backdrop-filter would otherwise become the containing
        block for this fixed panel and squash it to the header's 64px. */}
      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onBookDemo={() => {
          setMenuOpen(false)
          onBookDemo('mobile_menu')
        }}
      />
    </>
  )
}

function UseCasesMenu() {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const panelId = useId()
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (!open) return
    const onPointer = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className={cn(navLink, 'inline-flex items-center gap-1', open && 'text-fg-primary')}
      >
        Use Cases
        <svg
          viewBox="0 0 16 16"
          className={cn('size-3.5 transition-transform duration-200', open && 'rotate-180')}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
        >
          <path d="m4 6 4 4 4-4" />
        </svg>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id={panelId}
            initial={reduceMotion ? false : { opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.16, ease: EASE_OUT }}
            className="absolute left-0 top-full mt-3 w-60 origin-top-left rounded-md border border-fg-primary/10 bg-surface-2 p-1.5 shadow-2xl shadow-black/50"
          >
            <ul>
              {USE_CASES.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="focus-ring block rounded-sm px-3 py-2 text-sm text-fg-secondary transition-colors hover:bg-surface-4 hover:text-fg-primary"
                  >
                    For {item.label.toLowerCase()}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function MenuToggle({ open, onToggle }: { open: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      aria-controls="mobile-menu"
      aria-label={open ? 'Close menu' : 'Open menu'}
      className="focus-ring -mr-2 inline-flex size-10 items-center justify-center rounded-sm text-fg-primary xl:hidden"
    >
      <svg
        viewBox="0 0 24 24"
        className="size-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <motion.path
          initial={false}
          animate={open ? { d: 'M6 6 L18 18' } : { d: 'M4 8 L20 8' }}
          transition={{ duration: 0.2, ease: EASE_OUT }}
        />
        <motion.path
          initial={false}
          animate={open ? { d: 'M6 18 L18 6' } : { d: 'M9 16 L20 16' }}
          transition={{ duration: 0.2, ease: EASE_OUT }}
        />
      </svg>
    </button>
  )
}

function MobileMenu({ open, onClose, onBookDemo }: { open: boolean; onClose: () => void; onBookDemo: () => void }) {
  const reduceMotion = useReducedMotion()
  const links = [...NAV_LINKS, BLOG_LINK]

  return (
    <AnimatePresence>
      {open && (
        <motion.nav
          id="mobile-menu"
          aria-label="Mobile"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-canvas px-6 pb-10 pt-4 xl:hidden"
        >
          <motion.ul
            initial={reduceMotion ? false : 'hidden'}
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.035 } } }}
            className="divide-y divide-fg-primary/[0.08] border-b border-fg-primary/[0.08]"
          >
            {links.map((link) => (
              <motion.li key={link.href} variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}>
                <a
                  href={link.href}
                  onClick={onClose}
                  className="focus-ring block py-4 text-lg font-semibold text-fg-primary"
                >
                  {link.label}
                </a>
              </motion.li>
            ))}
            <motion.li variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }} className="py-4">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-fg-muted">Use cases</p>
              <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2">
                {USE_CASES.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={onClose}
                      className="focus-ring text-[15px] text-fg-secondary hover:text-fg-primary"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.li>
          </motion.ul>

          <div className="mt-6 grid gap-3">
            <a
              href={CALCULATOR_LINK.href}
              className="focus-ring inline-flex h-12 items-center justify-center rounded-sm border border-accent-brand/50 text-[15px] font-semibold text-accent-brand"
            >
              {CALCULATOR_LINK.label}
            </a>
            <button
              type="button"
              onClick={onBookDemo}
              className="focus-ring inline-flex h-12 items-center justify-center rounded-sm bg-accent-brand text-[15px] font-semibold text-accent-brand-fg"
            >
              Book a demo
            </button>
            <a
              href={AUTH_LINKS.signIn}
              className="focus-ring py-2 text-center text-[15px] font-medium text-fg-secondary"
            >
              Sign in
            </a>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  )
}
