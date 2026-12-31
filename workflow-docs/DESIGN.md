# GO.Land — Design System & Scroll Storyboard (`DESIGN.md`)

**Workflow:** #13 — Real-Source Template Skills (`Scrolltide` MIT patterns + `Motionsites-AI` MIT Cinematic Scroll principles + verified open-source component registries)  
**Mode:** Persuade + Experience  
**Brand Name (locked):** `GO.Land` (Latin letters always, even inside Hebrew RTL text via `<bdi dir="ltr">GO.Land</bdi>`)  
**Tagline:** `Where Golanis Get Together` / `איפה הגולנים נפגשים`

## 1. Visual World & Palette (Warm Golan Mountain Lodge)
Drawn directly from the 6 real venue photos (reclaimed cedar timber beams, dressed Golan basalt stone, tungsten amber pendants, olive foliage, warm plaster walls):

| Token | Value | Role |
|---|---|---|
| `--surface-plaster` | `#f6efe4` | Primary breathable warm limestone canvas |
| `--surface-cream` | `#fbf6ee` | Elevated cards, drawers, tables |
| `--surface-linen` | `#ede1cf` | Recessed table headers/inputs, alternating lodge bands |
| `--surface-hearth` | `#17120e` | Deep basalt-charcoal cinema frames & footer |
| `--surface-basalt` | `#231b15` | Elevated dark stone surface inside cinema moments |
| `--ink-primary` | `#1f1712` | Primary body/display text (>14:1 on plaster) |
| `--ink-secondary` | `#544438` | Secondary warm cedar copy (>7.5:1 on plaster) |
| `--ink-on-dark` | `#f7efe2` | Alabaster ink on dark stone |
| `--ink-muted-dark` | `#cbbba5` | Sandstone muted ink on dark stone (>8.5:1) |
| `--accent-amber` | `#c4741d` | Primary warm tungsten CTA (hover `#a35e13`) |
| `--accent-amber-bright` | `#f0b34f` | Amber glow on dark surfaces |
| `--accent-olive` | `#344e39` | Golan pine/olive structural headers & kosher badge |
| `--accent-clay` | `#9b4628` | Roasted terracotta accent (Birthday Club / specials) |
| `--vr-accent` | `#2d6fb8` | **Framed VR accent only** — never page background |
| `--laser-accent` | `#6d45a3` | **Framed Laser Tag accent only** — never page background |

## 2. Typography (Bilingual Hebrew RTL + English LTR)
- **Display headings:** `Rubik` (500–900) — chunky, rounded, bold; full native Hebrew + Latin parity.
- **Body & UI:** `Heebo` (400–700) — warm, legible sans-serif; tabular numerals (`tabular-nums`) for all prices (`₪`), hours, and counters.
- **Script / brush accents:** `Caveat` (Latin short callouts) & `Amatic SC` (Hebrew handwritten accents).

## 3. Motion Tokens
- `--ease-out`: `cubic-bezier(0.23, 1, 0.32, 1)` (entrances, reveals)
- `--ease-in-out`: `cubic-bezier(0.77, 0, 0.175, 1)` (morphs, crossfades)
- `--ease-drawer`: `cubic-bezier(0.32, 0.72, 0, 1)` (sheets, drawers)
- Springs: `{ type: 'spring', duration: 0.45, bounce: 0.16 }` (tactile pills, `layoutId`, magnetic CTAs)
- Properties: GPU-composited `transform`, `opacity`, `clip-path` only.
- CSS Scroll rule: `animation-timeline` always declared **after** `animation` shorthand; `overflow: clip` (never `overflow: hidden`) on sticky ancestors.
- Full `prefers-reduced-motion: reduce` end-states + desktop-only `@media (hover: hover) and (pointer: fine)` hover states.

## 4. Scroll Journey Storyboard (10 Verified Real-Source Patterns)
| Stop | Visitor Question | Pattern | Engine | Avoided Slop |
|---|---|---|---|---|
| 1. Hero Curtain | "What is GO.Land and why does it belong in the Golan?" | Curtain/iris `clip-path` hero window + split kinetic headline + horizon frame | Scrolltide `layers.md` + Motion | No full-page photo bg, no hero metric strip |
| 2. Activity Pillars | "What can we actually do under one roof?" | Sticky pinned 4-pillar switcher (Bowling / VR / Laser Tag / Food) + progress path | Scrolltide `engine.md` + `drawn.md` | No physical VR room claims, no dark nightclub vibe |
| 3. Showcase Rail | "What makes a weekday or Friday feel special?" | Vertical-to-horizontal pinned glide (desktop) + Embla RTL-aware snap swipe (mobile) | Scrolltide `reel.md` + Embla | No scrollbar hijack on phones |
| 4. Kinetic Ribbons | "What's inside at a glance?" | Dual velocity-reactive rustic brushstroke marquees | Magic UI Marquee + Motion `useVelocity` | No neon tickers or eyebrow pill spam |
| 5. Parties Stack | "How do birthdays, bar mitzvahs, and team outings work?" | Stacked sticky elevation cards with live `₪` add-on toggles | Motion `useScroll`/`useTransform` + shadcn | No flat grid cards |
| 6. Numbers + Prices | "How much does it cost and when are you open?" | Tabular counter roll-ups + responsive expandable price/menu/hours tables | Motion Primitives + shadcn Table/Tabs | Zero horizontal overflow on 390px |
| 7. Lodge Gallery | "What does the real place look like?" | Dual-frame parallax masked gallery (all 6 venue photos + supplementary frames) + Dialog lightbox | Scrolltide `layers.md` + shadcn Dialog | Never full-page bg |
| 8. Community & About | "Who built this and who is it for?" | About (Alan & Chana), Soldiers & IDF, Camps, Accessibility placeholder | Scrolltide `reveals.md` + shadcn Accordion | No invented claims |
| 9. Summer 2028 | "When do you open and how do I get Birthday Club offers?" | Opening Summer, 2028 card + validated newsletter & Birthday Club drawer/form | shadcn + RHF + Zod + Sonner | Validated real errors, no fake backend |
| 10. Reverse-Scroll & QA | "Does it stay cohesive scrolling both ways?" | Pure progress-mapped reversible stages + `window.__motionQA.seek()` | Scrolltide `engine.md` | Zero stuck opacity-0 reveals |

## 5. Non-Negotiable Content Rules
- Keep ALL prices, hours, menu items, opening banner, and editable EN/HE text inside `src/data/siteConfig.ts`.
- Leave `[ACCESSIBILITY COORDINATOR CONTACT]` visible in the Accessibility Statement.
- Do NOT describe VR players standing beside one another or in the same room; do NOT claim GO.Land is the only VR arena in the Golan or Upper Galilee.
- Floating WhatsApp button (`+972-58-497-6543`) visible on every view; inquiry forms target `alan@go-land.co.il`.
