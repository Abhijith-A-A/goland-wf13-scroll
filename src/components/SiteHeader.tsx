import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Menu, CalendarDays, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { BrandWord } from '@/components/motion/BrandWord'
import { Magnetic } from '@/components/motion/MagneticButton'
import { OliveSprig } from '@/components/motion/OliveSprig'
import {
  NAV_ITEMS,
  FOOTER_SECONDARY_LINKS,
  SITE_META,
  type Lang,
  type PillarKey,
} from '@/data/siteConfig'
import { scrollToTarget } from '@/lib/scroll-engine'
import { cn } from '@/lib/utils'

interface SiteHeaderProps {
  lang: Lang
  onChangeLang: (lang: Lang) => void
  onSelectPillar: (pillar: PillarKey) => void
  onOpenBooking: (preset?: string) => void
  onOpenAccessibility: () => void
}

export function SiteHeader({
  lang,
  onChangeLang,
  onSelectPillar,
  onOpenBooking,
  onOpenAccessibility,
}: SiteHeaderProps) {
  const [scrolled, setScrolled] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (id: string, pillar?: PillarKey) => {
    setDrawerOpen(false)
    if (pillar) onSelectPillar(pillar)
    if (id === 'accessibility') {
      onOpenAccessibility()
      return
    }
    window.setTimeout(() => scrollToTarget(`#${id}`), 60)
  }

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300',
        scrolled
          ? 'border-b border-[#3a2719]/15 bg-[#f6efe4]/92 shadow-[0_8px_24px_-14px_rgba(31,20,12,0.22)] backdrop-blur-md'
          : 'border-b border-transparent bg-[#f6efe4]/72 backdrop-blur-sm',
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:gap-3 sm:px-6 lg:h-[74px] lg:px-8">
        {/* Brand */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="tactile-press group flex shrink-0 items-center gap-1.5 rounded-xl py-1 text-start focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber sm:gap-2"
          aria-label="GO.Land home"
        >
          <span className="flex size-8 items-center justify-center rounded-xl bg-hearth text-[#f0b34f] shadow-[0_6px_16px_-6px_rgba(23,15,9,0.5)] sm:size-9">
            <OliveSprig className="w-6 text-[#f0b34f] sm:w-7" />
          </span>
          <span className="flex flex-col leading-none">
            <BrandWord className="text-[1.15rem] font-black text-foreground sm:text-2xl" />
            <span className="hidden text-[11px] font-medium text-muted-foreground sm:block">
              {SITE_META.tagline[lang]}
            </span>
          </span>
        </button>

        {/* Desktop Nav */}
        <nav
          aria-label={lang === 'he' ? 'ניווט ראשי' : 'Primary navigation'}
          className="hidden items-center gap-0.5 xl:flex"
        >
          {NAV_ITEMS.slice(1).map((item) => (
            <button
              key={`${item.id}-${item.label.en}`}
              type="button"
              onClick={() => handleNav(item.id, item.pillar)}
              className="tactile-press rounded-lg px-2.5 py-2 text-[14px] font-medium text-[#3b2e24] transition-colors hover:bg-[#e8d5bb]/55 hover:text-foreground focus-visible:outline-2 focus-visible:outline-amber"
            >
              {item.label[lang]}
            </button>
          ))}
        </nav>

        {/* Controls: Language switcher + CTA + Mobile drawer */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {/* Shared-element layoutId Language Toggle */}
          <div
            role="group"
            aria-label={lang === 'he' ? 'בחירת שפה' : 'Language selector'}
            className="relative flex items-center rounded-full border border-[#3a2719]/18 bg-[#ede1cf]/90 p-0.5 shadow-inner"
            dir="ltr"
          >
            {(['he', 'en'] as const).map((code) => {
              const active = lang === code
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => onChangeLang(code)}
                  aria-pressed={active}
                  className={cn(
                    'tactile-press relative z-10 min-h-[38px] min-w-[38px] rounded-full px-2 text-xs font-bold tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-amber sm:min-h-[36px] sm:min-w-[42px] sm:px-2.5',
                    active ? 'text-[#fffaf2]' : 'text-[#4e3e32] hover:text-foreground',
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId="lang-pill-active"
                      transition={{ type: 'spring', duration: 0.42, bounce: 0.16 }}
                      className="absolute inset-0 -z-10 rounded-full bg-olive shadow-[0_4px_12px_-4px_rgba(52,78,57,0.55)]"
                    />
                  ) : null}
                  {code === 'he' ? 'עב' : 'EN'}
                </button>
              )
            })}
          </div>

          <div className="hidden sm:block">
            <Magnetic intensity={0.2}>
              <Button
                onClick={() => onOpenBooking('birthday')}
                className="tactile-press h-10 rounded-full bg-amber px-4 text-sm font-bold text-[#fffaf2] shadow-[0_10px_24px_-10px_rgba(196,116,29,0.75)] hover:bg-[#a86216]"
              >
                <CalendarDays data-icon="inline-start" />
                {lang === 'he' ? 'הזמינו עכשיו' : 'Book Now'}
              </Button>
            </Magnetic>
          </div>

          {/* Mobile / Tablet Navigation Drawer */}
          <Sheet open={drawerOpen} onOpenChange={setDrawerOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                aria-label={lang === 'he' ? 'פתחו תפריט' : 'Open menu'}
                className="tactile-press size-11 rounded-full border-[#3a2719]/20 bg-[#fbf6ee] text-foreground hover:bg-[#ede1cf] xl:hidden"
              >
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent
              side={lang === 'he' ? 'right' : 'left'}
              className="flex w-[88vw] max-w-sm flex-col border-[#3a2719]/15 bg-[#f6efe4] text-foreground"
            >
              <SheetHeader className="border-b border-[#3a2719]/12 pb-4 text-start">
                <SheetTitle className="flex items-center gap-2 text-2xl font-black">
                  <BrandWord />
                </SheetTitle>
                <SheetDescription className="text-muted-foreground">
                  {SITE_META.tagline[lang]} · {SITE_META.openingBanner[lang]}
                </SheetDescription>
              </SheetHeader>

              <div className="flex flex-1 flex-col gap-1 overflow-y-auto py-4">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={`drawer-${item.id}-${item.label.en}`}
                    type="button"
                    onClick={() => handleNav(item.id, item.pillar)}
                    className="tactile-press flex min-h-[48px] items-center justify-between rounded-xl px-3.5 text-start font-display text-lg font-bold text-foreground hover:bg-[#e8d5bb]/60"
                  >
                    <span>{item.label[lang]}</span>
                  </button>
                ))}

                <div className="my-3 h-px bg-[#3a2719]/14" />

                <div className="flex flex-wrap gap-2 px-1">
                  {FOOTER_SECONDARY_LINKS.map((item) => (
                    <button
                      key={`drawer-sec-${item.id}`}
                      type="button"
                      onClick={() => handleNav(item.id)}
                      className="tactile-press min-h-[42px] rounded-full border border-[#3a2719]/18 bg-[#fbf6ee] px-3.5 text-sm font-medium text-[#3b2e24] hover:bg-[#ede1cf]"
                    >
                      {item.label[lang]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-2.5 border-t border-[#3a2719]/12 pt-4">
                <Button
                  onClick={() => {
                    setDrawerOpen(false)
                    onOpenBooking('birthday')
                  }}
                  className="tactile-press h-12 w-full rounded-full bg-amber text-base font-bold text-[#fffaf2] hover:bg-[#a86216]"
                >
                  <CalendarDays data-icon="inline-start" />
                  {lang === 'he' ? 'בדקו תאריך למסיבה' : 'Check a Date'}
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="tactile-press h-12 w-full rounded-full border-olive/35 bg-[#fbf6ee] text-base font-bold text-olive hover:bg-olive/10"
                >
                  <a href={SITE_META.whatsappHref} target="_blank" rel="noreferrer">
                    <MessageCircle data-icon="inline-start" />
                    <bdi dir="ltr">{SITE_META.phoneDisplay}</bdi>
                  </a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
