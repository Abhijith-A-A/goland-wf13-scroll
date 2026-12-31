/**
 * Pattern 7: TRUE 3-Plane Parallax Masked Dual-Frame Gallery
 *   - BG  plane: oversized "THE LODGE" watermark + warm amber ambient orb
 *   - MID plane: Column A & Column B counter-drifting at distinct rates + inner photo vertical pan!
 *   - FG  plane: floating caption strip & expand button gliding ahead of each photo!
 *   - Showcases ALL 6 real uploaded venue photos + supplementary frames (never full-page bg!).
 */
import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { Expand, ChevronLeft, ChevronRight } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { SplitKineticText } from '@/components/motion/SplitKineticText'
import { AmbientLightOrb, KineticWatermark, TiltFrame } from '@/components/motion/DepthPlane'
import { GALLERY_ITEMS, type Lang } from '@/data/siteConfig'
import { drive, lerp } from '@/lib/scroll-engine'
import { cn } from '@/lib/utils'

export function ParallaxGallery({ lang }: { lang: Lang }) {
  const sectionRef = useRef<HTMLElement>(null)
  const colARef = useRef<HTMLDivElement>(null)
  const colBRef = useRef<HTMLDivElement>(null)
  const imgRefs = useRef<(HTMLImageElement | null)[]>([])
  const captionRefs = useRef<(HTMLDivElement | null)[]>([])
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    const section = sectionRef.current
    if (!section || reduce) return
    const isMobile = window.innerWidth < 768
    const m = isMobile ? 0.36 : 1

    return drive(section, (p) => {
      // MID plane: opposite column parallax
      if (colARef.current) {
        colARef.current.style.transform = `translate3d(0, ${lerp(28 * m, -36 * m, p)}px, 0)`
      }
      if (colBRef.current) {
        colBRef.current.style.transform = `translate3d(0, ${lerp(-20 * m, 38 * m, p)}px, 0)`
      }
      // Inner image counter-parallax pan
      imgRefs.current.forEach((img, idx) => {
        if (!img) return
        const dir = idx % 2 === 0 ? 1 : -1
        img.style.transform = `translate3d(0, ${lerp(-18 * m * dir, 18 * m * dir, p)}px, 0) scale(1.09)`
      })
      // FG plane: caption strips + expand buttons visibly glide ahead
      captionRefs.current.forEach((cap, idx) => {
        if (!cap) return
        const factor = idx % 2 === 0 ? 16 : 24
        cap.style.transform = `translate3d(0, ${lerp(factor * m, -factor * m, p)}px, 0)`
      })
    })
  }, [reduce])

  const selected = selectedIdx !== null ? GALLERY_ITEMS[selectedIdx] : null
  const isRtl = lang === 'he'

  const colA = GALLERY_ITEMS.filter((_, i) => i % 2 === 0)
  const colB = GALLERY_ITEMS.filter((_, i) => i % 2 === 1)

  const renderTile = (item: (typeof GALLERY_ITEMS)[number]) => {
    const idx = GALLERY_ITEMS.findIndex((g) => g.id === item.id)
    return (
      <TiltFrame key={item.id} maxTilt={2.4}>
        <button
          type="button"
          onClick={() => setSelectedIdx(idx)}
          className="group tactile-press relative block w-full overflow-hidden rounded-[1.5rem] border border-[#3a2719]/16 bg-hearth text-start shadow-[0_22px_46px_-18px_rgba(23,15,9,0.34)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber"
        >
          <div className={cn('overflow-hidden', item.span === 'wide' ? 'aspect-[16/10]' : 'aspect-[4/3]')}>
            <img
              ref={(el) => {
                imgRefs.current[idx] = el
              }}
              src={item.src}
              alt={item.caption[lang]}
              className="size-full object-cover will-change-transform"
            />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#17120e]/85 via-[#17120e]/12 to-transparent" />
          <div
            ref={(el) => {
              captionRefs.current[idx] = el
            }}
            className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4 text-[#f7efe2] will-change-transform"
          >
            <div className="min-w-0">
              <p className="font-display text-sm font-bold leading-snug sm:text-base">
                {item.caption[lang]}
              </p>
              <p className="mt-0.5 text-[11px] text-[#cbbba5]">{item.kind[lang]}</p>
            </div>
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#17120e]/70 text-[#f0b34f] backdrop-blur-sm transition-transform duration-200 group-hover:scale-105">
              <Expand className="size-4" aria-hidden="true" />
            </span>
          </div>
        </button>
      </TiltFrame>
    )
  }

  return (
    <section
      id="gallery"
      ref={sectionRef}
      aria-labelledby="gallery-heading"
      className="surface-plaster relative overflow-x-clip py-16 sm:py-24"
    >
      {/* BG Plane */}
      <AmbientLightOrb
        targetRef={sectionRef}
        speed={75}
        className="top-[24%] start-[12%] size-[420px] bg-amber/12"
      />
      <KineticWatermark
        targetRef={sectionRef}
        text={lang === 'he' ? 'המתחם שלנו' : 'THE LODGE'}
        direction="left"
        isRtl={isRtl}
        className="top-[6%] end-[-2%] text-foreground"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-3 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <SplitKineticText
              as="h2"
              text={
                lang === 'he'
                  ? 'אבן בזלת, עץ חם ואור זהב.'
                  : 'Timber beams, basalt stone, golden light.'
              }
              inViewOnly
              className="font-display text-[clamp(1.9rem,4.6vw,3.2rem)] font-black tracking-[-0.03em] text-foreground"
            />
            <p id="gallery-heading" className="mt-2 text-sm text-muted-foreground sm:text-base">
              {lang === 'he'
                ? 'לחצו על כל תמונה להגדלה. תמונות ההמחשה מסומנות בבירור להחלפה.'
                : 'Tap any framed view to inspect up close. Placeholders are clearly labeled for replacement.'}
            </p>
          </div>
          <Badge variant="outline" className="w-fit rounded-full border-[#3a2719]/20 bg-[#fbf6ee] px-3.5 py-1.5 text-xs font-semibold text-[#4e3e32]">
            {lang === 'he' ? `${GALLERY_ITEMS.length} תמונות ממוסגרות` : `${GALLERY_ITEMS.length} framed views`}
          </Badge>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-7">
          <div ref={colARef} className="flex flex-col gap-5 will-change-transform lg:gap-7">
            {colA.map((item) => renderTile(item))}
          </div>
          <div ref={colBRef} className="flex flex-col gap-5 will-change-transform md:pt-12 lg:gap-7">
            {colB.map((item) => renderTile(item))}
          </div>
        </div>
      </div>

      {/* Lightbox Dialog */}
      <Dialog open={selectedIdx !== null} onOpenChange={(open) => !open && setSelectedIdx(null)}>
        <DialogContent className="max-w-[94vw] border-[#f7efe2]/15 bg-[#17120e] p-4 text-[#f7efe2] sm:max-w-4xl sm:p-6">
          {selected ? (
            <>
              <DialogHeader className="text-start">
                <DialogTitle className="font-display text-lg font-bold text-[#f7efe2] sm:text-xl">
                  {selected.caption[lang]}
                </DialogTitle>
                <DialogDescription className="text-[#cbbba5]">
                  {selected.kind[lang]}
                </DialogDescription>
              </DialogHeader>
              <div className="relative overflow-hidden rounded-2xl bg-black">
                <img
                  src={selected.src}
                  alt={selected.caption[lang]}
                  className="max-h-[68vh] w-full object-contain"
                />
              </div>
              <div className="flex items-center justify-between gap-2 pt-1">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="min-h-[44px] rounded-full border-[#f7efe2]/20 bg-[#231b15] px-4 text-[#f7efe2] hover:bg-[#32261e]"
                  onClick={() =>
                    setSelectedIdx((i) =>
                      i === null ? 0 : (i - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
                    )
                  }
                >
                  {isRtl ? <ChevronRight data-icon="inline-start" /> : <ChevronLeft data-icon="inline-start" />}
                  {lang === 'he' ? 'הקודמת' : 'Prev'}
                </Button>
                <span dir="ltr" className="text-xs font-semibold tabular-nums text-[#cbbba5]">
                  {(selectedIdx ?? 0) + 1} / {GALLERY_ITEMS.length}
                </span>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="min-h-[44px] rounded-full border-[#f7efe2]/20 bg-[#231b15] px-4 text-[#f7efe2] hover:bg-[#32261e]"
                  onClick={() =>
                    setSelectedIdx((i) =>
                      i === null ? 0 : (i + 1) % GALLERY_ITEMS.length,
                    )
                  }
                >
                  {lang === 'he' ? 'הבאה' : 'Next'}
                  {isRtl ? <ChevronLeft data-icon="inline-end" /> : <ChevronRight data-icon="inline-end" />}
                </Button>
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  )
}
