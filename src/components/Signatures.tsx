import { useRef } from 'react'
import { images } from '../data/images'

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
  const trackRef = useRef<HTMLDivElement>(null)
  const drag = useRef({ down: false, startX: 0, startLeft: 0 })

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current
    if (!el) return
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
    <section id="signaturen" className="border-b border-charcoal/10 bg-ivory py-24 sm:py-28">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <p className="eyebrow-ink" data-reveal>
              Aus der Küche
            </p>
            <h2 className="h2 mt-5 max-w-[16ch]" data-words>
              Fünf Teller, die bleiben.
            </h2>
          </div>
          <div className="flex items-center gap-6" data-reveal>
            <p className="hidden font-sans text-[0.625rem] uppercase tracking-wide2 text-charcoal/40 sm:block">
              Ziehen oder wischen
            </p>
            <div className="hidden gap-2 sm:flex">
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
        className="no-scrollbar mt-12 flex cursor-grab touch-pan-x snap-x snap-proximity gap-6 overflow-x-auto overscroll-x-contain px-5 pb-2 active:cursor-grabbing sm:px-8 lg:px-14 [scroll-padding-left:1.25rem] sm:[scroll-padding-left:2rem] lg:[scroll-padding-left:3.5rem]"
      >
        {signatures.map((dish, index) => (
          <article
            key={dish.name}
            data-card
            data-reveal
            data-reveal-delay={String(index * 0.05)}
            className="group w-[78vw] shrink-0 select-none sm:w-[52vw] lg:w-[30rem]"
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
                className="aspect-[4/5] w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
              />
            </div>
            <div className="mt-5 flex items-baseline justify-between gap-4 border-t border-charcoal/15 pt-4">
              <span className="font-display text-[1.5rem] leading-none text-brass">{dish.course}</span>
              <span className="num font-sans text-[0.8125rem] text-charcoal/70">{dish.price}</span>
            </div>
            <h3 className="mt-3 font-display text-[1.85rem] font-light leading-tight text-charcoal">{dish.name}</h3>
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
