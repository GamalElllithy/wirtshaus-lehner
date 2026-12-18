import { images } from '../data/images'

const plates = [
  { img: images.obatzda, name: 'Obatzda mit Brezn und Radi', price: '9,40 €' },
  { img: images.haxe, name: 'Schweinshaxe', price: '24,80 €' },
  { img: images.schweinsbraten, name: 'Schweinsbraten', price: '18,60 €' },
  { img: images.kaesespaetzle, name: 'Käsespätzle', price: '14,60 €' },
  { img: images.kaiserschmarrn, name: 'Kaiserschmarrn', price: '9,60 €' },
  { img: images.apfelstrudel, name: 'Apfelstrudel', price: '7,40 €' },
]

export default function Kitchen() {
  return (
    <section id="kueche" aria-labelledby="kueche-titel" className="border-b border-rule bg-paper-2">
      <div className="wrap py-14 sm:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="label">Aus der Küche</p>
            <h2 id="kueche-titel" className="h2 mt-3">
              Sechs Teller, die immer auf der Karte stehen.
            </h2>
          </div>
          <p className="max-w-[34ch] text-[0.8125rem] leading-snug text-ink-soft">
            Fotografiert im Wirtshaus, an normalen Tagen, ohne Studio.
          </p>
        </div>

        <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-x-6 lg:grid-cols-3">
          {plates.map((plate) => (
            <li key={plate.name}>
              <div className="overflow-hidden bg-paper">
                <img
                  src={plate.img.src}
                  width={plate.img.w}
                  height={plate.img.h}
                  alt={plate.img.alt}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                />
              </div>
              <div className="mt-2 flex items-baseline justify-between gap-3">
                <p className="text-[0.875rem] leading-snug">{plate.name}</p>
                <p className="num shrink-0 text-[0.8125rem] text-ink-soft">{plate.price}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
