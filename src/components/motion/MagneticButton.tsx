/**
 * Magnetic tactile wrapper adapted from ibelick/motion-primitives (MIT License).
 * Only activates magnetic pull on desktop hover-capable fine pointers; touch devices
 * keep crisp press-detent feedback without sticky hover offsets.
 */
import React, { useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface MagneticProps {
  children: React.ReactNode
  className?: string
  intensity?: number
  range?: number
}

export function Magnetic({
  children,
  className,
  intensity = 0.24,
  range = 100,
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const [canHover] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches,
  )

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const x = useSpring(rawX, { stiffness: 260, damping: 20, mass: 0.45 })
  const y = useSpring(rawY, { stiffness: 260, damping: 20, mass: 0.45 })

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || !canHover || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const dx = e.clientX - cx
    const dy = e.clientY - cy
    const dist = Math.hypot(dx, dy)
    if (dist <= range) {
      const scale = 1 - dist / range
      rawX.set(dx * intensity * (0.45 + 0.55 * scale))
      rawY.set(dy * intensity * (0.45 + 0.55 * scale))
    } else {
      rawX.set(0)
      rawY.set(0)
    }
  }

  const handleLeave = () => {
    rawX.set(0)
    rawY.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={reduce || !canHover ? undefined : { x, y }}
      className={cn('inline-block', className)}
    >
      {children}
    </motion.div>
  )
}
