/**
 * Pattern 7: Parallax Masked Dual-Frame Gallery
 * Adapted from Scrolltide MIT `patterns/layers.md` (far moves slow, near moves fast).
 * Showcases ALL 6 real uploaded venue photos + supplementary Golan/food/hills frames
 * inside rounded/vignetted lodge frames — NEVER as full-page backgrounds!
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
import { GALLERY_ITEMS, type Lang } from '@/data/siteConfig'
import { drive, lerp } from '@/lib/scroll-engine'
import { cn } from '@/lib/utils'

export function ParallaxGallery({ lang }: { lang: Lang }) {
  const sectionRef = useRef<HTMLElement>(null)
  const colARef = useRef<HTMLDivElement>(null)
  const colBRef = useRef<HTMLDivElement>(null)
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    const section = sectionRef.current
    if (!section || reduce) return
    return drive(section, (p) => {
      if (colARef.current) {
        colARef.current.style.transform = `translate3d(0, ${lerp(18, -22, p)}px, 0)`
      }
      if (colBRef.current) {
        colBRef.current.style.transform = `translate3d(0, ${lerp(-14, 24, p)}px, 0)`
      }
    })
  }, [reduce])

  const selected = selectedIdx !== null ? GALLERY_ITEMS[selectedIdx] : null
  const isRtl = lang === 'he'

  const colA = GALLERY_ITEMS.filter((_, i) => i % 2 === 0)
  const colB = GALLERY_ITEMS.filter((_, i) => i % 2 === 1)

  const renderTile = (item: (typeof GALLERY_ITEMS)[number]) => {
    const idx = GALLERY_ITEMS.findIndex((g) => g.id === item.id)
    return (
      <button
        key={item.id}
        type="button"
        onClick={() => setSelectedIdx(idx)}
        className="group tactile-press relative block w-full overflow-hidden rounded-[1.5rem] border border-[#3a2719]/16 bg-hearth text-start shadow-[0_20px_42px_-18px_rgba(23,15,9,0.3)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber"
      >
        <div className={cn('overflow-hidden', item.span === 'wide' ? 'aspect-[16/10]' : 'aspect-[4/3]')}>
          <img
            src={item.src}
            alt={item.caption[lang]}
            loading="lazy"
            className="size-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.04]"
          />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#17120e]/85 via-[#17120e]/12 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4 text-[#f7efe2]">
          <div className="min-w-0">
            <p className="font-display text-sm font-bold leading-snug sm:text-base">
              {item.caption[lang]}
            </p>
            <p className="mt-0.5 text-[11px] text-[#cbbba5]">{item.kind[lang]}</p>
          </div>
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#17120e]/65 text-[#f0b34f] backdrop-blur-sm transition-transform duration-200 group-hover:scale-105">
            <Expand className="size-4" aria-hidden="true" />
          </span>
        </div>
      </button>
    )
  }

  return (
    <section
      id="gallery"
      ref={sectionRef}
      aria-labelledby="gallery-heading"
      className="surface-plaster relative py-16 sm:py-24"
      style={{ overflowX: 'clip' }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
              className="font-display text-[clamp(2rem,4.6vw,3.2rem)] font-black tracking-[-0.03em] text-foreground"
            />
            <p id="gallery-heading" className="mt-2 text-base text-muted-foreground">
              {lang === 'he'
                ? 'לחצו על כל תמונה להגדלה. תמונות ההמחשה מסומנות בבירור להחלפה.'
                : 'Tap any framed view to inspect up close. Placeholders are clearly labeled for replacement.'}
            </p>
          </div>
          <Badge variant="outline" className="w-fit rounded-full border-[#3a2719]/20 bg-[#fbf6ee] px-3.5 py-1.5 text-xs font-semibold text-[#4e3e32]">
            {lang === 'he' ? `${GALLERY_ITEMS.length} תמונות ממוסגרות` : `${GALLERY_ITEMS.length} framed views`}
          </Badge>
        </div>

        {/* Dual-column Parallax Masked Frames on tablet/desktop */}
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
        <DialogContent className="max-w-4xl border-[#f7efe2]/15 bg-[#17120e] p-4 text-[#f7efe2] sm:p-6">
          {selected ? (
            <>
              <DialogHeader className="text-start">
                <DialogTitle className="font-display text-xl font-bold text-[#f7efe2]">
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
                  className="max-h-[70vh] w-full object-contain"
                />
              </div>
              <div className="flex items-center justify-between gap-2 pt-1">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="min-h-[42px] rounded-full border-[#f7efe2]/20 bg-[#231b15] text-[#f7efe2] hover:bg-[#32261e]"
                  onClick={() =>
                    setSelectedIdx((i) =>
                      i === null ? 0 : (i - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
                    )
                  }
                >
                  {isRtl ? <ChevronRight data-icon="inline-start" /> : <ChevronLeft data-icon="inline-start" />}
                  {lang === 'he' ? 'הקודמת' : 'Prev'}
                </Button>
                <span className="text-xs font-semibold tabular-nums text-[#cbbba5]">
                  {(selectedIdx ?? 0) + 1} / {GALLERY_ITEMS.length}
                </span>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="min-h-[42px] rounded-full border-[#f7efe2]/20 bg-[#231b15] text-[#f7efe2] hover:bg-[#32261e]"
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
