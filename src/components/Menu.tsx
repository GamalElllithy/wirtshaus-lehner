import { useState } from 'react'
import { additives, allergens, menu } from '../data/menu'
import type { Dish } from '../data/menu'

function DishRow({ dish }: { dish: Dish }) {
  const meta = [
    dish.allergens?.length ? dish.allergens.join(', ') : null,
    dish.additives?.length ? `Zusatzstoffe ${dish.additives.join(', ')}` : null,
    dish.vg ? 'vegan' : dish.v ? 'vegetarisch' : null,
  ].filter(Boolean)

  return (
    <li className="border-b border-charcoal/10 pb-5">
      <div className="flex items-baseline gap-4">
        <h4 className="font-display text-[1.3125rem] font-normal leading-snug text-charcoal">{dish.name}</h4>
        <span aria-hidden="true" className="mb-1 flex-1 border-b border-dotted border-charcoal/20" />
        <span className="num whitespace-nowrap font-sans text-[0.8125rem] font-medium text-charcoal">
          {dish.price}
        </span>
      </div>
      {dish.description && (
        <p className="mt-1.5 max-w-[42ch] font-sans text-[0.8125rem] leading-[1.65] text-charcoal/55">
          {dish.description}
        </p>
      )}
      {meta.length > 0 && (
        <p className="mt-1.5 font-sans text-[0.6875rem] tracking-[0.04em] text-charcoal/35">{meta.join(' · ')}</p>
      )}
    </li>
  )
}

export default function Menu() {
  const [active, setActive] = useState(menu[0].id)
  const category = menu.find((c) => c.id === active) ?? menu[0]

  return (
    <section id="speisekarte" className="bg-ivory py-24 sm:py-28">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="eyebrow-ink" data-reveal>
              Speisekarte
            </p>
            <h2 className="h2 mt-5 max-w-[14ch]" data-words>
              Die Karte.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pt-10">
            <p className="font-sans text-[0.875rem] leading-[1.8] text-charcoal/65" data-reveal>
              Was gerade Saison hat, steht zusätzlich auf der Tafel im Eingang. Allergene und Zusatzstoffe sind bei
              jedem Gericht gekennzeichnet.
            </p>
            <p className="num mt-3 font-sans text-[0.6875rem] uppercase tracking-wide2 text-charcoal/40" data-reveal>
              Alle Preise in Euro inkl. gesetzlicher MwSt. · Kinderportionen auf Anfrage
            </p>
          </div>
        </div>

        <div className="mt-12 border-b border-charcoal/15">
          <div role="tablist" aria-label="Speisekarte" className="-mb-px flex flex-wrap gap-x-6 gap-y-0">
            {menu.map((c) => {
              const isActive = c.id === category.id
              return (
                <button
                  key={c.id}
                  role="tab"
                  id={`tab-${c.id}`}
                  aria-selected={isActive}
                  aria-controls={`panel-${c.id}`}
                  type="button"
                  onClick={() => setActive(c.id)}
                  data-cursor
                  className={`relative whitespace-nowrap border-b pb-3 pt-2 font-sans text-[0.625rem] font-semibold uppercase tracking-wide2 transition-colors ${
                    isActive
                      ? 'border-oxblood text-charcoal'
                      : 'border-transparent text-charcoal/45 hover:text-charcoal'
                  }`}
                >
                  {c.short}
                </button>
              )
            })}
          </div>
        </div>

        <div role="tabpanel" id={`panel-${category.id}`} aria-labelledby={`tab-${category.id}`} className="mt-10">
          <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
            <h3 className="font-display text-[1.75rem] font-light text-charcoal">{category.title}</h3>
            {category.note && (
              <p className="max-w-[38ch] font-sans text-[0.75rem] leading-snug text-charcoal/45">{category.note}</p>
            )}
          </div>
          <ul className="grid gap-x-16 gap-y-6 md:grid-cols-2">
            {category.dishes.map((dish) => (
              <DishRow key={dish.name} dish={dish} />
            ))}
          </ul>
        </div>

        <div className="mt-14 border-t border-charcoal/15 pt-8">
          <details className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4" data-cursor>
              <span className="font-sans text-[0.625rem] font-semibold uppercase tracking-wide2 text-charcoal/70">
                Allergene und Zusatzstoffe
              </span>
              <span aria-hidden="true" className="text-charcoal/40 transition-transform duration-300 group-open:rotate-45">
                +
              </span>
            </summary>
            <div className="mt-8 grid gap-10 sm:grid-cols-2">
              <div>
                <p className="eyebrow-ink">Allergene</p>
                <ul className="mt-4 space-y-1.5">
                  {allergens.map((a) => (
                    <li key={a.code} className="flex gap-3 font-sans text-[0.75rem] leading-snug text-charcoal/55">
                      <span className="w-4 shrink-0 font-semibold text-charcoal/80">{a.code}</span>
                      <span>{a.label}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="eyebrow-ink">Zusatzstoffe</p>
                <ul className="mt-4 space-y-1.5">
                  {additives.map((a) => (
                    <li key={a.code} className="flex gap-3 font-sans text-[0.75rem] leading-snug text-charcoal/55">
                      <span className="num w-4 shrink-0 font-semibold text-charcoal/80">{a.code}</span>
                      <span>{a.label}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </details>
          <p className="mt-8 max-w-[70ch] font-sans text-[0.6875rem] leading-[1.8] text-charcoal/40">
            Die Kennzeichnung erfolgt nach Anhang II der Lebensmittelinformationsverordnung (LMIV). Auskunft über
            Allergene und Zusatzstoffe erteilt unser Personal auf Anfrage (§ 15 LMIV). In unserer Küche werden viele
            Zutaten verarbeitet; Spuren anderer Allergene lassen sich nicht ausschließen.
          </p>
        </div>
      </div>
    </section>
  )
}
