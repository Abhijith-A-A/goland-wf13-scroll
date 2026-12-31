/**
 * Velocity-reactive kinetic marquee ribbons combining Magic UI Marquee (MIT)
 * with Framer Motion scroll velocity modulation + full RTL direction mirroring.
 */
import { useRef } from 'react'
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion'
import { cn } from '@/lib/utils'
import type { Lang } from '@/data/siteConfig'

interface RibbonItem {
  en: string
  he: string
}

interface VelocityRibbonTrackProps {
  items: RibbonItem[]
  lang: Lang
  baseVelocity: number
  className?: string
  itemClassName?: string
}

function wrapPercent(min: number, max: number, v: number) {
  const range = max - min
  return ((((v - min) % range) + range) % range) + min
}

function RibbonTrack({ items, lang, baseVelocity, className, itemClassName }: VelocityRibbonTrackProps) {
  const reduce = useReducedMotion()
  const baseX = useMotionValue(0)
  const { scrollY } = useScroll()
  const scrollVelocity = useVelocity(scrollY)
  const smoothVelocity = useSpring(scrollVelocity, { damping: 55, stiffness: 320 })
  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 2.2], { clamp: false })

  const directionFactor = useRef(1)
  const isRtl = lang === 'he'

  useAnimationFrame((_, delta) => {
    if (reduce) return
    const dir = isRtl ? -1 : 1
    let moveBy = directionFactor.current * dir * baseVelocity * (delta / 1000)
    const vf = velocityFactor.get()
    if (vf < -0.15) directionFactor.current = -1
    else if (vf > 0.15) directionFactor.current = 1
    moveBy += directionFactor.current * dir * moveBy * Math.min(2.2, Math.abs(vf))
    baseX.set(baseX.get() + moveBy)
  })

  const x = useTransform(baseX, (v) => `${wrapPercent(-50, 0, v)}%`)

  const group = (keyPrefix: string) => (
    <div className="flex shrink-0 items-center gap-6 px-3 sm:gap-9 sm:px-4">
      {items.map((item, idx) => (
        <span
          key={`${keyPrefix}-${idx}`}
          className={cn(
            'inline-flex shrink-0 items-center gap-6 whitespace-nowrap sm:gap-9',
            itemClassName,
          )}
        >
          <span>{item[lang]}</span>
          <span
            aria-hidden="true"
            className="inline-block size-2 rotate-45 rounded-[2px] bg-current opacity-55"
          />
        </span>
      ))}
    </div>
  )

  return (
    <div className={cn('relative flex overflow-x-clip py-3.5 select-none', className)} dir="ltr">
      <motion.div className="flex w-max shrink-0 will-change-transform" style={{ x }}>
        {group('a')}
        {group('b')}
        {group('c')}
        {group('d')}
      </motion.div>
    </div>
  )
}

export function VelocityRibbons({
  topItems,
  bottomItems,
  lang,
}: {
  topItems: RibbonItem[]
  bottomItems: RibbonItem[]
  lang: Lang
}) {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const smooth = useSpring(scrollYProgress, { stiffness: 180, damping: 30 })
  const yTop = useTransform(smooth, [0, 1], [16, -16])
  const yBot = useTransform(smooth, [0, 1], [-12, 18])

  return (
    <section
      ref={ref}
      aria-label={lang === 'he' ? 'מה מחכה ב-GO.Land' : 'What is inside GO.Land'}
      className="relative z-10 -my-3 overflow-x-clip py-7 sm:py-9"
    >
      <motion.div
        style={reduce ? undefined : { y: yTop }}
        className="rotate-[-1.1deg] shadow-[0_14px_30px_-14px_rgba(23,15,9,0.38)] will-change-transform"
      >
        <RibbonTrack
          items={topItems}
          lang={lang}
          baseVelocity={-2.8}
          className="brush-edge-top brush-edge-bottom bg-olive py-4 text-[#f7efe2]"
          itemClassName="font-display text-base font-bold tracking-wide sm:text-xl"
        />
      </motion.div>
      <motion.div
        style={reduce ? undefined : { y: yBot }}
        className="-mt-2 rotate-[1.0deg] shadow-[0_12px_28px_-14px_rgba(23,15,9,0.28)] will-change-transform"
      >
        <RibbonTrack
          items={bottomItems}
          lang={lang}
          baseVelocity={2.4}
          className="brush-edge-top brush-edge-bottom bg-amber py-3.5 text-[#1f1712]"
          itemClassName="font-display text-sm font-extrabold tracking-wide sm:text-lg"
        />
      </motion.div>
    </section>
  )
}
