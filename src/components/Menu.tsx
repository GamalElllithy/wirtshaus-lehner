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
    <li>
      <div className="flex items-baseline gap-3">
        <h4 className="font-serif text-[1.0625rem] font-medium leading-snug">{dish.name}</h4>
        <span aria-hidden="true" className="mb-[5px] flex-1 border-b border-dotted border-rule" />
        <span className="num whitespace-nowrap text-[0.9375rem] font-medium">{dish.price}</span>
      </div>
      {dish.description && (
        <p className="mt-1 max-w-[44ch] text-[0.875rem] leading-snug text-ink-soft">{dish.description}</p>
      )}
      {meta.length > 0 && (
        <p className="mt-1.5 text-[0.75rem] text-ink-mute">{meta.join(' · ')}</p>
      )}
    </li>
  )
}

export default function Menu() {
  const [active, setActive] = useState(menu[0].id)
  const category = menu.find((c) => c.id === active) ?? menu[0]

  return (
    <section id="speisekarte" aria-labelledby="speisekarte-titel" className="scroll-mt-24 border-b border-rule">
      <div className="wrap py-14 sm:py-16 lg:py-20">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="label">Speisekarte</p>
            <h2 id="speisekarte-titel" className="h2 mt-3 max-w-[20ch]">
              Was gerade auf den Tisch kommt.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pt-8">
            <p className="text-[0.9375rem] leading-relaxed text-ink-soft">
              Unsere Karte wechselt mit der Jahreszeit: Wild im Herbst, Bärlauch im Frühjahr, Spargel im Mai. Was
              gerade Saison hat, steht zusätzlich auf der Tafel im Eingang.
            </p>
            <p className="num mt-3 text-[0.8125rem] leading-snug text-ink-mute">
              Alle Preise in Euro inklusive gesetzlicher Mehrwertsteuer. Kinderportionen auf Anfrage.
            </p>
          </div>
        </div>

        <div className="mt-10 border-b border-rule">
          <div role="tablist" aria-label="Speisekarte" className="-mb-px flex flex-wrap gap-x-1 pb-px">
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
                  className={`whitespace-nowrap border-b-2 px-3 py-3 text-[0.9375rem] transition-colors sm:px-4 ${
                    isActive
                      ? 'border-ink font-medium text-ink'
                      : 'border-transparent text-ink-soft hover:text-ink'
                  }`}
                >
                  <span className="hidden sm:inline">{c.title}</span>
                  <span className="sm:hidden">{c.short}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div
          role="tabpanel"
          id={`panel-${category.id}`}
          aria-labelledby={`tab-${category.id}`}
          className="mt-8"
        >
          {category.note && (
            <p className="mb-6 max-w-[60ch] text-[0.875rem] leading-snug text-ink-soft">{category.note}</p>
          )}
          <ul className="grid gap-x-14 gap-y-7 md:grid-cols-2">
            {category.dishes.map((dish) => (
              <DishRow key={dish.name} dish={dish} />
            ))}
          </ul>
        </div>

        <div className="mt-12 border-t border-rule pt-6">
          <details className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[0.9375rem] font-medium">
              <span>Allergene und Zusatzstoffe</span>
              <span aria-hidden="true" className="text-ink-mute transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <div className="mt-6 grid gap-8 sm:grid-cols-2">
              <div>
                <h3 className="label">Allergene</h3>
                <ul className="mt-3 space-y-1.5">
                  {allergens.map((a) => (
                    <li key={a.code} className="flex gap-3 text-[0.8125rem] leading-snug text-ink-soft">
                      <span className="w-4 shrink-0 font-semibold text-ink">{a.code}</span>
                      <span>{a.label}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="label">Zusatzstoffe</h3>
                <ul className="mt-3 space-y-1.5">
                  {additives.map((a) => (
                    <li key={a.code} className="flex gap-3 text-[0.8125rem] leading-snug text-ink-soft">
                      <span className="num w-4 shrink-0 font-semibold text-ink">{a.code}</span>
                      <span>{a.label}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </details>
          <p className="mt-6 max-w-[75ch] text-[0.8125rem] leading-relaxed text-ink-mute">
            Die Kennzeichnung erfolgt nach Anhang II der Lebensmittelinformationsverordnung (LMIV). Auskunft über
            Allergene und Zusatzstoffe erteilt unser Personal auf Anfrage (§ 15 LMIV). In unserer Küche werden viele
            Zutaten verarbeitet; Spuren anderer Allergene lassen sich nicht ausschließen.
          </p>
        </div>
      </div>
    </section>
  )
}
