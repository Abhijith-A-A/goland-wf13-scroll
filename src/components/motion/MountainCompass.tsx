/**
 * Scroll-linked Golan Mountain-Compass progress indicator (Pattern 8).
 * Reads scroll progress via Framer Motion useScroll + smooth spring; clicking scrolls
 * gracefully back to top via Lenis / scrollToTarget.
 */
import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { scrollToTarget } from '@/lib/scroll-engine'
import { cn } from '@/lib/utils'
import type { Lang } from '@/data/siteConfig'

export function MountainCompass({ lang }: { lang: Lang }) {
  const { scrollYProgress } = useScroll()
  const smooth = useSpring(scrollYProgress, { stiffness: 180, damping: 28, mass: 0.3 })
  const rotate = useTransform(smooth, [0, 1], [0, 270])
  const dashOffset = useTransform(smooth, [0, 1], [100, 0])
  const [pct, setPct] = useState(0)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    return scrollYProgress.on('change', (v) => {
      setPct(Math.round(v * 100))
      setVisible(v > 0.06)
    })
  }, [scrollYProgress])

  const isRtl = lang === 'he'

  return (
    <motion.button
      type="button"
      onClick={() => scrollToTarget(0)}
      aria-label={lang === 'he' ? 'חזרה לראש העמוד' : 'Scroll back to top'}
      initial={false}
      animate={{ opacity: visible ? 1 : 0, scale: visible ? 1 : 0.88, y: visible ? 0 : 12 }}
      transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
      style={{ pointerEvents: visible ? 'auto' : 'none' }}
      className={cn(
        'tactile-press fixed bottom-24 z-40 hidden size-14 flex-col items-center justify-center rounded-full border border-[#cbbba5]/40 bg-[#1f1712]/92 text-[#f7efe2] shadow-[0_14px_30px_-8px_rgba(23,15,9,0.52)] backdrop-blur-md md:bottom-7 md:flex',
        isRtl ? 'left-6' : 'right-6',
      )}
    >
      <svg viewBox="0 0 40 40" className="pointer-events-none absolute inset-0 size-full -rotate-90">
        <circle
          cx="20"
          cy="20"
          r="16.5"
          fill="none"
          stroke="rgba(247, 239, 226, 0.14)"
          strokeWidth="2.5"
        />
        <motion.circle
          cx="20"
          cy="20"
          r="16.5"
          fill="none"
          stroke="#f0b34f"
          strokeWidth="2.5"
          strokeLinecap="round"
          pathLength={100}
          strokeDasharray="100"
          style={{ strokeDashoffset: dashOffset }}
        />
      </svg>
      <motion.span style={{ rotate }} className="relative flex items-center justify-center">
        <ArrowUp className="size-4 text-[#f0b34f]" />
      </motion.span>
      <span className="relative -mt-0.5 text-[10px] font-semibold tabular-nums text-[#f7efe2]/90">
        {pct}%
      </span>
    </motion.button>
  )
}
