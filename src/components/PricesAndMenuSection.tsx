/**
 * Pattern 6: TRUE 3-Plane Tabular Counter Roll-Ups & Spring-Expanding Price / Hours / Menu Rows
 *   - BG  plane: oversized "PRICES & MENU" watermark + warm olive ambient light
 *   - MID plane: dark hearth counters bar + pricing/menu & hours cards gliding at staggered depths
 *   - FG  plane: individual counter numbers, layoutId tab switcher, Glatt Kosher badge & CTA button!
 *   - Mobile 360px/390px: zero horizontal overflow, clean stacked Accordion triggers!
 */
import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Clock, ShieldCheck, UtensilsCrossed, Ticket } from 'lucide-react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { NumberTicker } from '@/components/ui/number-ticker'
import { SplitKineticText } from '@/components/motion/SplitKineticText'
import {
  AmbientLightOrb,
  DepthParallax,
  KineticWatermark,
  TiltFrame,
} from '@/components/motion/DepthPlane'
import {
  FOOD_MENU,
  OPENING_HOURS,
  QUICK_PRICE_ROWS,
  VENUE_COUNTERS,
  type Lang,
} from '@/data/siteConfig'
import { cn } from '@/lib/utils'

export function PricesAndMenuSection({ lang }: { lang: Lang }) {
  const sectionRef = useRef<HTMLElement>(null)
  const [tab, setTab] = useState<'prices' | 'food'>('prices')

  return (
    <section
      id="prices"
      ref={sectionRef}
      aria-labelledby="prices-heading"
      className="relative overflow-x-clip bg-[#fbf6ee] py-16 sm:py-24"
    >
      {/* BG Plane */}
      <AmbientLightOrb
        targetRef={sectionRef}
        speed={70}
        className="top-[18%] end-[8%] size-[420px] bg-olive/10"
      />
      <KineticWatermark
        targetRef={sectionRef}
        text={lang === 'he' ? 'מחירים ותפריט' : 'PRICES & MENU'}
        direction="right"
        isRtl={lang === 'he'}
        className="top-[10%] start-[-3%] text-foreground"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* MID + FG Plane: Dark hearth counters strip */}
        <DepthParallax plane="mid" speed={26} targetRef={sectionRef}>
          <div
            data-reveal
            className="mb-12 grid grid-cols-2 gap-3 rounded-[1.5rem] border border-[#3a2719]/14 bg-hearth p-4 text-[#f7efe2] shadow-[0_24px_54px_-20px_rgba(23,15,9,0.52)] sm:mb-14 sm:rounded-[1.75rem] sm:p-7 lg:grid-cols-4 lg:gap-6"
          >
            {VENUE_COUNTERS.map((counter, idx) => (
              <DepthParallax
                key={counter.label.en}
                plane="fg"
                speed={16 + idx * 6}
                targetRef={sectionRef}
                className="flex flex-col items-center justify-center rounded-2xl bg-[#231b15]/90 px-2.5 py-4 text-center shadow-inner sm:px-3 sm:py-5"
              >
                <span
                  dir="ltr"
                  className="font-display text-3xl font-black tabular-nums text-[#f0b34f] sm:text-5xl"
                >
                  <NumberTicker
                    value={counter.value}
                    className="text-[#f0b34f] dark:text-[#f0b34f]"
                  />
                  {counter.suffix}
                </span>
                <span className="mt-1 text-[11px] font-medium text-[#cbbba5] sm:mt-1.5 sm:text-sm">
                  {counter.label[lang]}
                </span>
              </DepthParallax>
            ))}
          </div>
        </DepthParallax>

        {/* Heading + FG Shared-Element Tab Switcher */}
        <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <DepthParallax plane="mid" speed={20} targetRef={sectionRef} className="max-w-xl">
            <SplitKineticText
              as="h2"
              text={
                lang === 'he'
                  ? 'בלי הפתעות בכניסה.'
                  : 'No surprises at the door.'
              }
              inViewOnly
              className="font-display text-[clamp(1.9rem,4.6vw,3.1rem)] font-black tracking-[-0.03em] text-foreground"
            />
            <p id="prices-heading" className="mt-2 text-sm text-muted-foreground sm:text-base">
              {lang === 'he'
                ? 'כל מה שאפשר להזמין ביום הביקור, כולל נעליים, ניקוד ושירות.'
                : 'Everything you can book on the day, with shoes, scoring and service included.'}
            </p>
          </DepthParallax>

          <DepthParallax plane="fg" speed={34} targetRef={sectionRef}>
            <div
              role="tablist"
              aria-label={lang === 'he' ? 'מחירים או תפריט' : 'Prices or menu'}
              className="flex w-full rounded-full border border-[#3a2719]/16 bg-[#ede1cf] p-1 shadow-[0_8px_18px_-10px_rgba(31,20,12,0.16)] sm:w-auto"
            >
              {(
                [
                  { key: 'prices', label: { en: 'Prices & Hours', he: 'מחירים ושעות' }, icon: Ticket },
                  { key: 'food', label: { en: 'Food & Bar', he: 'אוכל ובר' }, icon: UtensilsCrossed },
                ] as const
              ).map((item) => {
                const Icon = item.icon
                const active = tab === item.key
                return (
                  <button
                    key={item.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setTab(item.key)}
                    className={cn(
                      'tactile-press relative z-10 inline-flex min-h-[46px] flex-1 items-center justify-center gap-1.5 rounded-full px-3.5 text-xs font-bold whitespace-nowrap transition-colors sm:flex-none sm:gap-2 sm:px-5 sm:text-sm',
                      active ? 'text-[#fffaf2]' : 'text-[#423328] hover:text-foreground',
                    )}
                  >
                    {active ? (
                      <motion.span
                        layoutId="price-tab-pill"
                        transition={{ type: 'spring', duration: 0.42, bounce: 0.16 }}
                        className="absolute inset-0 -z-10 rounded-full bg-olive shadow-[0_6px_16px_-6px_rgba(52,78,57,0.5)]"
                      />
                    ) : null}
                    <Icon className="size-4 shrink-0" aria-hidden="true" />
                    {item.label[lang]}
                  </button>
                )
              })}
            </div>
          </DepthParallax>
        </div>

        <AnimatePresence mode="wait">
          {tab === 'prices' ? (
            <motion.div
              key="panel-prices"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
              className="grid grid-cols-1 gap-6 lg:grid-cols-12"
            >
              {/* MID Plane: Activity Prices */}
              <DepthParallax plane="mid" speed={22} targetRef={sectionRef} className="lg:col-span-7">
                <Card className="overflow-hidden rounded-3xl border-[#3a2719]/15 bg-[#fffaf2] p-0 shadow-[0_18px_40px_-18px_rgba(31,20,12,0.2)]">
                  <div className="bg-olive px-5 py-4 text-[#f7efe2]">
                    <h3 className="font-display text-lg font-bold">
                      {lang === 'he' ? 'פעילויות ומחירים' : 'Activities & Pricing'}
                    </h3>
                  </div>

                  {/* Desktop Table */}
                  <div className="hidden sm:block">
                    <Table>
                      <TableHeader>
                        <TableRow className="border-[#3a2719]/12 bg-[#ede1cf]/65 hover:bg-[#ede1cf]/65">
                          <TableHead className="text-start font-bold text-foreground">
                            {lang === 'he' ? 'פעילות' : 'Activity'}
                          </TableHead>
                          <TableHead className="text-end font-bold text-foreground">
                            {lang === 'he' ? 'מחיר' : 'Price'}
                          </TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {QUICK_PRICE_ROWS.map((row) => (
                          <TableRow key={row.activity.en} className="border-[#3a2719]/10">
                            <TableCell className="py-4 text-start">
                              <div className="font-semibold text-foreground">{row.activity[lang]}</div>
                              <div className="text-xs text-muted-foreground">{row.detail[lang]}</div>
                            </TableCell>
                            <TableCell
                              dir="ltr"
                              className="py-4 text-end font-display text-base font-extrabold tabular-nums text-olive whitespace-nowrap"
                            >
                              {row.price[lang]}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>

                  {/* Mobile 360px/390px Spring-Expanding Accordion Rows */}
                  <Accordion type="single" collapsible defaultValue="row-0" className="px-3.5 py-1 sm:hidden">
                    {QUICK_PRICE_ROWS.map((row, idx) => (
                      <AccordionItem
                        key={row.activity.en}
                        value={`row-${idx}`}
                        className="border-[#3a2719]/12"
                      >
                        <AccordionTrigger className="min-h-[56px] gap-2 py-3 text-start hover:no-underline">
                          <span className="flex min-w-0 flex-1 items-center justify-between gap-2 pe-1">
                            <span className="min-w-0 text-[13px] font-bold leading-snug text-foreground">
                              {row.activity[lang]}
                            </span>
                            <span
                              dir="ltr"
                              className="shrink-0 font-display text-[13px] font-black tabular-nums text-olive"
                            >
                              {row.price[lang]}
                            </span>
                          </span>
                        </AccordionTrigger>
                        <AccordionContent className="pb-3.5 text-xs leading-relaxed text-muted-foreground">
                          {row.detail[lang]}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>

                  <div className="border-t border-[#3a2719]/10 bg-[#ede1cf]/45 px-4 py-3.5 text-xs leading-relaxed text-[#4f3e32] sm:px-5">
                    <strong className="text-foreground">
                      {lang === 'he' ? 'שעות שיא: ' : 'Peak hours: '}
                    </strong>
                    {lang === 'he'
                      ? 'ראשון–חמישי מ-16:00 עד הסגירה, ימי שישי בבוקר בקיץ, ומוצאי שבת בחורף. '
                      : 'Sunday to Thursday from 4:00 PM to close, summer Friday mornings, and winter Saturday nights. '}
                    <strong className="text-foreground">
                      {lang === 'he' ? 'שפל: ' : 'Off-peak: '}
                    </strong>
                    {lang === 'he'
                      ? 'ראשון–חמישי, 13:00–16:00.'
                      : 'Sunday to Thursday, 1:00 to 4:00 PM.'}
                  </div>
                </Card>
              </DepthParallax>

              {/* FG Plane: Opening Hours Card glides at a distinct faster depth */}
              <DepthParallax plane="fg" speed={40} targetRef={sectionRef} className="lg:col-span-5">
                <Card className="flex h-full flex-col overflow-hidden rounded-3xl border-[#3a2719]/15 bg-[#fffaf2] p-0 shadow-[0_22px_46px_-18px_rgba(31,20,12,0.24)]">
                  <div className="flex flex-wrap items-center justify-between gap-2 bg-hearth px-5 py-4 text-[#f7efe2]">
                    <h3 className="flex items-center gap-2 font-display text-lg font-bold">
                      <Clock className="size-5 text-[#f0b34f]" aria-hidden="true" />
                      {lang === 'he' ? 'שעות פתיחה' : 'Opening Hours'}
                    </h3>
                    <Badge className="rounded-full bg-[#f0b34f]/20 text-xs font-semibold text-[#f0b34f]">
                      {lang === 'he' ? 'שומרי שבת' : 'Shabbat observant'}
                    </Badge>
                  </div>

                  <ul className="divide-y divide-[#3a2719]/10 px-5">
                    {OPENING_HOURS.map((row) => (
                      <li
                        key={row.day.en}
                        className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-3"
                      >
                        <span className="font-display text-sm font-bold text-foreground">
                          {row.day[lang]}
                        </span>
                        <span className="text-sm tabular-nums text-muted-foreground sm:text-end">
                          {row.hours[lang]}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto border-t border-[#3a2719]/10 bg-[#f3e9da] px-5 py-4 text-sm font-semibold text-clay">
                    {lang === 'he'
                      ? 'סגורים בשבת ובחגים.'
                      : 'We are closed on Shabbat and the chagim.'}
                  </div>
                </Card>
              </DepthParallax>
            </motion.div>
          ) : (
            <motion.div
              key="panel-food"
              id="food"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
              className="grid grid-cols-1 gap-6 lg:grid-cols-12"
            >
              <DepthParallax plane="mid" speed={20} targetRef={sectionRef} className="lg:col-span-7">
                <Card className="overflow-hidden rounded-3xl border-[#3a2719]/15 bg-[#fffaf2] p-0 shadow-[0_18px_40px_-18px_rgba(31,20,12,0.2)]">
                  <div className="flex flex-wrap items-center justify-between gap-2 bg-olive px-5 py-4 text-[#f7efe2]">
                    <h3 className="font-display text-lg font-bold">
                      {lang === 'he' ? 'מנות עיקריות' : 'Main items'}
                    </h3>
                    <Badge className="rounded-full bg-[#fffaf2]/18 px-3 py-1 text-xs font-semibold text-[#fffaf2]">
                      <ShieldCheck className="me-1 size-3.5" aria-hidden="true" />
                      {lang === 'he' ? 'גלאט כשר · מועצה דתית גולן' : 'Glatt Kosher · Moatza Datit Golan'}
                    </Badge>
                  </div>
                  <ul className="divide-y divide-[#3a2719]/10 px-4 sm:px-5">
                    {FOOD_MENU.mains.map((m) => (
                      <li
                        key={m.item.en}
                        className="flex min-h-[54px] items-center justify-between gap-3 py-3.5"
                      >
                        <span className="text-sm font-semibold text-foreground sm:text-base">{m.item[lang]}</span>
                        <span dir="ltr" className="shrink-0 font-display text-base font-black tabular-nums text-olive sm:text-lg">
                          {m.price}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="border-t border-[#3a2719]/12 bg-[#ede1cf]/55 px-4 py-3 font-display text-sm font-bold text-foreground sm:px-5">
                    {lang === 'he' ? 'תוספות, חטיפים ושתייה' : 'Sides, snacks and drinks'}
                  </div>
                  <ul className="divide-y divide-[#3a2719]/10 px-4 sm:px-5">
                    {FOOD_MENU.sides.map((m) => (
                      <li
                        key={m.item.en}
                        className="flex min-h-[48px] items-center justify-between gap-3 py-3"
                      >
                        <span className="text-sm font-medium text-[#2d221b]">{m.item[lang]}</span>
                        <span dir="ltr" className="shrink-0 font-display text-sm font-extrabold tabular-nums text-olive sm:text-base">
                          {m.price}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="border-t border-[#3a2719]/10 bg-[#f3e9da] px-4 py-3.5 text-sm font-bold text-olive sm:px-5">
                    {lang === 'he'
                      ? 'המטבח גלאט כשר (בהשגחת מועצה דתית גולן).'
                      : 'The kitchen is Glatt kosher.'}
                  </div>
                </Card>
              </DepthParallax>

              <DepthParallax plane="fg" speed={38} targetRef={sectionRef} className="flex flex-col gap-4 lg:col-span-5">
                <TiltFrame maxTilt={2.6}>
                  <div className="lodge-frame aspect-[4/3] w-full">
                    <img
                      src="./generated/kosher-burger-lodge.jpg"
                      alt={
                        lang === 'he'
                          ? 'המבורגר בקר וצ׳יפס מהמטבח הבשרי (תמונת המחשה)'
                          : 'Beef hamburger and golden fries on a wooden table (placeholder mood image)'
                      }
                      className="size-full object-cover"
                    />
                  </div>
                </TiltFrame>
                <Card className="rounded-3xl border-[#3a2719]/14 bg-[#ede1cf]/65 p-5 text-sm leading-relaxed text-[#2d221b]">
                  <p className="font-display text-lg font-bold text-foreground">
                    {lang === 'he' ? 'אוכל כשר שנבנה לחלוק.' : 'Kosher food made for sharing.'}
                  </p>
                  <p className="mt-1.5 text-muted-foreground">
                    {lang === 'he'
                      ? 'המטבח הבשרי הגלאט כשר שלנו (בהשגחת מועצה דתית גולן) מגיש את האוכל שבאמת בא לכם בערב בילוי — בפינת האוכל או ישר למסלול. המבוגרים מוזמנים ליהנות מבירה ויין בבר.'
                      : 'Our Glatt kosher meat kitchen (certified by Moatza Datit Golan) serves the food you actually want on a night out, in our dining area or delivered right to your lane. Adults can enjoy beer and wine at the bar.'}
                  </p>
                </Card>
              </DepthParallax>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Direct CTA Banner for Food */}
        <DepthParallax plane="mid" speed={18} targetRef={sectionRef}>
          <div
            id="food-section"
            className="mt-10 grid grid-cols-1 items-center gap-5 rounded-[1.5rem] border border-[#3a2719]/14 bg-[#ede1cf]/60 p-5 shadow-[0_14px_30px_-18px_rgba(31,20,12,0.18)] sm:mt-12 sm:rounded-[1.75rem] sm:p-7 md:grid-cols-12"
          >
            <div className="flex flex-col gap-2 md:col-span-8">
              <h3 className="font-display text-xl font-black text-foreground sm:text-2xl">
                {lang === 'he' ? 'רעבים תוך כדי משחק? מזמינים ישר למסלול.' : 'Hungry mid-frame? Order right to your lane.'}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {lang === 'he'
                  ? 'מטבח בשרי גלאט כשר (מועצה דתית גולן) — המבורגרים 200 גרם, נקניקיות, שניצלונים, צ׳יפס, פופקורן, שייקים, ברד, בירה ויין.'
                  : 'Glatt kosher meat kitchen (Moatza Datit Golan) — 200g hamburgers, hot dogs, shnitzelonim, fries, popcorn, smoothies, icees, beer and wine.'}
              </p>
            </div>
            <DepthParallax plane="fg" speed={28} targetRef={sectionRef} className="flex justify-start md:col-span-4 md:justify-end">
              <button
                type="button"
                onClick={() => setTab('food')}
                className="tactile-press inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-olive px-6 text-sm font-bold text-[#f7efe2] shadow-[0_10px_24px_-10px_rgba(52,78,57,0.55)] hover:bg-[#2a402e] sm:w-auto"
              >
                <UtensilsCrossed className="size-4" aria-hidden="true" />
                {lang === 'he' ? 'פתחו את התפריט המלא' : 'View Full Kosher Menu'}
              </button>
            </DepthParallax>
          </div>
        </DepthParallax>
      </div>
    </section>
  )
}
