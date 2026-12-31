/**
 * Pattern 1: TRUE 3-Plane Curtain / Iris Hero Unveil + Split Kinetic Headline
 * Adapted from Scrolltide MIT `patterns/layers.md` + `patterns/engine.md` and
 * Motion Primitives `TextEffect` (MIT).
 *
 *   BG  plane: oversized kinetic "GOLAN HEIGHTS" watermark + warm amber tungsten orb
 *   MID plane: framed bowling-lanes window (inner photo counter-parallax + pointer tilt) + headline block
 *   FG  plane: opening badge, interactive CTAs, top venue chip & floating Golan-Galilee card gliding ahead
 */
import { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDownRight, ArrowDownLeft, CalendarDays, Compass } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { BrandWord, RichBrandText } from '@/components/motion/BrandWord'
import { Magnetic } from '@/components/motion/MagneticButton'
import { SplitKineticText } from '@/components/motion/SplitKineticText'
import { OliveSprig } from '@/components/motion/OliveSprig'
import { AmbientLightOrb, KineticWatermark, TiltFrame } from '@/components/motion/DepthPlane'
import { HERO_COPY, SITE_META, type Lang } from '@/data/siteConfig'
import { drive, easeOutCubic, lerp, range, scrollToTarget } from '@/lib/scroll-engine'

interface HeroCurtainProps {
  lang: Lang
  onOpenBooking: (preset?: string) => void
}

export function HeroCurtain({ lang, onOpenBooking }: HeroCurtainProps) {
  const stageRef = useRef<HTMLElement>(null)
  const frameRef = useRef<HTMLDivElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)
  const topChipRef = useRef<HTMLDivElement>(null)
  const hillsRef = useRef<HTMLDivElement>(null)
  const textColRef = useRef<HTMLDivElement>(null)
  const badgeRef = useRef<HTMLDivElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    const stage = stageRef.current
    if (!stage || reduce) return
    const isMobile = window.innerWidth < 768
    const m = isMobile ? 0.42 : 1

    return drive(stage, (p) => {
      const e = easeOutCubic(range(p, 0, 0.9))
      // MID plane: framed lodge window subtle iris + vertical parallax + inner photo counter-pan
      if (frameRef.current) {
        frameRef.current.style.clipPath = `inset(${lerp(0, 1.4, e)}% ${lerp(0, 1.4, e)}% ${lerp(0, 1.8, e)}% ${lerp(0, 1.4, e)}% round ${lerp(24, 30, e)}px)`
        frameRef.current.style.transform = `translate3d(0, ${lerp(0, -34 * m, p)}px, 0) scale(${lerp(1, 0.985, p)})`
      }
      if (imgRef.current) {
        imgRef.current.style.transform = `scale(${lerp(1.12, 1.0, p)}) translate3d(0, ${lerp(-10 * m, 46 * m, p)}px, 0)`
      }
      // MID plane: text column moves distinctly slower than FG CTAs
      if (textColRef.current) {
        textColRef.current.style.transform = `translate3d(0, ${lerp(0, -24 * m, p)}px, 0)`
      }
      // FG plane: interactive badges, CTAs, and floating inset card visibly glide AHEAD!
      if (badgeRef.current) {
        badgeRef.current.style.transform = `translate3d(0, ${lerp(0, -48 * m, p)}px, 0)`
      }
      if (ctaRef.current) {
        ctaRef.current.style.transform = `translate3d(0, ${lerp(0, -56 * m, p)}px, 0)`
      }
      if (topChipRef.current) {
        topChipRef.current.style.transform = `translate3d(0, ${lerp(0, -22 * m, p)}px, 0)`
      }
      if (hillsRef.current) {
        const xShift = isMobile ? 0 : lang === 'he' ? lerp(0, 26, p) : lerp(0, -26, p)
        hillsRef.current.style.transform = `translate3d(${xShift}px, ${lerp(0, -92 * m, p)}px, 0) rotate(${isMobile ? 0 : lerp(0, lang === 'he' ? 1.8 : -1.8, p)}deg)`
      }
    })
  }, [lang, reduce])

  const ArrowIcon = lang === 'he' ? ArrowDownLeft : ArrowDownRight

  return (
    <section
      id="home"
      ref={stageRef}
      className="surface-plaster relative overflow-x-clip pt-[76px] pb-10 sm:pt-24 sm:pb-20 lg:pt-28 lg:pb-28"
    >
      {/* BG Plane: Ambient tungsten glow + oversized Golan watermark */}
      <AmbientLightOrb
        targetRef={stageRef}
        speed={75}
        className="top-[-8%] start-[10%] size-[380px] bg-amber/20 sm:size-[540px]"
      />
      <AmbientLightOrb
        targetRef={stageRef}
        speed={-52}
        className="end-[6%] bottom-[2%] size-[320px] bg-olive/14 sm:size-[460px]"
      />
      <KineticWatermark
        targetRef={stageRef}
        text={lang === 'he' ? 'רמת הגולן' : 'GOLAN HEIGHTS'}
        isRtl={lang === 'he'}
        className="top-[18%] start-[-4%] text-foreground"
      />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-6 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Copy Column (MID + FG split) */}
        <div
          ref={textColRef}
          className="relative z-10 flex flex-col items-start gap-3 will-change-transform sm:gap-5 lg:col-span-5"
        >
          {/* FG Plane: Opening badge & Katzrin location chip */}
          <div ref={badgeRef} className="will-change-transform">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
              className="flex flex-wrap items-center gap-2 sm:gap-2.5"
            >
              <Badge className="rounded-full bg-olive px-3 py-1.5 text-xs font-semibold text-[#f7efe2] shadow-[0_8px_18px_-8px_rgba(52,78,57,0.6)] hover:bg-olive sm:px-3.5">
                {SITE_META.openingBanner[lang]}
              </Badge>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-clay">
                <Compass className="size-3.5" aria-hidden="true" />
                {lang === 'he' ? 'קניון דלק, קצרין' : 'Delek Mall, Katzrin'}
              </span>
            </motion.div>
          </div>

          <div className="flex flex-col gap-1.5 sm:gap-2">
            <h1 className="font-display text-[clamp(2.55rem,11vw,5.4rem)] leading-[0.94] font-black tracking-[-0.035em] text-foreground">
              <BrandWord />
            </h1>
            <SplitKineticText
              as="p"
              text={SITE_META.tagline[lang]}
              delay={0.14}
              className={
                lang === 'he'
                  ? 'font-script text-[clamp(2.05rem,6vw,3.2rem)] leading-[1.08] font-bold text-amber'
                  : 'font-script text-[clamp(1.75rem,5vw,2.75rem)] leading-tight font-bold text-amber'
              }
            />
          </div>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24, ease: [0.23, 1, 0.32, 1] }}
            className="max-w-[52ch] text-[0.96rem] leading-relaxed font-medium text-[#2d221b] sm:text-lg"
          >
            <RichBrandText text={HERO_COPY.lead[lang]} />
          </motion.p>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.34, ease: [0.23, 1, 0.32, 1] }}
            className="hidden max-w-[54ch] text-[0.95rem] leading-relaxed text-muted-foreground sm:block"
          >
            {HERO_COPY.body[lang]}
          </motion.p>

          {/* FG Plane: Interactive CTAs gliding ahead */}
          <div ref={ctaRef} className="w-full will-change-transform sm:w-auto">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.44, ease: [0.23, 1, 0.32, 1] }}
              className="flex w-full flex-wrap items-center gap-2.5 pt-1 sm:w-auto sm:gap-3 lg:flex-nowrap"
            >
              <Magnetic intensity={0.22}>
                <Button
                  size="lg"
                  onClick={() => onOpenBooking('birthday')}
                  className="tactile-press h-12 rounded-full bg-amber px-5 text-[0.9rem] font-bold whitespace-nowrap text-[#fffaf2] shadow-[0_14px_30px_-10px_rgba(196,116,29,0.72)] hover:bg-[#a65f14] sm:px-6 sm:text-[0.96rem]"
                >
                  <CalendarDays data-icon="inline-start" />
                  {HERO_COPY.primaryCta[lang]}
                </Button>
              </Magnetic>
              <Button
                size="lg"
                variant="outline"
                onClick={() => onOpenBooking('corporate')}
                className="tactile-press h-12 rounded-full border-[#3a2719]/24 bg-[#fbf6ee] px-4 text-[0.9rem] font-bold whitespace-nowrap text-foreground shadow-[0_4px_12px_-6px_rgba(31,20,12,0.18)] hover:bg-[#ede1cf] sm:px-5 sm:text-[0.95rem]"
              >
                {HERO_COPY.secondaryCta[lang]}
              </Button>
              <Button
                size="lg"
                variant="ghost"
                onClick={() => scrollToTarget('#prices')}
                className="tactile-press h-11 rounded-full px-3 text-[0.88rem] font-bold whitespace-nowrap text-olive hover:bg-olive/10 sm:h-12 sm:px-3.5 sm:text-[0.94rem]"
              >
                {HERO_COPY.tertiaryCta[lang]}
                <ArrowIcon data-icon="inline-end" />
              </Button>
            </motion.div>
          </div>

          <div className="hidden items-center gap-3 pt-2 text-sm text-muted-foreground sm:flex">
            <OliveSprig className="w-12 text-olive" />
            <span className="font-medium">{HERO_COPY.scriptNote[lang]}</span>
          </div>
        </div>

        {/* MID + FG Framed Hero Media Stage */}
        <div className="relative lg:col-span-7">
          <TiltFrame maxTilt={2.6}>
            <motion.div
              initial={
                reduce
                  ? { opacity: 1 }
                  : { opacity: 0.92, clipPath: 'inset(10% 8% 10% 8% round 32px)' }
              }
              animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 24px)' }}
              transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
              ref={frameRef}
              className="lodge-frame aspect-[16/10] w-full will-change-transform lg:aspect-[16/10.5]"
            >
              <img
                ref={imgRef}
                src="./assets/bowling-lanes-lodge.jpg"
                alt={
                  lang === 'he'
                    ? 'עשרת מסלולי הבאולינג של GO.Land בתוך מבנה עץ ואבן בזלת המשקיף להרי הגולן'
                    : 'GO.Land bowling lanes inside a warm reclaimed timber and basalt lodge overlooking the Golan hills'
                }
                width={2000}
                height={1116}
                fetchPriority="high"
                className="size-full object-cover object-center will-change-transform"
              />
              {/* FG Plane inside frame: top bar glides ahead */}
              <div
                ref={topChipRef}
                className="pointer-events-none absolute inset-x-0 top-0 flex flex-wrap items-center justify-between gap-2 bg-gradient-to-b from-[#17120e]/78 via-[#17120e]/28 to-transparent p-3.5 pb-8 text-[#f7efe2] will-change-transform sm:p-5 sm:pb-10"
              >
                <p className="font-display text-[11px] font-bold drop-shadow sm:text-sm">
                  {lang === 'he'
                    ? '10 מסלולים · VR · לייזר טאג · גלאט כשר'
                    : '10 Lanes · VR · Laser Tag · Glatt Kosher'}
                </p>
                <span className="rounded-full border border-[#f7efe2]/28 bg-[#17120e]/65 px-2.5 py-1 text-[11px] font-bold tabular-nums backdrop-blur-sm sm:px-3 sm:text-xs">
                  {lang === 'he' ? (
                    <>
                      <bdi dir="ltr">₪35–₪40</bdi> למשחק
                    </>
                  ) : (
                    '₪35–₪40 / game'
                  )}
                </span>
              </div>
            </motion.div>
          </TiltFrame>

          {/* Mobile secondary paragraph below photo for balanced above-the-fold */}
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:hidden">
            {HERO_COPY.body[lang]}
          </p>

          {/* FG Plane: Layered floating Golan-to-Galilee window inset card gliding fastest */}
          <div
            ref={hillsRef}
            className="mt-4 flex items-center gap-3 rounded-2xl border border-[#3a2719]/16 bg-[#fbf6ee] p-2.5 shadow-[0_24px_48px_-14px_rgba(31,20,12,0.32)] will-change-transform sm:absolute sm:-bottom-10 sm:z-20 sm:mt-0 sm:w-[285px] sm:p-3 lg:w-[315px]"
            style={
              lang === 'he'
                ? { left: '1.25rem' }
                : { right: '1.25rem' }
            }
          >
            <div className="size-14 shrink-0 overflow-hidden rounded-xl bg-hearth sm:size-[72px]">
              <img
                src="./generated/golan-galilee.jpg"
                alt={
                  lang === 'he'
                    ? 'מבט מרמת הגולן אל הכנרת'
                    : 'View from the Golan Heights toward the Sea of Galilee'
                }
                className="size-full object-cover"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-display text-sm font-bold text-foreground">
                {lang === 'he' ? 'בלי לנסוע לטבריה' : 'Right here in the Golan'}
              </p>
              <p className="text-xs leading-snug text-muted-foreground">
                {lang === 'he'
                  ? 'תרומה של 10% מהתזרים החיובי לצדקה.'
                  : '10% of positive cash flow goes to charity.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
