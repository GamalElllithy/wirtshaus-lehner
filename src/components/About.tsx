import { images } from '../data/images'

const facts = [
  { label: 'Haus', value: '1908 erbaut' },
  { label: 'Familie', value: 'Vierte Generation' },
  { label: 'Plätze', value: '60 in der Stube, 40 im Biergarten' },
  { label: 'Küche', value: 'Regional und saisonal' },
]

export default function About() {
  return (
    <section id="wirtshaus" aria-labelledby="wirtshaus-titel" className="scroll-mt-24 border-b border-rule">
      <div className="wrap py-14 sm:py-16 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <p className="label">Das Wirtshaus</p>
            <h2 id="wirtshaus-titel" className="h2 mt-3 max-w-[22ch]">
              Ein Haus an der Marktstraße, seit 1908.
            </h2>
            <div className="mt-6 space-y-4 text-[1rem] leading-relaxed text-ink-soft">
              <p>
                Das Wirtshaus steht seit 1908 an der Marktstraße, ein paar Schritte von der Isar entfernt. 1952 hat
                die Familie Lehner die Stube übernommen; heute führen Stefan und Anna Lehner das Haus in vierter
                Generation.
              </p>
              <p>
                Gekocht wird, was die Region hergibt: Käse aus dem Allgäu, Wild aus dem Isarwinkel, Brot und Brezn
                von der Bäckerei im Ort, Wurst vom Metzger in Dietramszell. Die Karte wechselt mit der Jahreszeit.
              </p>
              <p>
                Die Stube ist getäfelt, die Tische sind aus Ahorn, und wenn es voll ist, wird es laut. Das ist keine
                Bar und keine Designküche, sondern ein Wirtshaus, in dem man auch ohne Reservierung noch einen Platz
                bekommt, wenn man früh genug kommt.
              </p>
            </div>
            <dl className="mt-8 grid grid-cols-2 gap-x-8 gap-y-5 border-t border-rule pt-6">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="label">{fact.label}</dt>
                  <dd className="mt-1 text-[0.9375rem] leading-snug">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-4">
              <figure>
                <img
                  src={images.kuecheSpaetzle.src}
                  width={images.kuecheSpaetzle.w}
                  height={images.kuecheSpaetzle.h}
                  alt={images.kuecheSpaetzle.alt}
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover"
                />
                <figcaption className="mt-2 text-[0.75rem] leading-snug text-ink-mute">
                  Spätzle werden von Hand gepresst, jeden Vormittag.
                </figcaption>
              </figure>
              <figure className="mt-8">
                <img
                  src={images.gasthaus.src}
                  width={images.gasthaus.w}
                  height={images.gasthaus.h}
                  alt={images.gasthaus.alt}
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover"
                />
                <figcaption className="mt-2 text-[0.75rem] leading-snug text-ink-mute">
                  Der Eingang liegt an der Marktstraße, der Biergarten im Innenhof.
                </figcaption>
              </figure>
            </div>
          </div>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { img: images.bierhalle, caption: 'Stube, vor dem Service' },
            { img: images.biergarten, caption: 'Biergarten, Mai bis September' },
            { img: images.serviceBier, caption: 'Helles vom Fass' },
          ].map((item) => (
            <li key={item.caption}>
              <img
                src={item.img.src}
                width={item.img.w}
                height={item.img.h}
                alt={item.img.alt}
                loading="lazy"
                className="aspect-[3/2] w-full object-cover"
              />
              <p className="mt-2 text-[0.75rem] leading-snug text-ink-mute">{item.caption}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
