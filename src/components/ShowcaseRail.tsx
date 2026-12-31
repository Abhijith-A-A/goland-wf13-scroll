/**
 * Pattern 3: Horizontal Glide Showcase Rail
 *  - Desktop (>=1024px): Scrolltide MIT `patterns/reel.md` pinned vertical-to-horizontal
 *    showcase rail with focus-line scale/opacity modulation and counter-parallax images!
 *    Mirrors travel direction gracefully in Hebrew RTL mode!
 *  - Mobile (<1024px): Buttery native touch-swipe `embla-carousel-react` (MIT) with
 *    RTL direction mirroring, peek cards, and progress dots!
 */
import { useCallback, useEffect, useRef, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SplitKineticText } from '@/components/motion/SplitKineticText'
import { SHOWCASE_RAIL, type Lang } from '@/data/siteConfig'
import { clamp, drive, range } from '@/lib/scroll-engine'
import { cn } from '@/lib/utils'

export function ShowcaseRail({ lang }: { lang: Lang }) {
  const isRtl = lang === 'he'
  const stageRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLOListElement>(null)
  const cardRefs = useRef<(HTMLLIElement | null)[]>([])
  const imgRefs = useRef<(HTMLImageElement | null)[]>([])
  const barRef = useRef<HTMLSpanElement>(null)
  const [activeSlide, setActiveSlide] = useState(0)

  // Embla mobile swipe carousel (re-initializes cleanly when RTL/LTR direction switches!)
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'start',
    direction: isRtl ? 'rtl' : 'ltr',
    containScroll: 'trimSnaps',
    dragFree: false,
  })
  const [emblaIndex, setEmblaIndex] = useState(0)

  useEffect(() => {
    if (!emblaApi) return
    const onSelect = () => setEmblaIndex(emblaApi.selectedScrollSnap())
    onSelect()
    emblaApi.on('select', onSelect)
    emblaApi.on('reInit', onSelect)
    return () => {
      emblaApi.off('select', onSelect)
      emblaApi.off('reInit', onSelect)
    }
  }, [emblaApi])

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi])

  // Desktop pinned vertical-to-horizontal rail (Scrolltide MIT patterns/reel.md)
  useEffect(() => {
    const stage = stageRef.current
    const track = trackRef.current
    if (!stage || !track) return

    const mq = window.matchMedia('(min-width: 1024px)')
    if (!mq.matches) return

    const FOCUS = isRtl ? 0.4 : 0.6

    return drive(stage, (p) => {
      const vw = window.innerWidth
      const k = range(p, 0.04, 0.96)
      const maxTravel = Math.max(0, track.scrollWidth - vw * 0.72)
      // Direction flips cleanly for Hebrew RTL vs English LTR
      const tx = isRtl ? k * maxTravel : -k * maxTravel
      track.style.transform = `translate3d(${tx}px, 0, 0)`

      const rects = cardRefs.current.map((c) => c?.getBoundingClientRect() ?? null)
      let nearest = 0
      let best = Infinity
      rects.forEach((r, i) => {
        if (!r) return
        const off = (r.left + r.width / 2 - vw * FOCUS) / vw
        const a = clamp(Math.abs(off) * 1.45)
        const card = cardRefs.current[i]
        const img = imgRefs.current[i]
        if (card) {
          card.style.opacity = String(1 - a * 0.36)
          card.style.transform = `scale(${1 - a * 0.055})`
        }
        if (img) {
          img.style.transform = `translate3d(${off * -46}px, 0, 0) scale(1.13)`
        }
        if (Math.abs(off) < best) {
          best = Math.abs(off)
          nearest = i
        }
      })
      if (barRef.current) barRef.current.style.transform = `scaleX(${k})`
      setActiveSlide((prev) => (prev === nearest ? prev : nearest))
    })
  }, [isRtl])

  return (
    <section
      id="showcase"
      ref={stageRef}
      aria-labelledby="showcase-heading"
      className="surface-hearth relative py-14 lg:h-[290svh] lg:py-0"
      style={{ overflowX: 'clip' }}
    >
      {/* Desktop Pinned Stage */}
      <div className="hidden lg:sticky lg:top-0 lg:flex lg:h-[100svh] lg:flex-col lg:justify-center lg:overflow-x-clip">
        <div className="mx-auto mb-8 flex w-full max-w-7xl items-end justify-between px-8">
          <div className="max-w-xl">
            <SplitKineticText
              as="h2"
              text={
                lang === 'he'
                  ? 'מצהרי אמצע שבוע ועד ערב שבת'
                  : 'Weekday afternoons to Erev Shabbat'
              }
              inViewOnly
              className="font-display text-4xl font-black tracking-[-0.03em] text-[#f7efe2] xl:text-5xl"
            />
            <p id="showcase-heading" className="mt-2.5 text-base text-[#cbbba5]">
              {lang === 'he'
                ? 'גללו לאט — כל רגע, מבצע ופינה מחכים תחת אותה קורת גג.'
                : 'Scroll sideways through our weekly specials, arenas, and reserved party spaces.'}
            </p>
          </div>
          <div className="flex items-center gap-3 text-sm tabular-nums text-[#f0b34f]">
            <span dir="ltr" className="font-display font-bold">
              {String(activeSlide + 1).padStart(2, '0')} / {String(SHOWCASE_RAIL.length).padStart(2, '0')}
            </span>
            <span className="relative h-1 w-28 overflow-hidden rounded-full bg-[#f7efe2]/15">
              <span
                ref={barRef}
                className="absolute inset-0 block bg-[#f0b34f]"
                style={{
                  transformOrigin: isRtl ? 'right center' : 'left center',
                  transform: 'scaleX(0.1)',
                }}
              />
            </span>
          </div>
        </div>

        <ol
          ref={trackRef}
          className="flex gap-7 ps-[max(2rem,calc((100vw-80rem)/2+2rem))] pe-24 will-change-transform"
        >
          {SHOWCASE_RAIL.map((slide, i) => (
            <li
              key={slide.id}
              ref={(el) => {
                cardRefs.current[i] = el
              }}
              className="w-[370px] shrink-0 origin-bottom rounded-3xl border border-[#f7efe2]/12 bg-[#231b15] p-4 shadow-[0_28px_60px_-20px_rgba(0,0,0,0.65)] will-change-transform xl:w-[410px]"
            >
              <div className="aspect-[16/10] overflow-hidden rounded-2xl bg-[#17120e]">
                <img
                  ref={(el) => {
                    imgRefs.current[i] = el
                  }}
                  src={slide.image}
                  alt={slide.alt[lang]}
                  loading="lazy"
                  className="size-full object-cover will-change-transform"
                />
              </div>
              <div className="mt-4 flex flex-col gap-1.5 px-1 pb-1">
                <span className="text-xs font-bold tracking-wide text-[#f0b34f] tabular-nums">
                  {slide.priceOrMeta[lang]}
                </span>
                <h3 className="font-display text-2xl font-bold text-[#f7efe2]">
                  {slide.label[lang]}
                </h3>
                <p className="text-sm leading-relaxed text-[#cbbba5]">
                  {slide.desc[lang]}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {/* Mobile / Tablet Buttery Native Embla Carousel */}
      <div className="px-4 sm:px-6 lg:hidden">
        <div className="mb-6 flex items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-3xl font-black tracking-[-0.025em] text-[#f7efe2]">
              {lang === 'he' ? 'רגעים ב-GO.Land' : 'Inside GO.Land'}
            </h2>
            <p className="mt-1 text-sm text-[#cbbba5]">
              {lang === 'he' ? 'החליקו הצידה לכל האטרקציות והמבצעים' : 'Swipe through specials, arenas & spaces'}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-1.5">
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={scrollPrev}
              aria-label={lang === 'he' ? 'קודם' : 'Previous slide'}
              className="tactile-press size-11 rounded-full border-[#f7efe2]/20 bg-[#231b15] text-[#f7efe2] hover:bg-[#32261e]"
            >
              {isRtl ? <ChevronRight /> : <ChevronLeft />}
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={scrollNext}
              aria-label={lang === 'he' ? 'הבא' : 'Next slide'}
              className="tactile-press size-11 rounded-full border-[#f7efe2]/20 bg-[#231b15] text-[#f7efe2] hover:bg-[#32261e]"
            >
              {isRtl ? <ChevronLeft /> : <ChevronRight />}
            </Button>
          </div>
        </div>

        <div ref={emblaRef} className="overflow-hidden">
          <div className="flex gap-4">
            {SHOWCASE_RAIL.map((slide) => (
              <article
                key={`embla-${slide.id}`}
                className="w-[84vw] max-w-[340px] shrink-0 rounded-3xl border border-[#f7efe2]/12 bg-[#231b15] p-3.5 shadow-[0_20px_44px_-16px_rgba(0,0,0,0.55)] sm:w-[360px]"
              >
                <div className="aspect-[16/10] overflow-hidden rounded-2xl bg-[#17120e]">
                  <img
                    src={slide.image}
                    alt={slide.alt[lang]}
                    className="size-full object-cover"
                  />
                </div>
                <div className="mt-3.5 flex flex-col gap-1.5 px-1 pb-1">
                  <span className="text-xs font-bold tabular-nums text-[#f0b34f]">
                    {slide.priceOrMeta[lang]}
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#f7efe2]">
                    {slide.label[lang]}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#cbbba5]">
                    {slide.desc[lang]}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Dots */}
        <div className="mt-5 flex justify-center gap-2" role="tablist" aria-label="Slides">
          {SHOWCASE_RAIL.map((s, i) => (
            <button
              key={`dot-${s.id}`}
              type="button"
              role="tab"
              aria-selected={emblaIndex === i}
              aria-label={`${i + 1} / ${SHOWCASE_RAIL.length}`}
              onClick={() => emblaApi?.scrollTo(i)}
              className={cn(
                'h-2.5 rounded-full transition-[width,background-color] duration-250',
                emblaIndex === i ? 'w-7 bg-[#f0b34f]' : 'w-2.5 bg-[#f7efe2]/25',
              )}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
