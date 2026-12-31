import { useCallback, useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { TooltipProvider } from '@/components/ui/tooltip'
import { Toaster } from '@/components/ui/sonner'
import { SiteHeader } from '@/components/SiteHeader'
import { HeroCurtain } from '@/components/HeroCurtain'
import { ActivityPillarsStage } from '@/components/ActivityPillarsStage'
import { VelocityRibbons } from '@/components/motion/VelocityRibbon'
import { ShowcaseRail } from '@/components/ShowcaseRail'
import { PartiesStackSection } from '@/components/PartiesStackSection'
import { PricesAndMenuSection } from '@/components/PricesAndMenuSection'
import { ParallaxGallery } from '@/components/ParallaxGallery'
import { CommunityAndAbout } from '@/components/CommunityAndAbout'
import { OpeningAndContactSection } from '@/components/OpeningAndContactSection'
import {
  AccessibilityDialog,
  BookingSheet,
  FloatingWhatsAppAndMobileDock,
  SiteFooter,
} from '@/components/SiteFooterAndOverlays'
import { MountainCompass } from '@/components/motion/MountainCompass'
import {
  MARQUEE_RIBBONS,
  type Lang,
  type PillarKey,
} from '@/data/siteConfig'
import {
  instantSeekProgress,
  startScrollEngine,
  watchReveals,
} from '@/lib/scroll-engine'

declare global {
  interface Window {
    __motionQA?: {
      seek: (progress: number) => { y: number; maxScroll: number; progress: number }
      getState: () => { lang: Lang; dir: string; scrollY: number; progress: number; pillar: PillarKey }
      setLang: (lang: Lang) => void
    }
  }
}

export function App() {
  // Brief rule: Hebrew (RTL) is the main language, English (LTR) is the second
  const [lang, setLang] = useState<Lang>('he')
  const [activePillar, setActivePillar] = useState<PillarKey>('bowling')
  const [accessibilityOpen, setAccessibilityOpen] = useState(false)
  const [bookingState, setBookingState] = useState<{
    open: boolean
    preset: string
    withAddon: boolean
    computedTotal: string
  }>({ open: false, preset: 'birthday', withAddon: false, computedTotal: '' })

  // Keep <html lang dir> synchronized dynamically for full RTL/LTR mirroring
  useEffect(() => {
    const dir = lang === 'he' ? 'rtl' : 'ltr'
    document.documentElement.lang = lang
    document.documentElement.dir = dir
  }, [lang])

  // Boot single-loop Scrolltide + Lenis scroll engine & progressive reveal observer
  useEffect(() => {
    const stopScroll = startScrollEngine()
    const stopReveals = watchReveals(document)
    return () => {
      stopScroll()
      stopReveals()
    }
  }, [])

  // Deterministic QA hook for Playwright/DevTools scroll & RTL verification
  useEffect(() => {
    window.__motionQA = {
      seek: (progress: number) => instantSeekProgress(progress),
      getState: () => {
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
        return {
          lang,
          dir: document.documentElement.dir,
          scrollY: window.scrollY,
          progress: Number((window.scrollY / max).toFixed(4)),
          pillar: activePillar,
        }
      },
      setLang: (next: Lang) => setLang(next),
    }
    return () => {
      delete window.__motionQA
    }
  }, [lang, activePillar])

  const openBooking = useCallback((preset = 'birthday', withAddon = false, computedTotal = '') => {
    setBookingState({ open: true, preset, withAddon, computedTotal })
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <TooltipProvider>
        <div
          dir={lang === 'he' ? 'rtl' : 'ltr'}
          className="min-h-screen bg-background text-foreground selection:bg-amber/25"
        >
          <SiteHeader
            lang={lang}
            onChangeLang={setLang}
            onSelectPillar={setActivePillar}
            onOpenBooking={(preset) => openBooking(preset)}
            onOpenAccessibility={() => setAccessibilityOpen(true)}
          />

          <main>
            {/* Pattern 1: Curtain / Iris Clip-Path Hero + Split Kinetic Headline */}
            <HeroCurtain
              lang={lang}
              onOpenBooking={(preset) => openBooking(preset)}
            />

            {/* Pattern 5: Dual Velocity-Reactive Kinetic Marquee Ribbons */}
            <VelocityRibbons
              topItems={MARQUEE_RIBBONS.top}
              bottomItems={MARQUEE_RIBBONS.bottom}
              lang={lang}
            />

            {/* Pattern 2: Sticky Pinned Four Activity Pillars Narrative Switcher */}
            <ActivityPillarsStage
              lang={lang}
              activePillar={activePillar}
              onSelectPillar={setActivePillar}
              onOpenBooking={(preset) => openBooking(preset)}
            />

            {/* Pattern 3: Horizontal Glide Showcase Rail (Desktop Pinned / Mobile Embla RTL Swipe) */}
            <ShowcaseRail lang={lang} />

            {/* Pattern 4: Stacked Sticky Elevation Cards for Parties, Events, IDF & Camps */}
            <PartiesStackSection
              lang={lang}
              onBookPackage={(preset, withAddon, total) => openBooking(preset, withAddon, total)}
            />

            {/* Pattern 6: Animated Tabular Counter Roll-Ups + Responsive Prices/Menu/Hours */}
            <PricesAndMenuSection lang={lang} />

            {/* Pattern 7: Parallax Masked Dual-Frame Gallery (All 6 Venue Photos + Supplementary) */}
            <ParallaxGallery lang={lang} />

            {/* About Us, 10% Charity, Local Business Sponsorships */}
            <CommunityAndAbout lang={lang} />

            {/* Pattern 9: Opening Summer, 2028 Card + Birthday Club + Contact & Map */}
            <OpeningAndContactSection lang={lang} />
          </main>

          <SiteFooter
            lang={lang}
            onOpenAccessibility={() => setAccessibilityOpen(true)}
            onOpenBooking={(preset) => openBooking(preset)}
          />

          {/* Pattern 8: Scroll-Linked Mountain Compass + Persistent WhatsApp & Mobile Quick Dock */}
          <MountainCompass lang={lang} />
          <FloatingWhatsAppAndMobileDock
            lang={lang}
            onOpenBooking={(preset) => openBooking(preset)}
          />

          {/* Accessible Overlays */}
          <AccessibilityDialog
            open={accessibilityOpen}
            onOpenChange={setAccessibilityOpen}
            lang={lang}
          />
          <BookingSheet
            open={bookingState.open}
            onOpenChange={(open) => setBookingState((s) => ({ ...s, open }))}
            lang={lang}
            preset={bookingState.preset}
            withAddon={bookingState.withAddon}
            computedTotal={bookingState.computedTotal}
          />
          <Toaster position={lang === 'he' ? 'bottom-left' : 'bottom-right'} richColors />
        </div>
      </TooltipProvider>
    </MotionConfig>
  )
}

export default App
