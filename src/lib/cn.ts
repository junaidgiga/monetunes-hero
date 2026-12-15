/** Joins class names, skipping falsy values. Small enough that clsx isn't worth a dependency here. */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ')
}
