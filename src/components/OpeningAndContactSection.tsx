/**
 * Pattern 9: TRUE 3-Plane Opening Summer, 2028 Celebration Card + Newsletter & Birthday Club
 * plus full Contact & Location section (Delek Mall, Katzrin, OpenStreetMap embed,
 * Waze & Google Maps deep links, tap-to-call, tap-to-WhatsApp, validated contact form
 * targeting alan@go-land.co.il).
 */
import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { toast } from 'sonner'
import {
  Cake,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
  Sparkles,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { SplitKineticText } from '@/components/motion/SplitKineticText'
import { Magnetic } from '@/components/motion/MagneticButton'
import { BrandWord } from '@/components/motion/BrandWord'
import { AmbientLightOrb, DepthParallax, KineticWatermark } from '@/components/motion/DepthPlane'
import { BIRTHDAY_MONTHS, SITE_META, type Lang } from '@/data/siteConfig'

const newsletterSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(7),
  birthdayClub: z.boolean().optional(),
  birthMonth: z.string().optional(),
})

type NewsletterValues = z.infer<typeof newsletterSchema>

const contactSchema = z.object({
  name: z.string().min(2),
  phone: z.string().min(7),
  email: z.string().email(),
  planning: z.string().min(3),
  preferredDate: z.string().optional(),
})

type ContactValues = z.infer<typeof contactSchema>

export function OpeningAndContactSection({ lang }: { lang: Lang }) {
  const openingRef = useRef<HTMLElement>(null)
  const contactRef = useRef<HTMLElement>(null)
  const [clubChecked, setClubChecked] = useState(false)
  const [birthMonth, setBirthMonth] = useState('')
  const [newsletterDone, setNewsletterDone] = useState(false)
  const [contactDone, setContactDone] = useState(false)

  const nlForm = useForm<NewsletterValues>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: { name: '', email: '', phone: '', birthdayClub: false, birthMonth: '' },
  })

  const ctForm = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: '', phone: '', email: '', planning: '', preferredDate: '' },
  })

  const onNewsletterSubmit = (data: NewsletterValues) => {
    setNewsletterDone(true)
    const msg =
      lang === 'he'
        ? `תודה ${data.name}! נרשמת לרשימה של GO.Land (${SITE_META.email}).`
        : `Thanks ${data.name}! You're on the GO.Land list (${SITE_META.email}).`
    toast.success(msg)
    nlForm.reset()
    setClubChecked(false)
    setBirthMonth('')
  }

  const onContactSubmit = (data: ContactValues) => {
    setContactDone(true)
    toast.success(
      lang === 'he'
        ? `קיבלנו את הפנייה שלך, ${data.name}! היעד: ${SITE_META.email}`
        : `Inquiry ready for ${SITE_META.email}! Thank you, ${data.name}.`,
    )
    ctForm.reset()
  }

  return (
    <>
      {/* Pattern 9: TRUE 3-Plane Opening Summer, 2028 Celebration Card */}
      <section
        id="opening"
        ref={openingRef}
        aria-labelledby="opening-heading"
        className="surface-hearth relative overflow-x-clip py-16 sm:py-24"
      >
        {/* BG Plane */}
        <AmbientLightOrb
          targetRef={openingRef}
          speed={72}
          className="top-[10%] start-[16%] size-[460px] bg-amber/18"
        />
        <KineticWatermark
          targetRef={openingRef}
          text="2028"
          direction="left"
          isRtl={lang === 'he'}
          className="top-[6%] end-[2%] text-[#f0b34f]"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <DepthParallax plane="mid" speed={24} targetRef={openingRef}>
            <div className="grid grid-cols-1 items-center gap-8 rounded-[1.75rem] border border-[#f0b34f]/24 bg-[#231b15]/95 p-5 shadow-[0_32px_70px_-24px_rgba(0,0,0,0.7)] sm:rounded-[2rem] sm:p-10 lg:grid-cols-12 lg:gap-12">
              {/* Celebration Pitch */}
              <div className="flex flex-col gap-4 lg:col-span-5">
                <DepthParallax plane="fg" speed={34} targetRef={openingRef}>
                  <Badge className="w-fit rounded-full bg-[#f0b34f] px-3.5 py-1.5 text-xs font-extrabold text-[#17120e] hover:bg-[#f0b34f]">
                    <Sparkles className="me-1 size-3.5" aria-hidden="true" />
                    {SITE_META.openingBanner[lang]}
                  </Badge>
                </DepthParallax>
                <SplitKineticText
                  as="h2"
                  text={
                    lang === 'he'
                      ? 'נפתחים בקיץ 2028. הצטרפו לרשימה הראשונים.'
                      : 'Opening Summer, 2028. Be the first in the door.'
                  }
                  inViewOnly
                  className="font-display text-[clamp(1.75rem,4vw,2.85rem)] font-black tracking-[-0.025em] text-[#f7efe2]"
                />
                <p id="opening-heading" className="text-sm leading-relaxed text-[#d4c4ae] sm:text-base">
                  {lang === 'he'
                    ? 'הצטרפו לרשימה שלנו לעדכוני פתיחה והטבות — או הירשמו למועדון ימי ההולדת לברכה בחודש יום ההולדת, הטבה וגישה מוקדמת לתאריכים המבוקשים ביותר.'
                    : 'Join our list for opening news and offers — or opt into the Birthday Club for a birthday-month greeting, an offer, and early access to the busiest party dates.'}
                </p>
                <div className="flex items-center gap-3 pt-1 text-xs text-[#cbbba5]">
                  <Cake className="size-4 shrink-0 text-[#f0b34f]" aria-hidden="true" />
                  <span>
                    {lang === 'he'
                      ? `כל הטפסים נשלחים ל-${SITE_META.email}`
                      : `All sign-ups target ${SITE_META.email}`}
                  </span>
                </div>
              </div>

              {/* FG Plane: Newsletter + Birthday Club Form Card glides ahead */}
              <DepthParallax
                plane="fg"
                speed={32}
                targetRef={openingRef}
                className="rounded-3xl border border-[#f7efe2]/12 bg-[#fbf6ee] p-4 text-foreground shadow-xl sm:p-7 lg:col-span-7"
              >
                <AnimatePresence mode="wait">
                  {newsletterDone ? (
                    <motion.div
                      key="nl-done"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-col items-center gap-3 py-8 text-center"
                    >
                      <span className="flex size-14 items-center justify-center rounded-full bg-olive/15 text-olive">
                        <CheckCircle2 className="size-7" aria-hidden="true" />
                      </span>
                      <h3 className="font-display text-2xl font-black text-foreground">
                        {lang === 'he' ? 'איזה כיף, אתם ברשימה!' : "You're on the list!"}
                      </h3>
                      <p className="max-w-sm text-sm text-muted-foreground">
                        {lang === 'he'
                          ? `טופס הדגמה מאומת עבור ${SITE_META.email}. נעדכן לקראת הפתיחה בקיץ 2028.`
                          : `Validated sign-up ready for ${SITE_META.email}. We'll share opening news ahead of Summer 2028.`}
                      </p>
                      <Button
                        variant="outline"
                        onClick={() => setNewsletterDone(false)}
                        className="mt-2 min-h-[44px] rounded-full border-[#3a2719]/24"
                      >
                        {lang === 'he' ? 'הוספת בן משפחה נוסף' : 'Add another family member'}
                      </Button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="nl-form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={nlForm.handleSubmit(onNewsletterSubmit)}
                      className="flex flex-col gap-4"
                      noValidate
                    >
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="flex flex-col gap-1.5">
                          <Label htmlFor="nl-name">{lang === 'he' ? 'שם מלא' : 'Name'}</Label>
                          <Input
                            id="nl-name"
                            placeholder={lang === 'he' ? 'לדוגמה: נועה כהן' : 'Your name'}
                            className="h-11 rounded-xl border-[#3a2719]/22 bg-[#fffaf2]"
                            aria-invalid={Boolean(nlForm.formState.errors.name)}
                            {...nlForm.register('name')}
                          />
                          {nlForm.formState.errors.name ? (
                            <span className="text-xs font-medium text-destructive">
                              {lang === 'he' ? 'נא להזין שם מלא' : 'Please enter your name'}
                            </span>
                          ) : null}
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <Label htmlFor="nl-phone">{lang === 'he' ? 'טלפון' : 'Phone'}</Label>
                          <Input
                            id="nl-phone"
                            type="tel"
                            dir="ltr"
                            placeholder="050-000-0000"
                            className="h-11 rounded-xl border-[#3a2719]/22 bg-[#fffaf2] text-start"
                            aria-invalid={Boolean(nlForm.formState.errors.phone)}
                            {...nlForm.register('phone')}
                          />
                          {nlForm.formState.errors.phone ? (
                            <span className="text-xs font-medium text-destructive">
                              {lang === 'he' ? 'נא להזין מספר טלפון תקין' : 'Please enter a valid phone'}
                            </span>
                          ) : null}
                        </div>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <Label htmlFor="nl-email">{lang === 'he' ? 'אימייל' : 'Email'}</Label>
                        <Input
                          id="nl-email"
                          type="email"
                          dir="ltr"
                          placeholder="you@example.com"
                          className="h-11 rounded-xl border-[#3a2719]/22 bg-[#fffaf2] text-start"
                          aria-invalid={Boolean(nlForm.formState.errors.email)}
                          {...nlForm.register('email')}
                        />
                        {nlForm.formState.errors.email ? (
                          <span className="text-xs font-medium text-destructive">
                            {lang === 'he' ? 'נא להזין אימייל תקין' : 'Please enter a valid email'}
                          </span>
                        ) : null}
                      </div>

                      <div className="rounded-2xl border border-[#3a2719]/14 bg-[#ede1cf]/60 p-4">
                        <div className="flex items-start gap-3">
                          <Checkbox
                            id="nl-club"
                            checked={clubChecked}
                            onCheckedChange={(checked) => {
                              const val = Boolean(checked)
                              setClubChecked(val)
                              nlForm.setValue('birthdayClub', val)
                            }}
                            className="mt-1 shrink-0 border-amber data-[state=checked]:bg-amber data-[state=checked]:text-[#fffaf2]"
                          />
                          <Label htmlFor="nl-club" className="block cursor-pointer leading-snug">
                            <span className="block font-display text-sm font-bold text-foreground">
                              {lang === 'he' ? 'הצטרפות למועדון ימי ההולדת' : 'Join the Birthday Club'}
                            </span>
                            <span className="mt-0.5 block text-xs font-normal text-muted-foreground">
                              {lang === 'he'
                                ? 'ברכה חודשית, הטבה מיוחדת וגישה מוקדמת לתאריכים מבוקשים.'
                                : 'Birthday-month greeting, an offer, and early access to busiest party dates.'}
                            </span>
                          </Label>
                        </div>

                        <AnimatePresence initial={false}>
                          {clubChecked ? (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
                              className="overflow-hidden"
                            >
                              <div className="mt-3.5 flex flex-col gap-1.5 pt-1">
                                <Label htmlFor="nl-month" className="text-xs font-bold text-foreground">
                                  {lang === 'he' ? 'חודש יום ההולדת של הילד/ה' : "Child's birthday month"}
                                </Label>
                                <Select
                                  value={birthMonth}
                                  onValueChange={(val) => {
                                    setBirthMonth(val)
                                    nlForm.setValue('birthMonth', val)
                                  }}
                                >
                                  <SelectTrigger
                                    id="nl-month"
                                    className="h-11 rounded-xl border-[#3a2719]/22 bg-[#fffaf2]"
                                  >
                                    <SelectValue
                                      placeholder={lang === 'he' ? 'בחרו חודש' : 'Select month'}
                                    />
                                  </SelectTrigger>
                                  <SelectContent className="bg-[#fbf6ee] text-foreground">
                                    <SelectGroup>
                                      {BIRTHDAY_MONTHS.map((m) => (
                                        <SelectItem key={m.value} value={m.value}>
                                          {m[lang]}
                                        </SelectItem>
                                      ))}
                                    </SelectGroup>
                                  </SelectContent>
                                </Select>
                              </div>
                            </motion.div>
                          ) : null}
                        </AnimatePresence>
                      </div>

                      <Magnetic intensity={0.18} className="w-full sm:w-auto">
                        <Button
                          type="submit"
                          size="lg"
                          className="tactile-press h-12 w-full rounded-full bg-amber px-7 font-bold text-[#fffaf2] shadow-[0_12px_24px_-10px_rgba(196,116,29,0.7)] hover:bg-[#a65f14] sm:w-auto"
                        >
                          <Send data-icon="inline-start" />
                          {lang === 'he' ? 'הצטרפו לרשימה' : 'Join the List'}
                        </Button>
                      </Magnetic>
                    </motion.form>
                  )}
                </AnimatePresence>
              </DepthParallax>
            </div>
          </DepthParallax>
        </div>
      </section>

      {/* Contact, Location & Map Section (TRUE 3-Plane!) */}
      <section
        id="contact"
        ref={contactRef}
        aria-labelledby="contact-heading"
        className="surface-plaster relative overflow-x-clip py-16 sm:py-24"
      >
        {/* BG Plane */}
        <AmbientLightOrb
          targetRef={contactRef}
          speed={64}
          className="bottom-[12%] start-[8%] size-[380px] bg-olive/10"
        />
        <KineticWatermark
          targetRef={contactRef}
          text={lang === 'he' ? 'קצרין' : 'KATZRIN'}
          direction="right"
          isRtl={lang === 'he'}
          className="top-[6%] start-[-3%] text-foreground"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <SplitKineticText
              as="h2"
              text={lang === 'he' ? 'בואו נדבר.' : 'Say hello.'}
              inViewOnly
              className="font-display text-[clamp(2rem,4.6vw,3.1rem)] font-black tracking-[-0.03em] text-foreground"
            />
            <p id="contact-heading" className="mt-2 text-base text-muted-foreground">
              <BrandWord /> · {lang === 'he' ? 'קניון דלק, קצרין' : 'Delek Mall, Katzrin'}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-7 lg:grid-cols-12">
            {/* MID Plane: Direct Contact + Embedded Map */}
            <DepthParallax plane="mid" speed={22} targetRef={contactRef} className="flex flex-col gap-5 lg:col-span-6">
              <Card className="rounded-3xl border-[#3a2719]/14 bg-[#fbf6ee] p-4 shadow-[0_16px_36px_-18px_rgba(31,20,12,0.2)] sm:p-6">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <Button
                    asChild
                    size="lg"
                    className="tactile-press h-12 rounded-full bg-olive font-bold text-[#f7efe2] hover:bg-[#283e2c]"
                  >
                    <a href={SITE_META.whatsappHref} target="_blank" rel="noreferrer">
                      <MessageCircle data-icon="inline-start" />
                      {lang === 'he' ? 'וואטסאפ מהיר' : 'WhatsApp Us'}
                    </a>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="tactile-press h-12 rounded-full border-[#3a2719]/24 bg-[#fffaf2] font-bold text-foreground hover:bg-[#ede1cf]"
                  >
                    <a href={SITE_META.phoneHref}>
                      <Phone data-icon="inline-start" />
                      <bdi dir="ltr">{SITE_META.phoneDisplay}</bdi>
                    </a>
                  </Button>
                </div>

                <div className="mt-4 flex flex-col gap-2.5 border-t border-[#3a2719]/12 pt-4 text-sm">
                  <a
                    href={SITE_META.emailHref}
                    className="inline-flex min-h-[44px] items-center gap-2.5 font-medium text-foreground hover:text-amber"
                  >
                    <Mail className="size-4 shrink-0 text-amber" aria-hidden="true" />
                    <bdi dir="ltr">{SITE_META.email}</bdi>
                  </a>
                  <p className="inline-flex items-center gap-2.5 font-medium text-foreground">
                    <MapPin className="size-4 shrink-0 text-olive" aria-hidden="true" />
                    <span>{SITE_META.address[lang]}</span>
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {lang === 'he'
                      ? 'פייסבוק, אינסטגרם, טיקטוק: '
                      : 'Facebook, Instagram, TikTok: '}
                    <BrandWord className="font-bold text-foreground" />
                  </p>
                </div>

                <div className="mt-4 flex flex-col gap-2.5 border-t border-[#3a2719]/12 pt-4 sm:flex-row">
                  <Button
                    asChild
                    size="sm"
                    variant="outline"
                    className="tactile-press min-h-[46px] flex-1 rounded-full border-[#3a2719]/22 bg-[#fffaf2] font-bold"
                  >
                    <a href={SITE_META.wazeHref} target="_blank" rel="noreferrer">
                      <Navigation data-icon="inline-start" />
                      {lang === 'he' ? 'פתחו ב-Waze' : 'Open in Waze'}
                    </a>
                  </Button>
                  <Button
                    asChild
                    size="sm"
                    variant="outline"
                    className="tactile-press min-h-[46px] flex-1 rounded-full border-[#3a2719]/22 bg-[#fffaf2] font-bold"
                  >
                    <a href={SITE_META.googleMapsHref} target="_blank" rel="noreferrer">
                      <MapPin data-icon="inline-start" />
                      {lang === 'he' ? 'Google Maps' : 'Google Maps'}
                    </a>
                  </Button>
                </div>
              </Card>

              {/* Map Embed */}
              <div className="overflow-hidden rounded-3xl border border-[#3a2719]/16 bg-[#ede1cf] shadow-[0_16px_36px_-18px_rgba(31,20,12,0.22)]">
                <iframe
                  title={lang === 'he' ? 'מפת קצרין — קניון דלק' : 'Katzrin map — Delek Mall'}
                  src={SITE_META.osmEmbedUrl}
                  loading="lazy"
                  className="h-56 w-full border-0 sm:h-64"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#3a2719]/12 bg-[#fbf6ee] px-4 py-3 text-xs text-muted-foreground">
                  <span className="font-semibold text-foreground">
                    {SITE_META.address[lang]}
                  </span>
                  <span dir="ltr" className="tabular-nums">
                    32.9935° N, 35.6915° E
                  </span>
                </div>
              </div>
            </DepthParallax>

            {/* FG Plane: Validated Contact Form glides ahead */}
            <DepthParallax plane="fg" speed={38} targetRef={contactRef} className="lg:col-span-6">
              <Card className="h-full rounded-3xl border-[#3a2719]/14 bg-[#fbf6ee] p-4 shadow-[0_22px_48px_-18px_rgba(31,20,12,0.24)] sm:p-7">
                <div className="mb-5">
                  <h3 className="font-display text-2xl font-black text-foreground">
                    {lang === 'he' ? 'שלחו הודעה או בדקו תאריך' : 'Send a message'}
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {SITE_META.wixBookingsNote[lang]}
                  </p>
                </div>

                {contactDone ? (
                  <div className="flex flex-col items-center gap-3 py-10 text-center">
                    <span className="flex size-14 items-center justify-center rounded-full bg-olive/15 text-olive">
                      <CheckCircle2 className="size-7" aria-hidden="true" />
                    </span>
                    <h4 className="font-display text-xl font-bold text-foreground">
                      {lang === 'he' ? 'הודעה מוכנה לשליחה!' : 'Message received!'}
                    </h4>
                    <p className="max-w-xs text-sm text-muted-foreground">
                      {lang === 'he'
                        ? `הפנייה מאומתת ומופנית ל-${SITE_META.email}.`
                        : `Validated and prepared for ${SITE_META.email}.`}
                    </p>
                    <Button
                      variant="outline"
                      onClick={() => setContactDone(false)}
                      className="mt-2 min-h-[44px] rounded-full"
                    >
                      {lang === 'he' ? 'שליחת הודעה נוספת' : 'Send another message'}
                    </Button>
                  </div>
                ) : (
                  <form
                    onSubmit={ctForm.handleSubmit(onContactSubmit)}
                    className="flex flex-col gap-4"
                    noValidate
                  >
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="flex flex-col gap-1.5">
                        <Label htmlFor="ct-name">{lang === 'he' ? 'שם' : 'Name'}</Label>
                        <Input
                          id="ct-name"
                          className="h-11 rounded-xl border-[#3a2719]/22 bg-[#fffaf2]"
                          aria-invalid={Boolean(ctForm.formState.errors.name)}
                          {...ctForm.register('name')}
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <Label htmlFor="ct-phone">{lang === 'he' ? 'טלפון' : 'Phone'}</Label>
                        <Input
                          id="ct-phone"
                          type="tel"
                          dir="ltr"
                          className="h-11 rounded-xl border-[#3a2719]/22 bg-[#fffaf2] text-start"
                          aria-invalid={Boolean(ctForm.formState.errors.phone)}
                          {...ctForm.register('phone')}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="flex flex-col gap-1.5">
                        <Label htmlFor="ct-email">{lang === 'he' ? 'אימייל' : 'Email'}</Label>
                        <Input
                          id="ct-email"
                          type="email"
                          dir="ltr"
                          className="h-11 rounded-xl border-[#3a2719]/22 bg-[#fffaf2] text-start"
                          aria-invalid={Boolean(ctForm.formState.errors.email)}
                          {...ctForm.register('email')}
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <Label htmlFor="ct-date">
                          {lang === 'he' ? 'תאריך מועדף' : 'Preferred date'}
                        </Label>
                        <Input
                          id="ct-date"
                          type="date"
                          className="h-11 rounded-xl border-[#3a2719]/22 bg-[#fffaf2]"
                          {...ctForm.register('preferredDate')}
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="ct-planning">
                        {lang === 'he' ? 'מה אתם מתכננים?' : "What you're planning"}
                      </Label>
                      <Textarea
                        id="ct-planning"
                        rows={4}
                        placeholder={
                          lang === 'he'
                            ? 'יום הולדת, בר מצווה, יום גיבוש, טורניר או שאלה כללית...'
                            : 'Birthday party, bar mitzvah, team outing, tournament, or question...'
                        }
                        className="rounded-xl border-[#3a2719]/22 bg-[#fffaf2]"
                        aria-invalid={Boolean(ctForm.formState.errors.planning)}
                        {...ctForm.register('planning')}
                      />
                      {ctForm.formState.errors.planning ? (
                        <span className="text-xs font-medium text-destructive">
                          {lang === 'he'
                            ? 'ספרו לנו בקצרה מה אתם מתכננים'
                            : 'Tell us briefly what you are planning'}
                        </span>
                      ) : null}
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      className="tactile-press mt-1 h-12 rounded-full bg-amber font-bold text-[#fffaf2] shadow-[0_12px_24px_-10px_rgba(196,116,29,0.7)] hover:bg-[#a65f14]"
                    >
                      <Send data-icon="inline-start" />
                      {lang === 'he' ? 'שליחת הודעה' : 'Send Inquiry'}
                    </Button>
                  </form>
                )}
              </Card>
            </DepthParallax>
          </div>
        </div>
      </section>
    </>
  )
}
