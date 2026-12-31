/**
 * Animated tabular counter roll-up adapted from Magic UI NumberTicker & Motion Primitives (MIT).
 * Uses `tabular-nums`, respects `prefers-reduced-motion`, and never flashes NaN/blank.
 */
import { useEffect, useRef, useState } from 'react'
import { useInView, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { cn } from '@/lib/utils'

interface CounterRollProps {
  value: number
  suffix?: string
  className?: string
}

export function CounterRoll({ value, suffix = '', className }: CounterRollProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, amount: 'some' })
  const reduce = useReducedMotion()
  const motionVal = useMotionValue(reduce ? value : 0)
  const spring = useSpring(motionVal, { stiffness: 75, damping: 18, mass: 0.9 })
  const [display, setDisplay] = useState(reduce ? value : 0)

  useEffect(() => {
    if (isInView) motionVal.set(value)
  }, [isInView, value, motionVal])

  useEffect(() => {
    if (reduce) {
      setDisplay(value)
      return
    }
    return spring.on('change', (latest) => {
      setDisplay(Math.round(latest))
    })
  }, [spring, reduce, value])

  return (
    <span ref={ref} className={cn('tabular-nums', className)}>
      {display}
      {suffix}
    </span>
  )
}
