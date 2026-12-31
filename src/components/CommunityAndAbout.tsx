/**
 * About Us (Alan & Chana Frazin), 10% charity commitment, local business sponsorship,
 * and olive-branch framed editorial story.
 */
import { HeartHandshake, Megaphone, Sparkles } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { SplitKineticText } from '@/components/motion/SplitKineticText'
import { RichBrandText } from '@/components/motion/BrandWord'
import { OliveSprig } from '@/components/motion/OliveSprig'
import { ABOUT_COPY, SPONSORSHIP_NOTE, type Lang } from '@/data/siteConfig'
import { scrollToTarget } from '@/lib/scroll-engine'

export function CommunityAndAbout({ lang }: { lang: Lang }) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative bg-[#fbf6ee] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Framed Olive Branch Editorial Portrait */}
          <div data-reveal className="relative lg:col-span-5">
            <div className="lodge-frame aspect-[4/5] max-h-[460px] w-full">
              <img
                src="./generated/olive-branch.jpg"
                alt={
                  lang === 'he'
                    ? 'ענף זית רענן באור שמש של הגולן'
                    : 'Fresh sunlit olive branch representing the Golan Heights'
                }
                loading="lazy"
                className="size-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#17120e]/75 via-transparent to-transparent" />
              <div className="absolute bottom-4 start-4 end-4 rounded-2xl border border-[#f7efe2]/20 bg-[#17120e]/70 p-4 text-[#f7efe2] backdrop-blur-sm">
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
            </div>
          </div>

          {/* Story Copy */}
          <div data-reveal style={{ '--i': 1 } as React.CSSProperties} className="flex flex-col gap-5 lg:col-span-7">
            <OliveSprig className="w-16 text-olive" />
            <SplitKineticText
              as="h2"
              text={ABOUT_COPY.heading[lang]}
              inViewOnly
              className="font-display text-[clamp(2rem,4.6vw,3.1rem)] font-black tracking-[-0.03em] text-foreground"
            />
            <p id="about-heading" className="text-base leading-relaxed text-[#2d221b] sm:text-lg">
              <RichBrandText text={ABOUT_COPY.p1[lang]} />
            </p>
            <p className="text-base leading-relaxed text-muted-foreground">
              {ABOUT_COPY.p2[lang]}
            </p>

            <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
              <Card className="flex flex-row items-start gap-3 rounded-2xl border-[#3a2719]/14 bg-[#f6efe4] p-4 shadow-[0_6px_18px_-10px_rgba(31,20,12,0.16)]">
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

              <Card className="flex flex-row items-start gap-3 rounded-2xl border-[#3a2719]/14 bg-[#f6efe4] p-4 shadow-[0_6px_18px_-10px_rgba(31,20,12,0.16)]">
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
            </div>

            {/* Local Business Sponsorships */}
            <div className="mt-2 flex flex-col gap-3 rounded-2xl border border-[#3a2719]/14 bg-[#ede1cf]/70 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <Megaphone className="mt-0.5 size-5 shrink-0 text-clay" aria-hidden="true" />
                <p className="text-sm leading-relaxed text-[#2d221b]">
                  {SPONSORSHIP_NOTE[lang]}
                </p>
              </div>
              <Button
                variant="outline"
                onClick={() => scrollToTarget('#contact')}
                className="tactile-press min-h-[44px] shrink-0 rounded-full border-[#3a2719]/24 bg-[#fbf6ee] px-5 font-bold text-foreground hover:bg-[#fffaf2]"
              >
                {lang === 'he' ? 'דברו איתנו' : 'Contact Us'}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
