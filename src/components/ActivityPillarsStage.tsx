/**
 * Pattern 2: TRUE 3-Plane Sticky Pinned Four Activity Pillars Narrative Switcher
 * Adapted directly from Scrolltide MIT `patterns/engine.md` + `patterns/drawn.md`:
 *   - BG  plane: oversized pillar watermark (BOWLING / VR ARENA / LASER TAG / FOOD & BAR) + accent glow orb
 *   - MID plane: framed venue photo with inner counter-parallax & TiltFrame + narrative card column
 *   - FG  plane: tab bar, floating pillar badge, secondary corner vignette frame, fact pills & CTAs gliding ahead!
 *   - Mobile (<1024px): crisp 2×2 grid tabs on <=440px (no cramped overflow!), 3-plane subtle parallax active!
 *   - VR copy strictly follows brief: shared virtual gameplay & missions ONLY.
 */
import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, ArrowUpLeft, CheckCircle2, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { SplitKineticText } from '@/components/motion/SplitKineticText'
import {
  AmbientLightOrb,
  DepthParallax,
  KineticWatermark,
  TiltFrame,
} from '@/components/motion/DepthPlane'
import {
  ACTIVITY_PILLARS,
  PILLARS_INTRO,
  type Lang,
  type PillarKey,
} from '@/data/siteConfig'
import { clamp, drive, easeOutCubic, lerp, range, scrollToTarget } from '@/lib/scroll-engine'
import { cn } from '@/lib/utils'

interface ActivityPillarsStageProps {
  lang: Lang
  activePillar: PillarKey
  onSelectPillar: (pillar: PillarKey) => void
  onOpenBooking: (preset?: string) => void
}

export function ActivityPillarsStage({
  lang,
  activePillar,
  onSelectPillar,
  onOpenBooking,
}: ActivityPillarsStageProps) {
  const stageRef = useRef<HTMLDivElement>(null)
  const pathRef = useRef<SVGPathElement>(null)
  const riderRef = useRef<SVGGElement>(null)
  const depthRef = useRef<HTMLDivElement>(null)
  const secondaryRef = useRef<HTMLDivElement>(null)
  const badgeFgRef = useRef<HTMLDivElement>(null)
  const factFgRef = useRef<HTMLDListElement>(null)
  const ctaFgRef = useRef<HTMLDivElement>(null)
  const [isDesktop, setIsDesktop] = useState(
    () => typeof window !== 'undefined' && window.innerWidth >= 1024,
  )
  const reduce = useReducedMotion()
  const activeIdxRef = useRef(0)

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const sync = () => setIsDesktop(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  // Desktop pinned 3-plane scroll choreography (pure reversible function of scroll progress)
  useEffect(() => {
    if (!isDesktop || !stageRef.current) return
    return drive(stageRef.current, (p) => {
      const k = range(p, 0.04, 0.96)
      const count = ACTIVITY_PILLARS.length
      const idx = clamp(Math.floor(k * count), 0, count - 1)
      const sub = (k * count) % 1
      const wave = Math.sin(sub * Math.PI)

      if (pathRef.current) {
        const drawn = easeOutCubic(k)
        pathRef.current.style.strokeDashoffset = String(1 - drawn)
        if (riderRef.current) {
          const len = pathRef.current.getTotalLength()
          const pt = pathRef.current.getPointAtLength(len * drawn)
          riderRef.current.setAttribute('transform', `translate(${pt.x} ${pt.y})`)
        }
      }

      if (!reduce) {
        // MID plane: primary frame depth shift
        if (depthRef.current) {
          depthRef.current.style.transform = `translate3d(0, ${lerp(18, -18, sub)}px, 0) scale(${1.01 + wave * 0.02})`
        }
        // FG plane: corner vignette, floating badge, fact pills & CTAs glide distinctly faster!
        if (secondaryRef.current) {
          secondaryRef.current.style.transform = `translate3d(${lang === 'he' ? lerp(-10, 12, sub) : lerp(10, -12, sub)}px, ${lerp(28, -32, sub)}px, 0)`
        }
        if (badgeFgRef.current) {
          badgeFgRef.current.style.transform = `translate3d(0, ${lerp(10, -14, sub)}px, 0)`
        }
        if (factFgRef.current) {
          factFgRef.current.style.transform = `translate3d(0, ${lerp(14, -14, sub)}px, 0)`
        }
        if (ctaFgRef.current) {
          ctaFgRef.current.style.transform = `translate3d(0, ${lerp(20, -18, sub)}px, 0)`
        }
      }

      if (idx !== activeIdxRef.current) {
        activeIdxRef.current = idx
        onSelectPillar(ACTIVITY_PILLARS[idx].key)
      }
    })
  }, [isDesktop, lang, onSelectPillar, reduce])

  const active =
    ACTIVITY_PILLARS.find((p) => p.key === activePillar) ?? ACTIVITY_PILLARS[0]
  const activeIndex = ACTIVITY_PILLARS.findIndex((p) => p.key === active.key)
  const Arrow = lang === 'he' ? ArrowUpLeft : ArrowUpRight

  const handleCta = (action: 'booking' | 'party' | 'prices' | 'contact', preset?: string) => {
    if (action === 'prices') scrollToTarget('#prices')
    else if (action === 'contact') scrollToTarget('#contact')
    else onOpenBooking(preset)
  }

  const handleTabClick = (pillar: PillarKey, idx: number) => {
    activeIdxRef.current = idx
    onSelectPillar(pillar)
    if (isDesktop && stageRef.current) {
      const rect = stageRef.current.getBoundingClientRect()
      const topAbs = rect.top + window.scrollY
      const travel = Math.max(1, stageRef.current.offsetHeight - window.innerHeight)
      const targetProgress = (idx + 0.35) / ACTIVITY_PILLARS.length
      scrollToTarget(topAbs + targetProgress * travel)
    }
  }

  const renderPillarContent = () => (
    <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
      {/* MID Plane: Framed Photo Stage — VR & Laser glow ONLY as framed accents */}
      <div className="relative lg:col-span-7">
        <TiltFrame maxTilt={2.6}>
          <DepthParallax plane="mid" speed={24} targetRef={stageRef} disabled={isDesktop}>
            <div
              ref={depthRef}
              className="lodge-frame aspect-[16/10] w-full transition-shadow duration-500 will-change-transform"
              style={active.framedGlow ? { boxShadow: active.framedGlow } : undefined}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={active.image}
                  src={active.image}
                  alt={active.imageAlt[lang]}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.985 }}
                  transition={{ duration: 0.42, ease: [0.23, 1, 0.32, 1] }}
                  className="size-full object-cover object-center"
                />
              </AnimatePresence>

              {/* FG Plane: Subtle top-start accent badge gliding faster */}
              <div
                ref={badgeFgRef}
                className="absolute top-3.5 start-3.5 z-10 flex items-center gap-2 will-change-transform"
              >
                <span
                  className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold text-[#fffaf2] shadow-lg backdrop-blur-md"
                  style={{ backgroundColor: `${active.accent}eb` }}
                >
                  <Sparkles className="size-3.5" aria-hidden="true" />
                  {active.name[lang]}
                </span>
              </div>
            </div>
          </DepthParallax>
        </TiltFrame>

        {/* FG Plane: Floating secondary corner vignette card (glides faster on desktop & mobile!) */}
        <div
          ref={secondaryRef}
          className="hidden overflow-hidden rounded-2xl border-2 border-[#fbf6ee] bg-hearth shadow-[0_18px_36px_-10px_rgba(23,15,9,0.48)] will-change-transform sm:block sm:w-44 sm:aspect-[16/10] sm:absolute sm:-bottom-5 sm:end-4 sm:z-20"
        >
          <img
            src={active.secondaryImage}
            alt={active.secondaryImageAlt[lang]}
            className="size-full object-cover"
          />
        </div>
      </div>

      {/* Narrative Panel (MID + FG split) */}
      <div className="flex flex-col gap-4 lg:col-span-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.key}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.32, ease: [0.23, 1, 0.32, 1] }}
            className="flex flex-col gap-4"
          >
            <div>
              <h3 className="font-display text-3xl font-black tracking-tight text-foreground sm:text-4xl">
                {active.name[lang]}
              </h3>
              <p
                className="font-script mt-1 text-2xl font-bold sm:text-[1.75rem]"
                style={{ color: active.accent }}
              >
                {active.tagline[lang]}
              </p>
            </div>

            <p className="text-[0.98rem] leading-relaxed text-[#2d221b]">
              {active.fullCopy[lang]}
            </p>

            {/* FG Plane: Fact pills glide distinctly ahead */}
            <dl
              ref={factFgRef}
              className="grid grid-cols-3 gap-2 pt-1 will-change-transform sm:gap-2.5"
            >
              {active.facts.map((fact) => (
                <div
                  key={fact.label.en}
                  className="rounded-xl border border-[#3a2719]/14 bg-[#f6efe4] px-2.5 py-2.5 shadow-[0_6px_14px_-6px_rgba(31,20,12,0.14)] sm:px-3"
                >
                  <dt className="text-[11px] font-medium text-muted-foreground">
                    {fact.label[lang]}
                  </dt>
                  <dd className="mt-0.5 font-display text-[13px] font-bold tabular-nums text-foreground sm:text-sm">
                    {fact.value[lang]}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Bowling-specific specials list */}
            {active.specials ? (
              <ul className="flex flex-col gap-1.5 rounded-2xl border border-[#3a2719]/12 bg-[#ede1cf]/65 p-3.5 text-xs leading-snug text-[#2f231b] sm:text-[13px]">
                {active.specials.slice(0, 3).map((sp) => (
                  <li key={sp.title.en} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-olive" aria-hidden="true" />
                    <span>
                      <strong className="font-bold text-foreground">{sp.title[lang]} </strong>
                      {sp.detail[lang]}
                    </span>
                  </li>
                ))}
              </ul>
            ) : null}

            {/* FG Plane: CTAs */}
            <div ref={ctaFgRef} className="flex flex-wrap gap-2.5 pt-1 will-change-transform">
              {active.ctas.map((cta, i) => (
                <Button
                  key={cta.label.en}
                  onClick={() => handleCta(cta.action, cta.preset)}
                  variant={i === 0 ? 'default' : 'outline'}
                  className={cn(
                    'tactile-press min-h-[46px] rounded-full px-5 font-bold',
                    i === 0
                      ? 'bg-amber text-[#fffaf2] shadow-[0_10px_22px_-10px_rgba(196,116,29,0.75)] hover:bg-[#a65f14]'
                      : 'border-[#3a2719]/22 bg-[#fbf6ee] text-foreground hover:bg-[#ede1cf]',
                  )}
                >
                  {cta.label[lang]}
                  <Arrow data-icon="inline-end" />
                </Button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )

  return (
    <section
      id="pillars"
      aria-labelledby="pillars-heading"
      className="relative overflow-x-clip bg-[#fbf6ee] py-14 sm:py-20 lg:py-0"
    >
      {/* Desktop pinned scroll stage — overflow-x: clip preserves position: sticky */}
      <div
        ref={stageRef}
        className="relative lg:h-[300svh]"
        style={{ overflowX: 'clip' }}
      >
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:sticky lg:top-0 lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center lg:px-8 lg:pt-20 lg:pb-10">
          {/* BG Plane: Ambient glow tinted subtly to active pillar + oversized watermark */}
          <AmbientLightOrb
            targetRef={stageRef}
            speed={58}
            className="top-[10%] end-[5%] size-[340px] opacity-20 transition-colors duration-700 sm:size-[480px]"
          />
          <KineticWatermark
            targetRef={stageRef}
            text={active.name[lang].toUpperCase()}
            direction="right"
            isRtl={lang === 'he'}
            className="bottom-[6%] end-[-2%] text-foreground"
          />

          {/* Header + Pillar Tabs */}
          <div className="relative z-10 mb-6 flex flex-col gap-4 lg:mb-8 lg:flex-row lg:items-end lg:justify-between">
            <DepthParallax plane="mid" speed={20} targetRef={stageRef} disabled={isDesktop} className="max-w-2xl">
              <SplitKineticText
                as="h2"
                text={PILLARS_INTRO.heading[lang]}
                inViewOnly
                className="font-display text-[clamp(1.85rem,4.6vw,3.1rem)] font-black tracking-[-0.03em] text-foreground"
              />
              <p id="pillars-heading" className="mt-2 text-sm text-muted-foreground sm:text-lg">
                {PILLARS_INTRO.lead[lang]}
              </p>
            </DepthParallax>

            {/* FG Plane: Interactive Tab Switcher — clean 2x2 grid on narrow phones, row on sm+ */}
            <div
              role="tablist"
              aria-label={lang === 'he' ? 'בחירת פעילות' : 'Choose activity'}
              className="grid grid-cols-2 gap-1.5 rounded-2xl border border-[#3a2719]/14 bg-[#ede1cf]/85 p-1.5 shadow-[0_8px_20px_-10px_rgba(31,20,12,0.16)] sm:flex sm:flex-nowrap"
            >
              {ACTIVITY_PILLARS.map((pillar, idx) => {
                const isAct = pillar.key === active.key
                return (
                  <button
                    key={pillar.key}
                    type="button"
                    role="tab"
                    aria-selected={isAct}
                    onClick={() => handleTabClick(pillar.key, idx)}
                    className={cn(
                      'tactile-press relative z-10 min-h-[46px] rounded-xl px-3 text-sm font-bold whitespace-nowrap transition-colors sm:px-3.5',
                      isAct ? 'text-[#fffaf2]' : 'text-[#423328] hover:text-foreground',
                    )}
                  >
                    {isAct ? (
                      <motion.span
                        layoutId="pillar-tab-bg"
                        transition={{ type: 'spring', duration: 0.42, bounce: 0.16 }}
                        className="absolute inset-0 -z-10 rounded-xl shadow-[0_6px_16px_-6px_rgba(31,20,12,0.4)]"
                        style={{ backgroundColor: pillar.accent }}
                      />
                    ) : null}
                    {pillar.name[lang]}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Scrolltide MIT `drawn.md` self-drawing route indicator on desktop */}
          <div className="relative z-10 mb-6 hidden items-center gap-4 lg:flex" aria-hidden="true">
            <Badge
              dir="ltr"
              variant="outline"
              className="shrink-0 rounded-full border-[#3a2719]/20 bg-[#fbf6ee] px-3 py-1 tabular-nums text-muted-foreground"
            >
              {String(activeIndex + 1).padStart(2, '0')} / 04
            </Badge>
            <svg viewBox="0 0 800 22" className="h-[22px] w-full overflow-visible">
              <path
                d="M 8 11 C 210 2, 390 20, 590 11 C 680 7, 740 11, 792 11"
                fill="none"
                stroke="rgba(58, 39, 25, 0.14)"
                strokeWidth="2.5"
                strokeDasharray="4 7"
                strokeLinecap="round"
              />
              <path
                ref={pathRef}
                pathLength={1}
                d="M 8 11 C 210 2, 390 20, 590 11 C 680 7, 740 11, 792 11"
                fill="none"
                stroke={active.accent}
                strokeWidth="3"
                strokeDasharray="1 1"
                strokeDashoffset="1"
                strokeLinecap="round"
              />
              <g ref={riderRef} transform="translate(8 11)">
                <circle r="9" fill={active.accent} fillOpacity="0.22" />
                <circle r="4.5" fill={active.accent} />
              </g>
            </svg>
          </div>

          <div className="relative z-10">{renderPillarContent()}</div>
        </div>
      </div>
    </section>
  )
}
