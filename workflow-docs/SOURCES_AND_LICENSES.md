# Sources, Audit & Open-Source Licenses (`SOURCES_AND_LICENSES.md`)

**Workflow:** #13 — Real-Source Template Skills (`Scrolltide` / `Cinematic Scroll`)  
**Audit Date:** December 31, 2026  
**Research Tools Used:** Exa (`web_search_exa`) and Firecrawl (`firecrawl_scrape`)

---

## 1. Audited & REJECTED Sources (Critical Dec 2026 Trap Check)

| Source / Repo | Audited URL | Reason Rejected |
|---|---|---|
| `Arnie936/wow-sites-skill` (Ref `[18]`, senn-tech audit Dec 15, 2026) | https://github.com/Arnie936/wow-sites-skill via https://senn-tech.com/en/blog/websites-with-scroll-effects-ai-skill | **REJECTED.** (1) Repository shipped with **NO LICENSE file** as of Dec 15, 2026 (all rights reserved by default; unsafe for client/commercial embedding). (2) Default `deploy.md` packs a ZIP and uploads to a remote vendor sandbox (`<subdomain>.higgsfield.app`), plus affiliate referral onboarding in `setup.md`. (3) Relies on scroll-scrubbed Higgsfield video blobs (~350–450 credits/page) which stutter on mobile. |

> **Trap check verified:** Zero code, zero prompts, and zero deploy scripts were copied from `wow-sites-skill`.

---

## 2. Verified Real-Source Scroll Skills & Motion Patterns Used

| Source / Repo | License (Verified Dec 31, 2026) | URL | How Used in GO.Land |
|---|---|---|---|
| **`scrolltide/ai-studio-skill`** (Ref `[25]`, `[29]`) | **Dual License — MIT** for instructions, `house-style.md`, `patterns/`, `checks.md`, `scripts/scrollshot.mjs`, and `library/INDEX.md` (`library/*.md` builds are © Scrolltide, excluded here) | https://github.com/scrolltide/ai-studio-skill (LICENSE read verbatim via Firecrawl) | Adapted the **MIT-licensed** vanilla scroll choreography patterns directly: `patterns/engine.md` (single rAF loop + Lenis + `drive()` viewport guard + reversible `pinProgress`), `patterns/layers.md` (layered depth motion), `patterns/reel.md` (pinned vertical-to-horizontal showcase reel with focus line & inner image drift), `patterns/drawn.md` (SVG `pathLength="1"` self-drawing route + rider), `patterns/reveals.md` (progressive reveal fallback), and `patterns/type.md` (tracking/blur resolve). |
| **`Motionsites-AI/claude-skill`** (Ref `[28]`) | **MIT License** for instructions, code, cinematic scroll, walk-in, and 3D website prompts (`examples/` and `media/` are © MotionSites, excluded here) | https://github.com/Motionsites-AI/claude-skill (LICENSE read verbatim via Firecrawl) | Followed Cinematic Scroll's forward-and-reverse sign-off discipline (every scroll segment must play forward scrolling down AND restore cleanly scrolling back up) and segmented choreography checklists. |
| **`motiondivision/motion` & `framer-motion`** (Ref `[38]`) | **MIT License** | https://github.com/motiondivision/motion | Springs, shared-element `layoutId` language switcher & filter tabs, `useScroll`/`useTransform`/`useVelocity` stacked cards & velocity-reactive marquee, `AnimatePresence` drawers/modals. |
| **`greensock/GSAP`** (Ref `[38]`) | **GreenSock Standard "No Charge" License** (100% free incl. plugins for commercial use) | https://github.com/greensock/GSAP | ScrollTrigger coordination & smooth scrub verification where helpful alongside Scrolltide's `engine.md`. |
| **`darkroomengineering/lenis`** (Ref `[38]`) | **MIT License** | https://github.com/darkroomengineering/lenis | Smooth wheel scrolling inside single rAF loop, disabled automatically under `prefers-reduced-motion: reduce`. |
| **`davidjerleke/embla-carousel`** | **MIT License** | https://github.com/davidjerleke/embla-carousel | Native touch-swipe mobile showcase carousel with RTL `direction` mirroring. |
| **`shadcn/ui` + Radix UI** | **MIT License** | https://github.com/shadcn-ui/ui | Accessible Dialog, Tabs, Accordion, Checkbox, Select, Switch, Label, Tooltip, Button, Badge, Card, Table, Separator, Sheet/Drawer primitives. |
| **`magicuidesign/magicui`** | **MIT License** | https://github.com/magicuidesign/magicui | Installed/adapted premade `Marquee` and `NumberTicker` patterns with RTL mirroring & velocity modulation. |
| **`ibelick/motion-primitives`** | **MIT License** | https://github.com/ibelick/motion-primitives | Installed/adapted premade `Magnetic`, `Tilt`, and `TextEffect` split-kinetic reveal primitives. |
| **`nolly-studio/cult-ui`** | **MIT License** | https://github.com/nolly-studio/cult-ui | Installed/adapted tactile card depth & interactive reveal styling patterns. |
| **`DavidHDev/react-bits`** (Ref `[40]`) | **MIT + Commons Clause v1.0** (free for personal & commercial websites/apps; no standalone component resale) | https://github.com/DavidHDev/react-bits | Split-text/blur headline choreography reference & `src/components/motion/` integration. |
| **`imskyleen/animate-ui`** | **MIT + Commons Clause** (free for websites/apps; no standalone resale) | https://github.com/imskyleen/animate-ui | Reference for accessible animated Radix primitives. |
| **`emilkowalski/vaul` & `sonner`** | **MIT License** | https://github.com/emilkowalski/vaul | Mobile-first spring Drawer (`vaul`) & toast notifications (`sonner`). |
| **`lucide-react`** | **ISC License** | https://github.com/lucide-icons/lucide | Consistent single-weight UI icons throughout. |

> **Aceternity UI audit note:** Free tier (`100+` components at `ui.aceternity.com`) is free for personal & commercial websites without redistribution. **Aceternity UI Pro** is paid/proprietary — excluded. Zero paid/Pro components used.

---

## 3. Media Assets & Provenance

### Uploaded Real Venue Photos (`app/public/assets/` — Client-Supplied)
1. `bowling-lanes-lodge.jpg` (2000×1116) — Bowling lanes, reclaimed timber columns, stone bar, Golan hills outside
2. `party-loft-mezzanine.jpg` (2000×1116) — Upstairs mezzanine birthday party loft overlooking lanes & bar
3. `vr-arena-lodge.jpg` (2000×1116) — GO.Land VR Arena inside warm wood/stone lodge
4. `laser-tag-western.jpg` (2000×1116) — Western-themed two-level laser tag arena
5. `laser-tag-entrance.jpg` (2000×1116) — Rustic timber & stone Laser Tag entrance
6. `laser-tag-mezzanine.jpg` (2000×1116) — Two-level timber & stone Laser Tag interior from mezzanine

### Supplementary Free-License Editorial Photos (`app/public/generated/` — Placeholder, Replaceable by Client)
> **Note on native `image-generator`:** On Dec 31, 2026 during this run, the native Nano Banana `image-generator` subagent returned **HTTP 429 (`ResourceExhausted`, quota reset ~5h)**. Per brief rules, **Higgsfield MCP was NOT used** and zero credits were spent. Instead, 5 high-resolution, free-license photos were sourced and visually verified (zero cheeseburgers/pork, zero neon arcade clichés, zero watermarks):

| Local File | Source & Author | License | Notes |
|---|---|---|---|
| `golan-galilee.jpg` (1920×1009) | Wikimedia Commons — *Zairon* (`Golan_Hights_Blick_von_den_Golanhöhen_auf_den_See_Genezareth_3.JPG`) | **CC BY-SA 4.0** | Real view from the Golan Heights toward the Sea of Galilee. |
| `golan-hills-golden.jpg` (1400×933) | Pexels `#28577053` — *Taha Yasin Ünal* | **Pexels Free License** | Sunlit golden-hour rolling hills mood placeholder (clearly replaceable). |
| `olive-branch.jpg` (1200×1800) | Pexels `#39337489` — *Emre Gencer* | **Pexels Free License** | Olive branch with green olives in sunlight. |
| `kosher-burger-lodge.jpg` (1400×933) | Pexels `#9011742` — *Chantel* | **Pexels Free License** | Sesame-bun beef burger & fries on warm wood table (visually checked: no cheese, no pork — placeholder replaceable with real kitchen photo). |
| `bowling-pins.jpg` (1400×935) | Pexels `#7429588` — *Pavel Danilyuk* | **Pexels Free License** | Ten-pin bowling deck with warm lane reflections. |

*(Rejected during visual audit: Pexels `#38896824` contained ham/cheese and was immediately deleted.)*
