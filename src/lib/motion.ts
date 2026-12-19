import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import SplitType from 'split-type'

gsap.registerPlugin(ScrollTrigger)

let lenis: Lenis | null = null
let tickerFn: ((time: number) => void) | null = null

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function startSmoothScroll() {
  if (prefersReducedMotion() || lenis) return
  lenis = new Lenis({ duration: 1.05, touchMultiplier: 1.6, wheelMultiplier: 1 })
  lenis.on('scroll', ScrollTrigger.update)
  tickerFn = (time: number) => lenis?.raf(time * 1000)
  gsap.ticker.add(tickerFn)
  gsap.ticker.lagSmoothing(0)
}

export function scrollTo(target: string | number, offset = -70) {
  if (lenis) {
    lenis.scrollTo(target as string | number, { offset, duration: 1.2 })
    return
  }
  if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: 'smooth' })
    return
  }
  document.querySelector(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export function scrollToTop(immediate = true) {
  if (lenis) lenis.scrollTo(0, { immediate })
  else window.scrollTo(0, 0)
}

/**
 * Scroll-gebundene Auftritte. Wird pro Route einmal aufgerufen und beim
 * Verlassen der Route zurückgesetzt.
 */
export function initReveals(scope: HTMLElement | null) {
  if (prefersReducedMotion()) return () => {}
  const root = scope ?? document.body

  const ctx = gsap.context(() => {
    gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
      gsap.fromTo(
        el,
        { y: 44, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.1,
          ease: 'power3.out',
          delay: Number(el.dataset.revealDelay ?? 0),
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        },
      )
    })

    gsap.utils.toArray<HTMLElement>('[data-words]').forEach((el) => {
      const split = new SplitType(el, { types: 'lines,words' })
      gsap.from(split.words, {
        yPercent: 118,
        duration: 1.05,
        ease: 'power4.out',
        stagger: 0.05,
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      })
    })

    gsap.utils.toArray<HTMLElement>('[data-clip]').forEach((el) => {
      gsap.fromTo(
        el,
        { clipPath: 'inset(0% 0% 100% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.5,
          ease: 'power4.inOut',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        },
      )
    })

    gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
      const amount = Number(el.dataset.parallax ?? 12)
      gsap.fromTo(
        el,
        { yPercent: -amount / 2 },
        {
          yPercent: amount / 2,
          ease: 'none',
          scrollTrigger: {
            trigger: el.parentElement ?? el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      )
    })
  }, root)

  ScrollTrigger.refresh()
  return () => ctx.revert()
}

export { gsap, ScrollTrigger }
