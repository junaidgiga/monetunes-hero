import type { Config } from 'tailwindcss'

// Token names mirror the HSL custom properties on monetunes.com (--bg-canvas, --fg-primary,
// --accent-brand, ...) so these classes drop straight into the existing codebase.
const hsl = (token: string) => `hsl(var(--${token}) / <alpha-value>)`

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          '"Inter Variable"',
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          '"Segoe UI"',
          'Roboto',
          'sans-serif',
        ],
      },
      colors: {
        canvas: hsl('bg-canvas'),
        surface: {
          1: hsl('surface-1'),
          2: hsl('surface-2'),
          3: hsl('surface-3'),
          4: hsl('surface-4'),
        },
        fg: {
          primary: hsl('fg-primary'),
          secondary: hsl('fg-secondary'),
          muted: hsl('fg-muted'),
        },
        accent: {
          brand: hsl('accent-brand'),
          'brand-fg': hsl('accent-brand-fg'),
          'brand-press': hsl('accent-brand-press'),
        },
      },
      transitionTimingFunction: {
        'mt-out': 'cubic-bezier(.2, .8, .2, 1)',
      },
      keyframes: {
        marquee: {
          from: { transform: 'translate3d(0, 0, 0)' },
          to: { transform: 'translate3d(-50%, 0, 0)' },
        },
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
      },
    },
  },
  plugins: [],
} satisfies Config
