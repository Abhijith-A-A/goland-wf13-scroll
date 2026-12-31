/**
 * Warm Dark Basalt Footer + Secondary Menu + Accessibility Statement Dialog
 * (with visible [ACCESSIBILITY COORDINATOR CONTACT]) + Booking / Check-a-Date Sheet
 * + Persistent Floating WhatsApp Button + Mobile Thumb-Friendly Quick Dock.
 */
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { toast } from 'sonner'
import {
  CalendarDays,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
  Shield,
  Ticket,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { BrandWord } from '@/components/motion/BrandWord'
import { OliveSprig } from '@/components/motion/OliveSprig'
import {
  ACCESSIBILITY_COPY,
  FOOTER_SECONDARY_LINKS,
  NAV_ITEMS,
  SITE_META,
  type Lang,
} from '@/data/siteConfig'
import { scrollToTarget } from '@/lib/scroll-engine'
import { cn } from '@/lib/utils'

interface FooterProps {
  lang: Lang
  onOpenAccessibility: () => void
  onOpenBooking: (preset?: string) => void
}

export function SiteFooter({ lang, onOpenAccessibility, onOpenBooking }: FooterProps) {
  const handleSecondary = (id: string) => {
    if (id === 'accessibility') onOpenAccessibility()
    else scrollToTarget(`#${id}`)
  }

  return (
    <footer className="surface-hearth relative overflow-x-clip border-t border-[#f0b34f]/16 pt-14 pb-32 text-[#f7efe2] md:pb-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="flex flex-col gap-3 md:col-span-5">
            <div className="flex items-center gap-2.5">
              <OliveSprig className="w-10 text-[#f0b34f]" />
              <BrandWord className="text-3xl font-black text-[#f7efe2]" />
            </div>
            <p className="font-script text-2xl font-bold text-[#f0b34f]">
              {SITE_META.tagline[lang]}
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-[#cbbba5]">
              {SITE_META.address[lang]} · {SITE_META.openingBanner[lang]}
            </p>
            <div className="flex flex-wrap gap-2 pt-1 text-xs text-[#d6c7b2]">
              {SITE_META.socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center rounded-full border border-[#f7efe2]/18 px-3.5 hover:border-[#f0b34f] hover:text-[#f0b34f]"
                >
                  {s.name}: {s.handle}
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 md:col-span-7 md:grid-cols-3">
            <div>
              <h3 className="mb-3 font-display text-sm font-bold text-[#f0b34f]">
                {lang === 'he' ? 'ניווט ראשי' : 'Explore'}
              </h3>
              <ul className="flex flex-col gap-0.5 text-sm text-[#d6c7b2]">
                {NAV_ITEMS.slice(0, 6).map((item) => (
                  <li key={`f-${item.label.en}`}>
                    <button
                      type="button"
                      onClick={() => scrollToTarget(`#${item.id}`)}
                      className="min-h-[40px] text-start hover:text-[#f7efe2]"
                    >
                      {item.label[lang]}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-3 font-display text-sm font-bold text-[#f0b34f]">
                {lang === 'he' ? 'עוד ב-GO.Land' : 'Community'}
              </h3>
              <ul className="flex flex-col gap-0.5 text-sm text-[#d6c7b2]">
                {FOOTER_SECONDARY_LINKS.map((item) => (
                  <li key={`fs-${item.id}`}>
                    <button
                      type="button"
                      onClick={() => handleSecondary(item.id)}
                      className="min-h-[40px] text-start hover:text-[#f7efe2]"
                    >
                      {item.label[lang]}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 md:col-span-1">
              <h3 className="mb-3 font-display text-sm font-bold text-[#f0b34f]">
                {lang === 'he' ? 'צריכים עזרה?' : 'Reach us'}
              </h3>
              <div className="flex flex-col gap-2 text-sm text-[#d6c7b2]">
                <a href={SITE_META.phoneHref} className="inline-flex min-h-[32px] items-center gap-2 hover:text-[#f7efe2]">
                  <Phone className="size-4 text-[#f0b34f]" aria-hidden="true" />
                  <bdi dir="ltr">{SITE_META.phoneDisplay}</bdi>
                </a>
                <a href={SITE_META.emailHref} className="inline-flex min-h-[32px] items-center gap-2 hover:text-[#f7efe2]">
                  <bdi dir="ltr">{SITE_META.email}</bdi>
                </a>
                <Button
                  size="sm"
                  onClick={() => onOpenBooking('birthday')}
                  className="tactile-press mt-2 min-h-[42px] w-fit rounded-full bg-amber px-4 font-bold text-[#fffaf2] hover:bg-[#a65f14]"
                >
                  <CalendarDays data-icon="inline-start" />
                  {lang === 'he' ? 'בדקו תאריך' : 'Check a Date'}
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-[#f7efe2]/12 pt-6 text-xs text-[#cbbba5] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 <BrandWord /> · {SITE_META.openingBanner[lang]} ·{' '}
            {lang === 'he' ? 'גלאט כשר · סגורים בשבת ובחגים' : 'Glatt Kosher · Closed Shabbat & chagim'}
          </p>
          {lang === 'he' ? (
            <p className="text-[11px] text-[#baa68c]">{SITE_META.hebrewDraftNote}</p>
          ) : (
            <p className="text-[11px] text-[#baa68c]">
              Editable content isolated in src/data/siteConfig.ts
            </p>
          )}
        </div>
      </div>
    </footer>
  )
}

export function AccessibilityDialog({
  open,
  onOpenChange,
  lang,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  lang: Lang
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg rounded-3xl border-[#3a2719]/20 bg-[#fbf6ee] text-foreground">
        <DialogHeader className="text-start">
          <DialogTitle className="flex items-center gap-2 font-display text-2xl font-black">
            <Shield className="size-5 text-olive" aria-hidden="true" />
            {ACCESSIBILITY_COPY.title[lang]}
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            <BrandWord /> · {SITE_META.address[lang]}
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-4 text-sm leading-relaxed text-[#2d221b]">
          <p>{ACCESSIBILITY_COPY.intro[lang]}</p>
          <div className="rounded-2xl border border-amber/40 bg-[#ede1cf]/75 p-4">
            <p className="text-xs font-bold text-clay">
              {ACCESSIBILITY_COPY.coordinatorLabel[lang]}
            </p>
            <p className="mt-1 font-mono text-sm font-bold text-foreground">
              {SITE_META.accessibilityPlaceholder}
            </p>
          </div>
          <p className="text-xs text-muted-foreground">{ACCESSIBILITY_COPY.venueNote[lang]}</p>
        </div>
      </DialogContent>
    </Dialog>
  )
}

const bookingSchema = z.object({
  name: z.string().min(2),
  phone: z.string().min(7),
  partyType: z.string().min(1),
  date: z.string().optional(),
  childrenCount: z.string().optional(),
})

type BookingValues = z.infer<typeof bookingSchema>

export function BookingSheet({
  open,
  onOpenChange,
  lang,
  preset,
  withAddon,
  computedTotal,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  lang: Lang
  preset: string
  withAddon: boolean
  computedTotal: string
}) {
  const [done, setDone] = useState(false)
  const form = useForm<BookingValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: { name: '', phone: '', partyType: preset || 'birthday', date: '', childrenCount: '' },
  })

  useEffect(() => {
    form.setValue('partyType', preset || 'birthday')
    setDone(false)
  }, [preset, open, form])

  const onSubmit = (data: BookingValues) => {
    setDone(true)
    toast.success(
      lang === 'he'
        ? `הבקשה של ${data.name} מוכנה עבור ${SITE_META.email}`
        : `Request from ${data.name} ready for ${SITE_META.email}`,
    )
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side={lang === 'he' ? 'left' : 'right'}
        className="flex w-[92vw] max-w-md flex-col border-[#3a2719]/16 bg-[#f6efe4] text-foreground"
      >
        <SheetHeader className="border-b border-[#3a2719]/12 pb-4 text-start">
          <SheetTitle className="font-display text-2xl font-black">
            {lang === 'he' ? 'בדקו תאריך / הזמינו' : 'Check a Date'}
          </SheetTitle>
          <SheetDescription className="text-muted-foreground">
            {computedTotal
              ? `${lang === 'he' ? 'הערכת מחיר:' : 'Estimated total:'} ${computedTotal}${withAddon ? (lang === 'he' ? ' (כולל תוספת)' : ' (add-on included)') : ''}`
              : SITE_META.wixBookingsNote[lang]}
          </SheetDescription>
        </SheetHeader>

        {done ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
            <span className="flex size-14 items-center justify-center rounded-full bg-olive/15 text-olive">
              <CheckCircle2 className="size-7" aria-hidden="true" />
            </span>
            <h3 className="font-display text-2xl font-black text-foreground">
              {lang === 'he' ? 'הפנייה נקלטה!' : 'Date inquiry ready!'}
            </h3>
            <p className="max-w-xs text-sm text-muted-foreground">
              {lang === 'he'
                ? `כל הפניות נשלחות ל-${SITE_META.email}. אפשר גם לכתוב ישר בוואטסאפ:`
                : `All inquiries target ${SITE_META.email}. You can also ping us directly on WhatsApp:`}
            </p>
            <Button
              asChild
              className="mt-2 min-h-[48px] rounded-full bg-olive px-6 font-bold text-[#f7efe2]"
            >
              <a href={SITE_META.whatsappHref} target="_blank" rel="noreferrer">
                <MessageCircle data-icon="inline-start" />
                <bdi dir="ltr">{SITE_META.phoneDisplay}</bdi>
              </a>
            </Button>
          </div>
        ) : (
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex flex-1 flex-col gap-4 overflow-y-auto py-4"
            noValidate
          >
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="bk-name">{lang === 'he' ? 'שם' : 'Name'}</Label>
              <Input
                id="bk-name"
                className="h-11 rounded-xl border-[#3a2719]/22 bg-[#fffaf2]"
                aria-invalid={Boolean(form.formState.errors.name)}
                {...form.register('name')}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="bk-phone">{lang === 'he' ? 'טלפון' : 'Phone'}</Label>
              <Input
                id="bk-phone"
                type="tel"
                dir="ltr"
                className="h-11 rounded-xl border-[#3a2719]/22 bg-[#fffaf2] text-start"
                aria-invalid={Boolean(form.formState.errors.phone)}
                {...form.register('phone')}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="bk-type">{lang === 'he' ? 'סוג מסיבה / פעילות' : 'Type of party or session'}</Label>
              <Select
                value={form.watch('partyType')}
                onValueChange={(v) => form.setValue('partyType', v)}
              >
                <SelectTrigger id="bk-type" className="h-11 rounded-xl border-[#3a2719]/22 bg-[#fffaf2]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-[#fbf6ee] text-foreground">
                  <SelectGroup>
                    <SelectItem value="birthday">{lang === 'he' ? 'יום הולדת (₪2,000)' : 'Birthday Party (₪2,000)'}</SelectItem>
                    <SelectItem value="barmitzvah">{lang === 'he' ? 'בר / בת מצווה (₪6,000)' : 'Bar Mitzvah Party (₪6,000)'}</SelectItem>
                    <SelectItem value="corporate">{lang === 'he' ? 'אירוע חברה (₪1,300)' : 'Corporate Event (₪1,300)'}</SelectItem>
                    <SelectItem value="idf">{lang === 'he' ? 'יום יחידה / צה״ל (30% הנחה)' : 'IDF Unit Outing (30% off)'}</SelectItem>
                    <SelectItem value="camps">{lang === 'he' ? 'קייטנות (₪400/שבוע)' : 'Holiday Camp (₪400/wk)'}</SelectItem>
                    <SelectItem value="vr">{lang === 'he' ? 'משחק VR (₪45)' : 'VR Session (₪45)'}</SelectItem>
                    <SelectItem value="lasertag">{lang === 'he' ? 'משחק לייזר טאג (₪45)' : 'Laser Tag Game (₪45)'}</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="bk-date">{lang === 'he' ? 'תאריך' : 'Date'}</Label>
                <Input
                  id="bk-date"
                  type="date"
                  className="h-11 rounded-xl border-[#3a2719]/22 bg-[#fffaf2]"
                  {...form.register('date')}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="bk-kids">{lang === 'he' ? 'מס׳ משתתפים' : 'Guests / children'}</Label>
                <Input
                  id="bk-kids"
                  type="number"
                  min={1}
                  placeholder="20"
                  className="h-11 rounded-xl border-[#3a2719]/22 bg-[#fffaf2] tabular-nums"
                  {...form.register('childrenCount')}
                />
              </div>
            </div>

            <Button
              type="submit"
              size="lg"
              className="tactile-press mt-auto h-12 w-full rounded-full bg-amber font-bold text-[#fffaf2] hover:bg-[#a65f14]"
            >
              <CalendarDays data-icon="inline-start" />
              {lang === 'he' ? 'שליחת בקשה לתאריך' : 'Check Availability'}
            </Button>
          </form>
        )}
      </SheetContent>
    </Sheet>
  )
}

/**
 * Persistent floating WhatsApp button on EVERY desktop/tablet view (+972-58-497-6543)
 * and thumb-friendly mobile bottom dock on narrow phones (<768px).
 */
export function FloatingWhatsAppAndMobileDock({
  lang,
  onOpenBooking,
}: {
  lang: Lang
  onOpenBooking: (preset?: string) => void
}) {
  const isRtl = lang === 'he'

  return (
    <>
      {/* Desktop / Tablet Floating WhatsApp Button */}
      <a
        href={SITE_META.whatsappHref}
        target="_blank"
        rel="noreferrer"
        aria-label={lang === 'he' ? 'דברו איתנו בוואטסאפ' : 'Chat on WhatsApp'}
        className={cn(
          'tactile-press fixed bottom-7 z-40 hidden min-h-[54px] items-center gap-2.5 rounded-full border border-[#f7efe2]/25 bg-[#256b45] px-5 text-sm font-bold text-[#fffaf2] shadow-[0_16px_34px_-10px_rgba(18,52,32,0.58)] hover:bg-[#1e5738] md:inline-flex',
          isRtl ? 'right-6' : 'left-6',
        )}
      >
        <MessageCircle className="size-5" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>

      {/* Mobile Thumb-Friendly Quick Dock (48x48+ targets!) */}
      <nav
        aria-label={lang === 'he' ? 'פעולות מהירות' : 'Quick actions'}
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-[#3a2719]/16 bg-[#f6efe4]/96 px-2 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-10px_30px_-14px_rgba(23,15,9,0.28)] backdrop-blur-md md:hidden"
      >
        <a
          href={SITE_META.phoneHref}
          className="tactile-press flex min-h-[50px] flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-bold text-foreground"
        >
          <Phone className="size-5 text-amber" aria-hidden="true" />
          <span>{lang === 'he' ? 'חייגו' : 'Call'}</span>
        </a>
        <a
          href={SITE_META.whatsappHref}
          target="_blank"
          rel="noreferrer"
          className="tactile-press flex min-h-[50px] flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-bold text-[#1f5e3b]"
        >
          <MessageCircle className="size-5" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
        <button
          type="button"
          onClick={() => scrollToTarget('#prices')}
          className="tactile-press flex min-h-[50px] flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-bold text-foreground"
        >
          <Ticket className="size-5 text-olive" aria-hidden="true" />
          <span>{lang === 'he' ? 'מחירים' : 'Prices'}</span>
        </button>
        <button
          type="button"
          onClick={() => onOpenBooking('birthday')}
          className="tactile-press flex min-h-[50px] flex-col items-center justify-center gap-0.5 rounded-xl bg-amber text-[11px] font-bold text-[#fffaf2] shadow-sm"
        >
          <MapPin className="size-5" aria-hidden="true" />
          <span>{lang === 'he' ? 'הזמינו' : 'Book'}</span>
        </button>
      </nav>
    </>
  )
}
