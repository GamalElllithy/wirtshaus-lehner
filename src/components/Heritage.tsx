import { images } from '../data/images'

const chapters = [
  { year: '1908', text: 'Das Haus an der Marktstraße wird als Gasthaus erbaut, zwei Straßen von der Isar entfernt.' },
  { year: '1952', text: 'Die Familie Lehner übernimmt die Stube und führt sie seither in vierter Generation.' },
  { year: 'Heute', text: '60 Plätze in der Stube, 40 im Biergarten, eine Karte, die mit der Jahreszeit wechselt.' },
]

export default function Heritage() {
  return (
    <section id="erbe" className="relative overflow-hidden bg-forest-deep py-24 text-ivory sm:py-32">
      <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <p className="eyebrow" data-reveal>
            Bayerisches Erbe
          </p>
          <h2 className="h2 mt-6 max-w-[13ch] text-ivory" data-words>
            Seit 1908 an der Marktstraße.
          </h2>
          <p className="mt-8 max-w-[42ch] body-light" data-reveal>
            Die Stube ist getäfelt, die Tische sind aus Ahorn, und wenn es voll ist, wird es laut. Das ist keine Bar
            und keine Designküche, sondern ein Wirtshaus, in dem man auch ohne Reservierung noch einen Platz bekommt,
            wenn man früh genug kommt.
          </p>

          <ul className="mt-12 space-y-6 border-t border-ivory/15 pt-8">
            {chapters.map((chapter) => (
              <li key={chapter.year} className="grid grid-cols-[4.5rem_1fr] gap-4" data-reveal>
                <span className="font-display text-[1.25rem] leading-none text-brass">{chapter.year}</span>
                <span className="font-sans text-[0.8125rem] leading-[1.75] text-ivory/60">{chapter.text}</span>
              </li>
            ))}
          </ul>
        </div>

        <figure className="lg:col-span-6">
          <div className="overflow-hidden" data-clip>
            <img
              src={images.stube.src}
              width={images.stube.w}
              height={images.stube.h}
              alt={images.stube.alt}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover"
              data-parallax="10"
            />
          </div>
          <figcaption className="mt-4 flex items-center justify-between gap-4 font-sans text-[0.6875rem] uppercase tracking-wide2 text-ivory/45">
            <span>Die Stube, Tische aus Ahorn</span>
            <span className="text-brass">Bad Tölz</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
