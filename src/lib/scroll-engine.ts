/**
 * Single-loop scroll choreography engine adapted from Scrolltide's MIT-licensed
 * `patterns/engine.md` (https://github.com/scrolltide/ai-studio-skill).
 *
 * One requestAnimationFrame loop drives Lenis smooth scrolling (when reduced-motion
 * is off) and notifies registered pinned stages. Nothing goes through React state
 * per scroll frame — stages write GPU-only styles directly onto DOM refs.
 */
import Lenis from 'lenis'

export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v))
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t
export const range = (v: number, a: number, b: number) => clamp((v - a) / Math.max(0.0001, b - a))
export const smoothstep = (t: number) => t * t * (3 - 2 * t)
export const easeOutCubic = (t: number) => 1 - (1 - t) ** 3

/**
 * Progress (0 → 1) through a tall section whose inner child is `position: sticky`.
 * Pure reversible function of scroll position — scrolling back up restores every state.
 */
export function pinProgress(el: HTMLElement) {
  const rect = el.getBoundingClientRect()
  const vh = window.innerHeight || 1
  const travel = Math.max(1, rect.height - vh)
  return { p: clamp(-rect.top / travel), rect, vh }
}

type FrameListener = (time: number) => void
const subscribers = new Set<FrameListener>()
let lenis: Lenis | null = null
let rafId = 0
let started = false
let lastScrollY = 0
let scrollVelocity = 0

export function getScrollVelocity() {
  return scrollVelocity
}

export function getLenis() {
  return lenis
}

export function flushAllFrames() {
  const now = performance.now()
  subscribers.forEach((fn) => fn(now))
}

export function startScrollEngine() {
  if (started) return () => stopScrollEngine()
  started = true
  lastScrollY = window.scrollY

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!reduced) {
    lenis = new Lenis({
      lerp: 0.095,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.0,
    })
  }

  const loop = (time: number) => {
    lenis?.raf(time)
    const y = window.scrollY
    scrollVelocity = lerp(scrollVelocity, y - lastScrollY, 0.25)
    lastScrollY = y
    subscribers.forEach((fn) => fn(time))
    rafId = requestAnimationFrame(loop)
  }
  rafId = requestAnimationFrame(loop)

  return () => stopScrollEngine()
}

export function stopScrollEngine() {
  if (!started) return
  started = false
  cancelAnimationFrame(rafId)
  lenis?.destroy()
  lenis = null
}

export function onFrame(fn: FrameListener) {
  subscribers.add(fn)
  return () => {
    subscribers.delete(fn)
  }
}

/**
 * Subscribe a pinned stage to the shared rAF loop.
 * Runs only while near the viewport and only when progress moves.
 */
export function drive(
  section: HTMLElement | null,
  render: (p: number, rect: DOMRect, vh: number) => void,
) {
  if (!section) return () => {}
  let last = -1
  // Paint initial frame immediately so hero/first scroll paints deterministically
  const init = pinProgress(section)
  render(init.p, init.rect, init.vh)
  last = init.p

  return onFrame(() => {
    const { p, rect, vh } = pinProgress(section)
    if (rect.bottom < -vh * 0.25 || rect.top > vh * 1.25) return
    if (Math.abs(p - last) < 0.00005) return
    last = p
    render(p, rect, vh)
  })
}

export function forceDrive(
  section: HTMLElement | null,
  render: (p: number, rect: DOMRect, vh: number) => void,
) {
  if (!section) return
  const { p, rect, vh } = pinProgress(section)
  render(p, rect, vh)
}

export function scrollToTarget(target: string | number) {
  if (typeof target === 'number') {
    if (lenis) lenis.scrollTo(target, { immediate: false, duration: 1.0 })
    else window.scrollTo({ top: target, behavior: 'smooth' })
    return
  }
  const el = document.querySelector(target)
  if (!el) return
  if (lenis) lenis.scrollTo(el as HTMLElement, { offset: -72, duration: 1.1 })
  else el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export function instantSeekProgress(progress: number) {
  const doc = document.documentElement
  const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight)
  const y = clamp(progress, 0, 1) * maxScroll
  if (lenis) lenis.scrollTo(y, { immediate: true, force: true })
  window.scrollTo({ top: y, behavior: 'instant' as ScrollBehavior })
  flushAllFrames()
  return { y, maxScroll, progress: clamp(progress, 0, 1) }
}

/**
 * Scrolltide MIT `patterns/reveals.md` progressive reveal watcher with safety fallback.
 */
export function watchReveals(root: HTMLElement | Document = document) {
  if (!('IntersectionObserver' in window)) {
    root.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-in'))
    return () => {}
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        e.target.classList.add('is-in')
        io.unobserve(e.target)
      }
    },
    { rootMargin: '0px 0px -6% 0px', threshold: 0.05 },
  )
  const watch = () =>
    root.querySelectorAll('[data-reveal]:not(.is-in)').forEach((el) => io.observe(el))
  watch()
  const mo = new MutationObserver(watch)
  mo.observe(root === document ? document.body : root, { childList: true, subtree: true })

  // Reveal elements already above the fold or past viewport during instant QA jumps
  const onScrollSync = () => {
    root.querySelectorAll('[data-reveal]:not(.is-in)').forEach((el) => {
      const r = el.getBoundingClientRect()
      if (r.top < window.innerHeight * 0.96) {
        el.classList.add('is-in')
        io.unobserve(el)
      }
    })
  }
  window.addEventListener('scroll', onScrollSync, { passive: true })
  const fallback = window.setTimeout(onScrollSync, 400)

  return () => {
    mo.disconnect()
    io.disconnect()
    window.removeEventListener('scroll', onScrollSync)
    window.clearTimeout(fallback)
  }
}
