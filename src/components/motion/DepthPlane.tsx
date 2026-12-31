/**
 * True 3-Plane Scroll Parallax & Pointer Tilt Toolkit (WF #13 Upgrade)
 *
 * Implements distinct GPU-composited motion across all three visual planes:
 *   - BG plane (`depth="bg"`): slow atmospheric drift, ambient glows, kinetic watermarks
 *   - MID plane (`depth="mid"`): actual photos, cards, headline blocks, elevation frames
 *   - FG plane (`depth="fg"`): interactive CTAs, badges, chips, captions, counters gliding ahead
 *
 * Rules enforced:
 *   - Pure GPU properties (`transform` only — translate3d / scale / rotate)
 *   - Automatically attenuates amplitudes on mobile (<768px) to guarantee ZERO overflow
 *     and crisp readability on 360x800 and 390x844
 *   - Honors `prefers-reduced-motion: reduce` (renders completely static, zero travel)
 *   - Zero `pointer-events` blocking on interactive controls
 */
import React, { useEffect, useRef, useState } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { cn } from '@/lib/utils'

function useIsCompactViewport() {
  const [compact, setCompact] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 768,
  )
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)')
    const sync = () => setCompact(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])
  return compact
}

interface DepthParallaxProps {
  children: React.ReactNode
  className?: string
  /** Travel range in px on desktop (automatically scaled ~0.42x on mobile). Positive = moves up as you scroll down. */
  speed?: number
  /** Optional subtle horizontal glide in px on desktop (scaled safely on mobile). */
  driftX?: number
  /** Optional subtle scale delta from start -> end (e.g. [0.97, 1.02]). */
  scaleRange?: [number, number]
  /** Optional subtle rotate delta in degrees (e.g. [-1.5, 1.5]). */
  rotateRange?: [number, number]
  /** Depth preset used for readable defaults & semantic clarity. */
  plane?: 'bg' | 'mid' | 'fg'
  /** Optional target ref to bind parallax to an enclosing section instead of self. */
  targetRef?: React.RefObject<HTMLElement | null>
  /** Disable transform entirely while keeping layout wrapper intact. */
  disabled?: boolean
}

const PLANE_DEFAULTS = {
  bg: 28,
  mid: 48,
  fg: 76,
}

export function DepthParallax({
  children,
  className,
  speed,
  driftX = 0,
  scaleRange,
  rotateRange,
  plane = 'mid',
  targetRef,
  disabled = false,
}: DepthParallaxProps) {
  const selfRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const compact = useIsCompactViewport()

  const { scrollYProgress } = useScroll({
    target: targetRef ?? selfRef,
    offset: ['start end', 'end start'],
  })

  const smooth = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    mass: 0.32,
  })

  const mobileFactor = compact ? 0.42 : 1
  const travelY = (speed ?? PLANE_DEFAULTS[plane]) * mobileFactor
  const travelX = driftX * (compact ? 0.2 : 1)

  const y = useTransform(smooth, [0, 1], [travelY, -travelY])
  const x = useTransform(smooth, [0, 1], [-travelX, travelX])
  const scale = useTransform(
    smooth,
    [0, 0.5, 1],
    scaleRange ? [scaleRange[0], (scaleRange[0] + scaleRange[1]) / 2, scaleRange[1]] : [1, 1, 1],
  )
  const rotate = useTransform(
    smooth,
    [0, 1],
    rotateRange ? [rotateRange[0], rotateRange[1]] : [0, 0],
  )

  if (reduce || disabled) {
    return (
      <div ref={selfRef} className={className}>
        {children}
      </div>
    )
  }

  return (
    <motion.div
      ref={selfRef}
      style={{
        y,
        x: driftX !== 0 ? x : undefined,
        scale: scaleRange ? scale : undefined,
        rotate: rotateRange ? rotate : undefined,
      }}
      className={cn('will-change-transform', className)}
    >
      {children}
    </motion.div>
  )
}

interface KineticWatermarkProps {
  text: string
  className?: string
  direction?: 'left' | 'right'
  targetRef?: React.RefObject<HTMLElement | null>
  isRtl?: boolean
}

/**
 * Background Plane: Oversized low-contrast architectural watermark drifting smoothly
 * behind middleground cards & imagery. Always aria-hidden and pointer-events-none.
 */
export function KineticWatermark({
  text,
  className,
  direction = 'left',
  targetRef,
  isRtl = false,
}: KineticWatermarkProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const compact = useIsCompactViewport()
  const { scrollYProgress } = useScroll({
    target: targetRef ?? ref,
    offset: ['start end', 'end start'],
  })
  const smooth = useSpring(scrollYProgress, { stiffness: 160, damping: 30, mass: 0.35 })

  const dirSign = (direction === 'left' ? -1 : 1) * (isRtl ? -1 : 1)
  const rangeX = compact ? 36 : 110
  const x = useTransform(smooth, [0, 1], [-dirSign * rangeX, dirSign * rangeX])
  const y = useTransform(smooth, [0, 1], [-20, 20])

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-x-clip overflow-y-clip select-none"
    >
      <motion.span
        style={reduce ? undefined : { x, y }}
        className={cn(
          'absolute font-display text-[clamp(4.5rem,17vw,15rem)] leading-none font-black tracking-[-0.045em] whitespace-nowrap opacity-[0.045] will-change-transform',
          className,
        )}
      >
        {text}
      </motion.span>
    </div>
  )
}

interface AmbientLightOrbProps {
  className?: string
  targetRef?: React.RefObject<HTMLElement | null>
  speed?: number
}

/**
 * Background Plane: Soft warm tungsten/olive light layer drifting subtly on scroll.
 */
export function AmbientLightOrb({
  className,
  targetRef,
  speed = 64,
}: AmbientLightOrbProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: targetRef ?? ref,
    offset: ['start end', 'end start'],
  })
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 28 })
  const y = useTransform(smooth, [0, 1], [-speed, speed])
  const scale = useTransform(smooth, [0, 0.5, 1], [0.92, 1.08, 0.94])

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-clip">
      <motion.div
        style={reduce ? undefined : { y, scale }}
        className={cn('absolute rounded-full blur-3xl will-change-transform', className)}
      />
    </div>
  )
}

interface TiltCardProps {
  children: React.ReactNode
  className?: string
  maxTilt?: number
}

/**
 * Middleground Plane: Subtle pointer-tracked 3D perspective tilt on hover-capable
 * desktop devices only. Falls back gracefully to flat crisp framing on touch phones.
 */
export function TiltFrame({ children, className, maxTilt = 3.2 }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const [canHover] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches,
  )
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const rotateX = useSpring(rx, { stiffness: 220, damping: 22 })
  const rotateY = useSpring(ry, { stiffness: 220, damping: 22 })

  if (reduce || !canHover) {
    return <div className={className}>{children}</div>
  }

  return (
    <div style={{ perspective: '1100px' }} className={cn('relative', className)}>
      <motion.div
        ref={ref}
        onPointerMove={(e) => {
          const el = ref.current
          if (!el) return
          const r = el.getBoundingClientRect()
          const px = (e.clientX - r.left) / r.width - 0.5
          const py = (e.clientY - r.top) / r.height - 0.5
          ry.set(px * maxTilt * 2)
          rx.set(-py * maxTilt * 2)
        }}
        onPointerLeave={() => {
          rx.set(0)
          ry.set(0)
        }}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="size-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  )
}
