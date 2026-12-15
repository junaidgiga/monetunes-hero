import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect } from 'react'
import { EASE_OUT } from '@/lib/motion'

/** Small status message for the demo build, announced politely to screen readers. */
export function Toast({ message, onDismiss }: { message: string | null; onDismiss: () => void }) {
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (!message) return
    const timer = window.setTimeout(onDismiss, 4500)
    return () => window.clearTimeout(timer)
  }, [message, onDismiss])

  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-[60] flex justify-center px-4">
      <AnimatePresence>
        {message && (
          <motion.div
            key={message}
            initial={reduceMotion ? false : { opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.25, ease: EASE_OUT }}
            className="pointer-events-auto flex max-w-md items-start gap-3 rounded-md border border-fg-primary/10 bg-surface-2/95 px-4 py-3 text-sm leading-snug text-fg-primary shadow-2xl shadow-black/60 backdrop-blur"
          >
            <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent-brand" aria-hidden="true" />
            <span>{message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
