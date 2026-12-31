/**
 * Pattern 4: Stacked Sticky Elevation Cards for Parties, Groups, IDF & Camps
 * Motion `useScroll` + `useTransform` gives each preceding card a subtle physical
 * scale-down depth recession as the next lodge card stacks over it — and scrolling
 * back up smoothly restores every card! Interactive add-on Switches update the
 * live tabular ₪ total and pre-fill the booking Sheet.
 */
import { useRef, useState } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { CalendarDays, Check, Plus, Users, Clock } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { SplitKineticText } from '@/components/motion/SplitKineticText'
import {
  PARTY_AND_EVENT_CARDS,
  type Lang,
  type PartyCardItem,
} from '@/data/siteConfig'
import { cn } from '@/lib/utils'

interface StackedCardProps {
  item: PartyCardItem
  index: number
  total: number
  lang: Lang
  containerRef: React.RefObject<HTMLDivElement | null>
  addonActive: boolean
  onToggleAddon: () => void
  onSelect: (preset: string, withAddon: boolean, computedTotal: string) => void
}

function StackedPartyCard({
  item,
  index,
  total,
  lang,
  containerRef,
  addonActive,
  onToggleAddon,
  onSelect,
}: StackedCardProps) {
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  const start = index / total
  const end = 1
  const targetScale = 1 - (total - 1 - index) * 0.032
  const scale = useTransform(scrollYProgress, [start, end], [1, targetScale])

  const livePrice =
    item.basePrice != null
      ? `₪${(item.basePrice + (addonActive && item.addon ? item.addon.price : 0)).toLocaleString('en-US')}`
      : item.priceDisplay[lang]

  const stickyTop = `calc(84px + ${index * 16}px)`

  return (
    <div
      id={item.id === 'idf' ? 'soldiers' : item.id === 'camps' ? 'camps' : item.id === 'corporate' ? 'groups' : undefined}
      className="relative mb-7 last:mb-0 md:sticky md:mb-10"
      style={{ top: stickyTop, zIndex: index + 1 }}
    >
      <motion.div
        style={reduce ? undefined : { scale, transformOrigin: 'top center' }}
        className="will-change-transform"
      >
        <Card
          className="overflow-hidden rounded-[1.75rem] border border-[#3a2719]/16 p-0 shadow-[0_26px_54px_-22px_rgba(23,15,9,0.34),0_8px_18px_-8px_rgba(23,15,9,0.14)]"
          style={{ backgroundColor: item.accentBg }}
        >
          <div className="grid grid-cols-1 md:grid-cols-12">
            {/* Framed Venue Photo */}
            <div className="relative aspect-[16/10] overflow-hidden bg-hearth md:col-span-5 md:aspect-auto md:min-h-[340px]">
              <img
                src={item.image}
                alt={item.imageAlt[lang]}
                loading="lazy"
                className="size-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#17120e]/60 via-transparent to-transparent" />
              <div className="absolute bottom-3.5 start-3.5 flex flex-wrap gap-2">
                <Badge className="rounded-full bg-[#17120e]/78 px-3 py-1 text-xs font-semibold text-[#f7efe2] backdrop-blur-sm">
                  <Clock className="me-1 size-3.5 text-[#f0b34f]" aria-hidden="true" />
                  {item.duration[lang]}
                </Badge>
                <Badge className="rounded-full bg-[#17120e]/78 px-3 py-1 text-xs font-semibold text-[#f7efe2] backdrop-blur-sm">
                  <Users className="me-1 size-3.5 text-[#f0b34f]" aria-hidden="true" />
                  {item.capacity[lang]}
                </Badge>
              </div>
            </div>

            {/* Package Content */}
            <div className="flex flex-col justify-between gap-5 p-5 sm:p-7 md:col-span-7 lg:p-8">
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-2xl font-black tracking-tight text-foreground sm:text-3xl">
                      {item.title[lang]}
                    </h3>
                    <p className="mt-1 max-w-lg text-sm leading-relaxed text-[#4f3e32] sm:text-[0.96rem]">
                      {item.subtitle[lang]}
                    </p>
                  </div>
                  <div className="text-start sm:text-end">
                    <div
                      dir="ltr"
                      className="font-display text-3xl font-black tabular-nums text-foreground sm:text-4xl"
                      aria-live="polite"
                    >
                      {livePrice}
                    </div>
                    <div className="text-xs font-semibold text-muted-foreground">
                      {item.priceLabel[lang]}
                    </div>
                  </div>
                </div>

                <ul className="grid grid-cols-1 gap-2 pt-1 sm:grid-cols-2">
                  {item.includes.map((inc) => (
                    <li
                      key={inc.en}
                      className="flex items-start gap-2 text-sm leading-snug text-[#2d221b]"
                    >
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-olive/15 text-olive">
                        <Check className="size-3.5" aria-hidden="true" />
                      </span>
                      <span>{inc[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Interactive Add-on Toggle + CTA */}
              <div className="flex flex-col gap-3 border-t border-[#3a2719]/12 pt-4 sm:flex-row sm:items-center sm:justify-between">
                {item.addon ? (
                  <div
                    className={cn(
                      'flex min-h-[48px] items-center gap-3 rounded-2xl border px-3.5 py-2 transition-colors',
                      addonActive
                        ? 'border-amber/60 bg-amber/12'
                        : 'border-[#3a2719]/14 bg-[#fffaf2]/65',
                    )}
                  >
                    <Switch
                      id={`addon-${item.id}`}
                      checked={addonActive}
                      onCheckedChange={onToggleAddon}
                      className="data-[state=checked]:bg-amber"
                    />
                    <Label
                      htmlFor={`addon-${item.id}`}
                      className="flex cursor-pointer flex-col text-xs leading-tight font-semibold text-foreground sm:text-[13px]"
                    >
                      <span className="inline-flex items-center gap-1">
                        <Plus className="size-3.5 text-amber" aria-hidden="true" />
                        {item.addon.label[lang]}
                      </span>
                      <span dir="ltr" className="font-bold tabular-nums text-clay">
                        +₪{item.addon.price.toLocaleString('en-US')}
                      </span>
                    </Label>
                  </div>
                ) : (
                  <span className="text-xs font-medium text-muted-foreground">
                    {lang === 'he'
                      ? 'דברו איתנו לבניית יום מותאם אישית'
                      : 'Tell us about your group and we will build it around you.'}
                  </span>
                )}

                <Button
                  size="lg"
                  onClick={() => onSelect(item.id, addonActive, livePrice)}
                  className="tactile-press h-12 shrink-0 rounded-full bg-amber px-6 font-bold text-[#fffaf2] shadow-[0_12px_24px_-10px_rgba(196,116,29,0.72)] hover:bg-[#a65f14]"
                >
                  <CalendarDays data-icon="inline-start" />
                  {item.ctaLabel[lang]}
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  )
}

interface PartiesStackSectionProps {
  lang: Lang
  onBookPackage: (preset: string, withAddon: boolean, computedTotal: string) => void
}

export function PartiesStackSection({ lang, onBookPackage }: PartiesStackSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [addons, setAddons] = useState<Record<string, boolean>>({})

  const toggle = (id: string) =>
    setAddons((prev) => ({ ...prev, [id]: !prev[id] }))

  return (
    <section
      id="parties"
      aria-labelledby="parties-heading"
      className="surface-plaster relative py-16 sm:py-24"
      style={{ overflowX: 'clip' }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl sm:mb-12">
          <SplitKineticText
            as="h2"
            text={
              lang === 'he'
                ? 'המסיבה שידברו עליה כל השנה.'
                : "The party they'll talk about all year."
            }
            inViewOnly
            className="font-display text-[clamp(2.1rem,5vw,3.4rem)] font-black tracking-[-0.03em] text-foreground"
          />
          <p id="parties-heading" className="mt-3 text-base leading-relaxed text-muted-foreground sm:text-lg">
            {lang === 'he'
              ? 'אנחנו דואגים לבאולינג, למשחקים, לאוכל, לשתייה ולקישוטים באזור הפרטי שלכם. אתם מביאים את העוגה, מגיעים וחוגגים.'
              : 'We handle the bowling, the games, the food, the drinks and the decorations, in your own reserved party area. You bring the birthday cake, show up, and celebrate.'}
          </p>
        </div>

        <div ref={containerRef} className="relative pb-6">
          {PARTY_AND_EVENT_CARDS.map((item, idx) => (
            <StackedPartyCard
              key={item.id}
              item={item}
              index={idx}
              total={PARTY_AND_EVENT_CARDS.length}
              lang={lang}
              containerRef={containerRef}
              addonActive={Boolean(addons[item.id])}
              onToggleAddon={() => toggle(item.id)}
              onSelect={onBookPackage}
            />
          ))}
        </div>

        <p className="mt-6 rounded-2xl border border-[#3a2719]/12 bg-[#ede1cf]/65 px-5 py-4 text-sm leading-relaxed text-[#3b2e24]">
          {lang === 'he'
            ? 'ניתן להוסיף ילדים נוספים, עוד אוכל, זמן נוסף ומשחקי VR או לייזר טאג נוספים. הצטרפו למועדון ימי ההולדת לברכה בחודש יום ההולדת, הטבה וגישה מוקדמת לתאריכים המבוקשים.'
            : 'Extra children, more food, extra time and more VR or laser tag can all be added. Join the Birthday Club for a birthday-month greeting, an offer, and early access to the busiest party dates.'}
        </p>
      </div>
    </section>
  )
}
