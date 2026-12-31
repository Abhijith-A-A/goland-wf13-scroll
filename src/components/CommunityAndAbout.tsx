/**
 * TRUE 3-Plane About Us (Alan & Chana Frazin), 10% charity commitment,
 * local business sponsorships & olive-branch framed editorial story.
 *   - BG  plane: oversized "NEIGHBORS" watermark + olive ambient glow
 *   - MID plane: olive-branch portrait frame + story copy column drifting opposite
 *   - FG  plane: quote overlay card, value cards & sponsorship CTA gliding ahead!
 */
import { useRef } from 'react'
import { HeartHandshake, Megaphone, Sparkles } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { SplitKineticText } from '@/components/motion/SplitKineticText'
import { RichBrandText } from '@/components/motion/BrandWord'
import { OliveSprig } from '@/components/motion/OliveSprig'
import {
  AmbientLightOrb,
  DepthParallax,
  KineticWatermark,
  TiltFrame,
} from '@/components/motion/DepthPlane'
import { ABOUT_COPY, SPONSORSHIP_NOTE, type Lang } from '@/data/siteConfig'
import { scrollToTarget } from '@/lib/scroll-engine'

export function CommunityAndAbout({ lang }: { lang: Lang }) {
  const sectionRef = useRef<HTMLElement>(null)

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="relative overflow-x-clip bg-[#fbf6ee] py-16 sm:py-24"
    >
      {/* BG Plane */}
      <AmbientLightOrb
        targetRef={sectionRef}
        speed={68}
        className="top-[14%] end-[8%] size-[380px] bg-olive/10"
      />
      <KineticWatermark
        targetRef={sectionRef}
        text={lang === 'he' ? 'שכנים למען שכנים' : 'NEIGHBORS'}
        direction="right"
        isRtl={lang === 'he'}
        className="bottom-[6%] start-[-3%] text-foreground"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* MID + FG Plane: Framed Olive Branch Editorial Portrait */}
          <div data-reveal className="relative lg:col-span-5">
            <TiltFrame maxTilt={2.6}>
              <DepthParallax plane="mid" speed={28} targetRef={sectionRef}>
                <div className="lodge-frame aspect-[4/5] max-h-[460px] w-full">
                  <img
                    src="./generated/olive-branch.jpg"
                    alt={
                      lang === 'he'
                        ? 'ענף זית רענן באור שמש של הגולן'
                        : 'Fresh sunlit olive branch representing the Golan Heights'
                    }
                    className="size-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#17120e]/75 via-transparent to-transparent" />
                </div>
              </DepthParallax>
            </TiltFrame>
            {/* FG Plane: Quote Card glides noticeably ahead of portrait */}
            <DepthParallax
              plane="fg"
              speed={48}
              targetRef={sectionRef}
              className="mt-3 sm:absolute sm:inset-x-4 sm:bottom-4 sm:z-20 sm:mt-0"
            >
              <div className="rounded-2xl border border-[#f7efe2]/20 bg-[#17120e]/88 p-4 text-[#f7efe2] shadow-[0_20px_40px_-14px_rgba(0,0,0,0.55)] backdrop-blur-sm">
                <p className="font-script text-2xl font-bold text-[#f0b34f]">
                  {lang === 'he'
                    ? 'האם היינו מביאים לכאן את הילדים שלנו?'
                    : 'Would we bring our own kids here?'}
                </p>
                <p className="mt-1 text-xs text-[#e0cfb7]">
                  {lang === 'he'
                    ? 'השאלה שמנחה כל החלטה שלנו — אלן וחנה פרזין'
                    : 'The question behind every decision — Alan & Chana Frazin'}
                </p>
              </div>
            </DepthParallax>
          </div>

          {/* Story Copy */}
          <DepthParallax
            plane="mid"
            speed={-18}
            targetRef={sectionRef}
            className="flex flex-col gap-5 lg:col-span-7"
          >
            <div data-reveal style={{ '--i': 1 } as React.CSSProperties} className="flex flex-col gap-5">
              <OliveSprig className="w-16 text-olive" />
              <SplitKineticText
                as="h2"
                text={ABOUT_COPY.heading[lang]}
                inViewOnly
                className="font-display text-[clamp(1.9rem,4.6vw,3.1rem)] font-black tracking-[-0.03em] text-foreground"
              />
              <p id="about-heading" className="text-base leading-relaxed text-[#2d221b] sm:text-lg">
                <RichBrandText text={ABOUT_COPY.p1[lang]} />
              </p>
              <p className="text-base leading-relaxed text-muted-foreground">
                {ABOUT_COPY.p2[lang]}
              </p>

              {/* FG Plane: Value cards */}
              <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
                <DepthParallax plane="fg" speed={24} targetRef={sectionRef}>
                  <Card className="flex h-full flex-row items-start gap-3 rounded-2xl border-[#3a2719]/14 bg-[#f6efe4] p-4 shadow-[0_10px_24px_-12px_rgba(31,20,12,0.2)]">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-olive text-[#f7efe2]">
                      <HeartHandshake className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-sm font-bold text-foreground">
                        {lang === 'he' ? '10% לתרומה לקהילה' : '10% to charity'}
                      </h3>
                      <p className="mt-0.5 text-xs leading-snug text-muted-foreground">
                        {lang === 'he'
                          ? 'מתזרים המזומנים החיובי שלנו, בחירה מקומית.'
                          : 'Of our positive cash flow, built for residents.'}
                      </p>
                    </div>
                  </Card>
                </DepthParallax>

                <DepthParallax plane="fg" speed={36} targetRef={sectionRef}>
                  <Card className="flex h-full flex-row items-start gap-3 rounded-2xl border-[#3a2719]/14 bg-[#f6efe4] p-4 shadow-[0_10px_24px_-12px_rgba(31,20,12,0.2)]">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-amber text-[#fffaf2]">
                      <Sparkles className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-sm font-bold text-foreground">
                        {lang === 'he' ? 'קונים ומעסיקים מקומית' : 'Hire & buy locally'}
                      </h3>
                      <p className="mt-0.5 text-xs leading-snug text-muted-foreground">
                        {lang === 'he'
                          ? 'שעות שומרות שבת ומטבח גלאט כשר.'
                          : 'Shabbat-observant hours & Glatt kosher kitchen.'}
                      </p>
                    </div>
                  </Card>
                </DepthParallax>
              </div>

              {/* Local Business Sponsorships */}
              <div className="mt-2 flex flex-col gap-3 rounded-2xl border border-[#3a2719]/14 bg-[#ede1cf]/70 p-4 shadow-[0_10px_22px_-14px_rgba(31,20,12,0.18)] sm:flex-row sm:items-center sm:justify-between sm:p-5">
                <div className="flex items-start gap-3">
                  <Megaphone className="mt-0.5 size-5 shrink-0 text-clay" aria-hidden="true" />
                  <p className="text-sm leading-relaxed text-[#2d221b]">
                    {SPONSORSHIP_NOTE[lang]}
                  </p>
                </div>
                <Button
                  variant="outline"
                  onClick={() => scrollToTarget('#contact')}
                  className="tactile-press min-h-[46px] w-full shrink-0 rounded-full border-[#3a2719]/24 bg-[#fbf6ee] px-5 font-bold text-foreground hover:bg-[#fffaf2] sm:w-auto"
                >
                  {lang === 'he' ? 'דברו איתנו' : 'Contact Us'}
                </Button>
              </div>
            </div>
          </DepthParallax>
        </div>
      </div>
    </section>
  )
}
