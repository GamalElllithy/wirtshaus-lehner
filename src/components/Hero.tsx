import { useEffect, useRef } from 'react'
import SplitType from 'split-type'
import { images } from '../data/images'
import { site } from '../data/site'
import { openingState, todayLine } from '../lib/hours'
import { gsap, prefersReducedMotion, scrollTo } from '../lib/motion'

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const imageRef = useRef<HTMLImageElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const state = openingState()

  useEffect(() => {
    if (prefersReducedMotion()) return

    let ctx: gsap.Context | null = null
    let started = false

    const start = () => {
      if (started) return
      started = true
      ctx = gsap.context(() => {
        const title = titleRef.current
        const split = title ? new SplitType(title, { types: 'lines,words' }) : null
        const fades = gsap.utils.toArray<HTMLElement>('[data-hero-fade]')

        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
        tl.fromTo(
          imageRef.current,
          { scale: 1.18, filter: 'brightness(0.5)' },
          { scale: 1, filter: 'brightness(1)', duration: 2.4, ease: 'power2.out' },
          0,
        )
          .from(fades, { y: 26, opacity: 0, duration: 1.1, stagger: 0.11 }, 0.15)
          .from(
            split ? split.words : [],
            { yPercent: 118, duration: 1.2, stagger: 0.06, ease: 'power4.out' },
            0.1,
          )

        gsap.to(imageRef.current, {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
      }, sectionRef)
    }

    window.addEventListener('wirtshaus:ready', start)
    const fallback = window.setTimeout(start, 2600)

    return () => {
      window.removeEventListener('wirtshaus:ready', start)
      window.clearTimeout(fallback)
      ctx?.revert()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      id="start"
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-forest-deep text-ivory"
    >
      <div className="absolute inset-0 overflow-hidden">
        <img
          ref={imageRef}
          src={images.hero.src}
          width={images.hero.w}
          height={images.hero.h}
          alt={images.hero.alt}
          fetchPriority="high"
          className="h-[112%] w-full object-cover object-center will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/85 via-forest-deep/40 to-forest-deep/95" />
        <div className="absolute inset-0 bg-forest-deep/20" />
      </div>

      <div className="shell relative z-10 flex min-h-[100svh] flex-col justify-between pb-8 pt-28 sm:pb-10 sm:pt-32">
        <div className="flex flex-1 flex-col justify-center">
          <p className="eyebrow" data-hero-fade>
            Bad Tölz · Oberbayern · seit 1908
          </p>
          <h1 ref={titleRef} className="display mt-5 max-w-[15ch] text-ivory sm:mt-6">
            Bayerische Küche, wie sie hierher gehört.
          </h1>
          <p className="mt-7 max-w-[30rem] body-light sm:mt-8" data-hero-fade>
            Brotzeit, Klassiker aus der Pfanne und Gerichte, die nach Jahreszeit und Region schmecken. Täglich
            frisch gekocht, seit vier Generationen an der Marktstraße.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4" data-hero-fade>
            <button type="button" className="btn-ox" onClick={() => scrollTo('#reservierung')} data-cursor>
              Tisch reservieren
            </button>
            <button
              type="button"
              onClick={() => scrollTo('#speisekarte')}
              className="group inline-flex items-center gap-3 font-sans text-[0.625rem] font-semibold uppercase tracking-wide2 text-ivory/80 transition-colors hover:text-ivory"
              data-cursor
            >
              Zur Speisekarte
              <span className="h-px w-8 origin-left bg-brass transition-transform duration-300 group-hover:scale-x-150" />
            </button>
          </div>
        </div>

        <div
          className="mt-14 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-ivory/15 pt-5 font-sans text-[0.625rem] uppercase tracking-wide2 text-ivory/55"
          data-hero-fade
        >
          <span className="num flex items-center gap-2">
            <span
              aria-hidden="true"
              className={`inline-block h-1.5 w-1.5 rounded-full ${state.open ? 'bg-brass' : 'bg-ivory/30'}`}
            />
            {todayLine()}
          </span>
          <span className="num hidden sm:inline">
            {site.street} · {site.zip} {site.city}
          </span>
          <span className="num hidden md:inline">Warme Küche bis 21:30 Uhr</span>
          <span className="flex items-center gap-2 text-ivory/40">
            Scrollen
            <span className="h-6 w-px bg-ivory/25" />
          </span>
        </div>
      </div>
    </section>
  )
}
