import { images } from '../data/images'

const facts = [
  { label: 'Haus', value: '1908 erbaut' },
  { label: 'Familie', value: 'Vierte Generation' },
  { label: 'Küche', value: 'Regional und saisonal' },
]

export default function Philosophy() {
  return (
    <section id="philosophie" className="relative overflow-hidden bg-forest py-24 text-ivory sm:py-32">
      <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <p className="eyebrow" data-reveal>
            Philosophie
          </p>
          <h2 className="h2 mt-6 max-w-[17ch] text-ivory" data-words>
            Wir kochen, was die Region hergibt.
          </h2>
          <div className="mt-9 grid gap-6 text-ivory/70 sm:grid-cols-2">
            <p className="font-sans text-[0.9375rem] leading-[1.85]" data-reveal>
              Käse aus dem Allgäu, Wild aus dem Isarwinkel, Brot und Brezn von der Bäckerei im Ort, Wurst vom Metzger
              in Dietramszell. Was nicht aus der Region kommt, steht nicht auf der Karte.
            </p>
            <p className="font-sans text-[0.9375rem] leading-[1.85]" data-reveal data-reveal-delay="0.1">
              Gekocht wird jeden Tag frisch, ohne Convenience und ohne große Gesten. Die Karte wechselt mit der
              Jahreszeit: Wild im Herbst, Bärlauch im Frühjahr, Spargel im Mai.
            </p>
          </div>

          <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-ivory/15 pt-8 sm:grid-cols-3" data-reveal>
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className="font-sans text-[0.5625rem] uppercase tracking-wide2 text-brass">{fact.label}</dt>
                <dd className="mt-2 font-display text-[1.25rem] leading-tight text-ivory">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className="lg:col-span-5">
          <div className="overflow-hidden" data-clip>
            <img
              src={images.spaetzle.src}
              width={images.spaetzle.w}
              height={images.spaetzle.h}
              alt={images.spaetzle.alt}
              loading="lazy"
              className="aspect-[3/4] w-full object-cover"
              data-parallax="8"
            />
          </div>
          <figcaption className="mt-4 font-sans text-[0.6875rem] uppercase tracking-wide2 text-ivory/45">
            In der Küche, kurz vor dem Service
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
