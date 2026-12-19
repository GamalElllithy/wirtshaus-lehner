import { useEffect, useRef } from 'react'
import { images } from '../data/images'
import { gsap, prefersReducedMotion } from '../lib/motion'

const signatures = [
  {
    course: 'I',
    name: 'Obatzda mit Brezn und Radi',
    description: 'Camembert, Butter, Zwiebel und Paprika, dazu eine Brezn und Radieschen aus dem Garten.',
    price: '9,40 €',
    img: images.obatzda,
  },
  {
    course: 'II',
    name: 'Schweinshaxe',
    description: 'Drei Stunden im Ofen, knusprig gebraten, mit Dunkelbiersoße, Semmelknödel und Krautsalat.',
    price: '24,80 €',
    img: images.haxe,
  },
  {
    course: 'III',
    name: 'Schweinsbraten',
    description: 'Vom Nacken, über Nacht gebeizt, mit Kartoffelknödel und Blaukraut.',
    price: '18,60 €',
    img: images.schweinsbraten,
  },
  {
    course: 'IV',
    name: 'Käsespätzle',
    description: 'Hausgemachte Spätzle mit Bergkäse und Röstzwiebeln, dazu ein kleiner Salat.',
    price: '14,60 €',
    img: images.kaesespaetzle,
  },
  {
    course: 'V',
    name: 'Kaiserschmarrn',
    description: 'Im Guss gebacken, mit Puderzucker und Apfelmus. Für zwei zum Teilen.',
    price: '9,60 €',
    img: images.kaiserschmarrn,
  },
]

export default function Signatures() {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const fillRef = useRef<HTMLSpanElement>(null)
  const countRef = useRef<HTMLSpanElement>(null)
  const drag = useRef({ down: false, startX: 0, startLeft: 0 })

  useEffect(() => {
    if (prefersReducedMotion()) return
    const section = sectionRef.current
    const track = trackRef.current
    if (!section || !track) return

    const mm = gsap.matchMedia()
    mm.add('(min-width: 1024px)', () => {
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth + 56)
      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => '+=' + Math.round(distance() + window.innerHeight * 0.45),
          pin: true,
          scrub: 0.7,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (fillRef.current) fillRef.current.style.transform = `scaleX(${self.progress})`
            if (countRef.current) {
              const index = Math.min(
                signatures.length,
                Math.max(1, Math.round(self.progress * (signatures.length - 1)) + 1),
              )
              countRef.current.textContent = String(index).padStart(2, '0')
            }
          },
        },
      })
      return () => {
        tween.scrollTrigger?.kill()
        tween.kill()
        gsap.set(track, { x: 0 })
      }
    })
    return () => mm.revert()
  }, [])

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current
    if (!el || window.innerWidth >= 1024) return
    drag.current = { down: true, startX: event.clientX, startLeft: el.scrollLeft }
    el.setPointerCapture(event.pointerId)
  }

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current
    if (!el || !drag.current.down) return
    el.scrollLeft = drag.current.startLeft - (event.clientX - drag.current.startX)
  }

  const endDrag = () => {
    drag.current.down = false
  }

  const step = (direction: 1 | -1) => {
    const el = trackRef.current
    if (!el) return
    const card = el.querySelector<HTMLElement>('[data-card]')
    const width = card ? card.offsetWidth + 24 : 420
    el.scrollBy({ left: width * direction, behavior: 'smooth' })
  }

  return (
    <section
      ref={sectionRef}
      id="signaturen"
      className="relative overflow-hidden border-b border-charcoal/10 bg-ivory py-24 sm:py-28 lg:flex lg:h-[100svh] lg:flex-col lg:justify-start lg:pb-6 lg:pt-[5.25rem]"
    >
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <p className="eyebrow-ink" data-reveal>
              Aus der Küche
            </p>
            <h2
              className="mt-4 max-w-[18ch] font-display font-light leading-[0.95] tracking-[-0.015em] text-charcoal"
              style={{ fontSize: 'clamp(1.9rem, 3.4vw, 3.1rem)' }}
              data-words
            >
              Fünf Teller, die bleiben.
            </h2>
          </div>

          <div className="flex items-center gap-6" data-reveal>
            <p className="font-sans text-[0.625rem] uppercase tracking-wide2 text-charcoal/40 lg:hidden">
              Ziehen oder wischen
            </p>
            <div className="hidden gap-2 sm:flex lg:hidden">
              <button
                type="button"
                aria-label="Vorheriges Gericht"
                onClick={() => step(-1)}
                className="flex h-11 w-11 items-center justify-center border border-charcoal/20 text-charcoal/70 transition-colors hover:border-charcoal hover:text-charcoal"
                data-cursor
              >
                ←
              </button>
              <button
                type="button"
                aria-label="Nächstes Gericht"
                onClick={() => step(1)}
                className="flex h-11 w-11 items-center justify-center border border-charcoal/20 text-charcoal/70 transition-colors hover:border-charcoal hover:text-charcoal"
                data-cursor
              >
                →
              </button>
            </div>

            <div className="hidden w-56 items-center gap-4 lg:flex" aria-hidden="true">
              <span className="num font-sans text-[0.6875rem] tracking-[0.12em] text-charcoal/70">
                <span ref={countRef}>01</span>
                <span className="text-charcoal/30"> / 0{signatures.length}</span>
              </span>
              <span className="relative block h-px flex-1 bg-charcoal/15">
                <span ref={fillRef} className="absolute inset-0 origin-left scale-x-0 bg-oxblood" />
              </span>
            </div>
          </div>
        </div>
      </div>

      <div
        ref={trackRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={endDrag}
        className="no-scrollbar mt-10 flex touch-pan-x snap-x snap-proximity gap-6 overflow-x-auto overscroll-x-contain px-5 pb-2 active:cursor-grabbing sm:px-8 lg:mt-10 lg:overflow-x-visible lg:px-14 lg:pb-0"
      >
        {signatures.map((dish, index) => (
          <article
            key={dish.name}
            data-card
            className="group w-[78vw] shrink-0 select-none sm:w-[52vw] lg:w-[20rem] xl:w-[22rem]"
            style={{ scrollSnapAlign: 'start' }}
          >
            <div className="overflow-hidden bg-ivory-dim">
              <img
                src={dish.img.src}
                width={dish.img.w}
                height={dish.img.h}
                alt={dish.img.alt}
                loading={index < 2 ? 'eager' : 'lazy'}
                draggable={false}
                className="aspect-[4/5] w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04] lg:aspect-[5/6]"
              />
            </div>
            <div className="mt-5 flex items-baseline justify-between gap-4 border-t border-charcoal/15 pt-4">
              <span className="font-display text-[1.5rem] leading-none text-brass">{dish.course}</span>
              <span className="num font-sans text-[0.8125rem] text-charcoal/70">{dish.price}</span>
            </div>
            <h3 className="mt-3 font-display text-[1.7rem] font-light leading-tight text-charcoal">{dish.name}</h3>
            <p className="mt-2 max-w-[34ch] font-sans text-[0.875rem] leading-[1.7] text-charcoal/60">
              {dish.description}
            </p>
          </article>
        ))}
        <div className="w-4 shrink-0 sm:w-8" aria-hidden="true" />
      </div>
    </section>
  )
}
