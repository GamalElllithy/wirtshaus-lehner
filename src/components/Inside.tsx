import { images } from '../data/images'

const shots = [
  { img: images.tischGedeckt, caption: 'Das Stüberl für Feiern bis 20 Personen', span: 'sm:col-span-7', ratio: 'aspect-[4/3]' },
  { img: images.platz, caption: 'Tische vor dem Haus, Mai bis September', span: 'sm:col-span-5', ratio: 'aspect-[4/5]' },
  { img: images.breznBacken, caption: 'Brezn vom Blech, jeden Morgen', span: 'sm:col-span-5', ratio: 'aspect-[4/5]' },
  { img: images.stubeHell, caption: 'Der Nebenraum am Nachmittag', span: 'sm:col-span-7', ratio: 'aspect-[4/3]' },
]

export default function Inside() {
  return (
    <section id="stube" className="bg-ivory py-24 sm:py-28">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow-ink" data-reveal>
              Im Wirtshaus
            </p>
            <h2 className="h2 mt-5 max-w-[15ch]" data-words>
              Stube, Stüberl, Biergarten.
            </h2>
          </div>
          <p className="max-w-[30ch] font-sans text-[0.8125rem] leading-[1.75] text-charcoal/55" data-reveal>
            Fotografiert im Wirtshaus, an normalen Tagen, ohne Studio.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-12">
          {shots.map((shot) => (
            <figure key={shot.caption} className={shot.span} data-reveal>
              <div className="overflow-hidden bg-ivory-dim">
                <img
                  src={shot.img.src}
                  width={shot.img.w}
                  height={shot.img.h}
                  alt={shot.img.alt}
                  loading="lazy"
                  className={`${shot.ratio} w-full object-cover`}
                />
              </div>
              <figcaption className="mt-3 font-sans text-[0.6875rem] uppercase tracking-wide2 text-charcoal/40">
                {shot.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
