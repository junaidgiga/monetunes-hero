import { animate, motion, motionValue, useInView, useReducedMotion, type Variants } from 'framer-motion'
import { useEffect, useId, useRef, useState } from 'react'
import markWhite from '@/assets/mark-white.webp'
import ascap from '@/assets/societies/ascap.webp'
import gema from '@/assets/societies/gema.webp'
import jasrac from '@/assets/societies/jasrac.webp'
import prs from '@/assets/societies/prs.webp'
import sacem from '@/assets/societies/sacem.webp'
import { EASE_OUT } from '@/lib/motion'

/*
 * Six societies feed the Monetunes hub. A red pulse leaves a society, travels down its wire and
 * lands on the hub, which answers with a ring. Geometry, colours and per-wire timings match the
 * live site, so it reads as the same component.
 *
 * What changed under the hood: the live version animates 16 stacked dashed paths per wire with
 * CSS keyframes (96 animated paths, running even when scrolled away). Here each wire is driven by
 * one Framer Motion value that positions an 8-segment tapered tail, and every loop is unmounted
 * while the hero is off screen or when the visitor prefers reduced motion.
 */

type Point = readonly [number, number]
type Bezier = readonly [number, number, number, number]

const RED = '#D81A37'
const VIEWBOX = '360 150 532 336'
const HUB = { cx: 626, cy: 318, size: 132, radius: 12 } as const
const NODE_RADIUS = 48

interface Society {
  name: string
  center: Point
  /** Wire end at the society node. */
  node: Point
  /** Wire end at the hub. */
  hub: Point
  logo?: { src: string; size: number }
  label?: string
  /** Seconds per loop, first-loop delay, and the fraction of the loop at which the pulse lands. */
  timing: { duration: number; delay: number; arrive: number }
}

const SOCIETIES: Society[] = [
  {
    name: 'PRS for Music',
    center: [410, 200],
    node: [459.1, 226.8],
    hub: [550, 276.5],
    logo: { src: prs, size: 38 },
    timing: { duration: 2.248, delay: 0, arrive: 0.55 },
  },
  {
    name: 'GEMA',
    center: [410, 318],
    node: [466, 318],
    hub: [550, 318],
    logo: { src: gema, size: 37 },
    timing: { duration: 2.784, delay: 0.913, arrive: 0.42 },
  },
  {
    name: 'SACEM',
    center: [410, 436],
    node: [459.1, 409.2],
    hub: [550, 359.5],
    logo: { src: sacem, size: 50 },
    timing: { duration: 1.958, delay: 1.61, arrive: 0.6 },
  },
  {
    name: 'ASCAP',
    center: [842, 200],
    node: [792.9, 226.8],
    hub: [702, 276.5],
    logo: { src: ascap, size: 56 },
    timing: { duration: 2.581, delay: 0.392, arrive: 0.45 },
  },
  {
    name: 'JASRAC',
    center: [842, 318],
    node: [786, 318],
    hub: [702, 318],
    logo: { src: jasrac, size: 56 },
    timing: { duration: 2.146, delay: 2.088, arrive: 0.58 },
  },
  {
    name: '200+ more societies',
    center: [842, 436],
    node: [792.9, 409.2],
    hub: [702, 359.5],
    label: '200+',
    timing: { duration: 3.074, delay: 1.232, arrive: 0.4 },
  },
]

/** Tail segment lengths as a fraction of the wire. Stacked at low opacity they read as one tapered comet. */
const TAIL = [0.03, 0.074, 0.119, 0.163, 0.207, 0.251, 0.296, 0.34]
const TRAVEL_EASE: Bezier = [0.35, 0, 0.65, 1]
const SETTLE_EASE: Bezier = [0.4, 0, 0.3, 1]
/** How long the entrance takes before the pulses start. */
const ENTRANCE_MS = 1100

/**
 * Wires draw outward from the hub, one after another, by animating the dash offset over each
 * wire's real length (Framer Motion 11's types reject its pathLength shorthand in variants).
 */
const RAIL_VARIANTS: Variants = {
  hidden: (rail: { length: number }) => ({ strokeDashoffset: rail.length, opacity: 0 }),
  shown: (rail: { length: number; index: number }) => ({
    strokeDashoffset: 0,
    opacity: 1,
    transition: { duration: 0.6, delay: 0.35 + rail.index * 0.05, ease: EASE_OUT },
  }),
}

const wireLength = (s: Society) => Math.hypot(s.hub[0] - s.node[0], s.hub[1] - s.node[1])

const clamp01 = (v: number) => Math.min(1, Math.max(0, v))
const lerp = (a: number, b: number, t: number) => a + (b - a) * t

export function RoyaltyFlow({ className }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null)
  const reduceMotion = useReducedMotion()
  const inView = useInView(ref, { margin: '0px 0px -10% 0px' })
  const [entered, setEntered] = useState(false)
  const railId = useId()
  const glowId = useId()

  useEffect(() => {
    if (reduceMotion) return
    const timer = window.setTimeout(() => setEntered(true), ENTRANCE_MS)
    return () => window.clearTimeout(timer)
  }, [reduceMotion])

  const play = entered && inView && !reduceMotion
  const intro = !reduceMotion

  return (
    <svg
      ref={ref}
      viewBox={VIEWBOX}
      className={className}
      fill="none"
      role="img"
      aria-label="Monetunes collecting royalties from PRS for Music, GEMA, SACEM, ASCAP, JASRAC and 200+ collection societies worldwide"
    >
      <defs>
        <linearGradient id={railId} gradientUnits="userSpaceOnUse" x1="459" y1="0" x2="793" y2="0">
          <stop offset="0" stopColor="#F9F9F9" stopOpacity="0.14" />
          <stop offset="0.5" stopColor="#F9F9F9" stopOpacity="0.34" />
          <stop offset="1" stopColor="#F9F9F9" stopOpacity="0.14" />
        </linearGradient>
        <radialGradient id={glowId} cx={HUB.cx} cy={HUB.cy} r="150" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={RED} stopOpacity="0.16" />
          <stop offset="1" stopColor={RED} stopOpacity="0" />
        </radialGradient>
      </defs>

      <g aria-hidden="true">
        {/* Soft glow behind the hub, for depth on the flat canvas. */}
        <motion.circle
          cx={HUB.cx}
          cy={HUB.cy}
          r="150"
          fill={`url(#${glowId})`}
          initial={intro ? { opacity: 0 } : false}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.3 }}
        />

        {/* Wires draw outward from the hub. */}
        <g stroke={`url(#${railId})`} strokeWidth="1.5" strokeLinecap="round">
          {SOCIETIES.map((s, i) => (
            <motion.path
              key={s.name}
              d={`M${s.hub[0]},${s.hub[1]} L${s.node[0]},${s.node[1]}`}
              strokeDasharray={wireLength(s)}
              custom={{ length: wireLength(s), index: i }}
              variants={RAIL_VARIANTS}
              initial={intro ? 'hidden' : false}
              animate="shown"
            />
          ))}
        </g>

        {/* Pulses and landing rings sit under the hub so they slide in behind it. */}
        {play && SOCIETIES.map((s) => <Pulse key={s.name} society={s} />)}

        {SOCIETIES.map((s, i) => (
          <g key={s.name} transform={`translate(${s.center[0]} ${s.center[1]})`}>
            <motion.g
              initial={intro ? { opacity: 0, scale: 0.7 } : false}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.45 + i * 0.06, ease: EASE_OUT }}
            >
              <circle
                r={NODE_RADIUS}
                fill="#F9F9F9"
                fillOpacity="0.04"
                stroke="rgba(249,249,249,0.18)"
                strokeWidth="1"
              />
              {s.logo ? (
                <image
                  href={s.logo.src}
                  x={-s.logo.size / 2}
                  y={-s.logo.size / 2}
                  width={s.logo.size}
                  height={s.logo.size}
                  preserveAspectRatio="xMidYMid meet"
                />
              ) : (
                <text
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill={RED}
                  fontSize="23"
                  fontWeight="700"
                  letterSpacing="-0.5"
                  style={{ fontVariantNumeric: 'tabular-nums' }}
                >
                  {s.label}
                </text>
              )}
            </motion.g>
            {/* The node outline flashes red as a pulse departs. */}
            {play && <DepartFlash timing={s.timing} />}
          </g>
        ))}

        <g transform={`translate(${HUB.cx} ${HUB.cy})`}>
          <motion.g
            initial={intro ? { opacity: 0, scale: 0.85 } : false}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 220, damping: 22, delay: 0.15 }}
          >
            <rect x={-HUB.size / 2} y={-HUB.size / 2} width={HUB.size} height={HUB.size} rx={HUB.radius} fill={RED} />
            <image href={markWhite} x="-33" y="-33" width="66" height="66" preserveAspectRatio="xMidYMid meet" />
          </motion.g>
        </g>
      </g>
    </svg>
  )
}

/** One pulse travelling node to hub, plus the ring it sets off when it lands. */
function Pulse({ society }: { society: Society }) {
  const { node, hub, timing } = society
  const segments = useRef<Array<SVGLineElement | null>>([])

  useEffect(() => {
    const { duration, delay, arrive } = timing
    const settle = Math.min(arrive + 0.13, 1)
    // Head position along the wire: 0 = society, 1 = hub edge. Past 1 the pulse is hidden behind the hub.
    const progress = motionValue(0)

    const unsubscribe = progress.on('change', (p) => {
      const headT = clamp01(p)
      const hx = lerp(node[0], hub[0], headT)
      const hy = lerp(node[1], hub[1], headT)
      TAIL.forEach((length, i) => {
        const line = segments.current[i]
        if (!line) return
        const tailT = clamp01(p - length)
        line.setAttribute('x1', String(lerp(node[0], hub[0], tailT)))
        line.setAttribute('y1', String(lerp(node[1], hub[1], tailT)))
        line.setAttribute('x2', String(hx))
        line.setAttribute('y2', String(hy))
      })
    })

    const controls = animate(progress, [0, 1, 1.36, 1.36], {
      duration,
      delay,
      times: [0, arrive, settle, 1],
      ease: [TRAVEL_EASE, SETTLE_EASE, 'linear'],
      repeat: Infinity,
    })

    return () => {
      controls.stop()
      unsubscribe()
    }
  }, [node, hub, timing])

  const { arrive, duration, delay } = timing
  const ring = `${-HUB.size / 2}`

  return (
    <>
      <g stroke={RED} strokeOpacity="0.24" strokeLinecap="butt">
        {TAIL.map((length, i) => (
          <line
            key={length}
            ref={(el) => {
              segments.current[i] = el
            }}
            x1={node[0]}
            y1={node[1]}
            x2={node[0]}
            y2={node[1]}
            strokeWidth={2.6 - i * 0.16}
          />
        ))}
      </g>
      <g transform={`translate(${HUB.cx} ${HUB.cy})`}>
        <motion.rect
          x={ring}
          y={ring}
          width={HUB.size}
          height={HUB.size}
          rx={HUB.radius}
          fill="none"
          stroke={RED}
          initial={{ opacity: 0, scale: 1.02, strokeWidth: 3 }}
          animate={{
            opacity: [0, 0, 0.9, 0, 0],
            scale: [1.02, 1.02, 1.09, 1.24, 1.24],
            strokeWidth: [3, 3, 2.4, 0.8, 0.8],
          }}
          transition={{
            duration,
            delay,
            times: [0, arrive, arrive + 0.03, arrive + 0.21, 1],
            ease: 'linear',
            repeat: Infinity,
          }}
        />
      </g>
    </>
  )
}

function DepartFlash({ timing }: { timing: Society['timing'] }) {
  const calm = 'rgba(249,249,249,0)'
  return (
    <motion.circle
      r={NODE_RADIUS}
      fill="none"
      strokeWidth="1"
      initial={{ stroke: calm }}
      animate={{ stroke: [calm, 'rgba(216,26,55,0.7)', calm, calm] }}
      transition={{
        duration: timing.duration,
        delay: timing.delay,
        times: [0, 0.04, 0.24, 1],
        ease: 'linear',
        repeat: Infinity,
      }}
    />
  )
}
