import { images } from '../data/images'
import { site } from '../data/site'
import { goToSection } from '../lib/nav'
import { openingState } from '../lib/hours'

export default function Hero() {
  const state = openingState()

  return (
    <section id="start" aria-labelledby="hero-titel" className="border-b border-rule">
      <div className="wrap grid items-center gap-10 py-12 sm:py-14 lg:grid-cols-12 lg:gap-14 lg:py-16">
        <div className="lg:col-span-7">
          <p className="label">Oberbayerisches Wirtshaus · Bad Tölz</p>
          <h1 id="hero-titel" className="h1 mt-4 max-w-[16ch]">Bayerische Küche, wie sie hierher gehört.</h1>
          <p className="lead mt-6 max-w-[46ch]">
            Seit 1908 an der Marktstraße. Wir kochen Brotzeit, Klassiker und Saisonales mit Produkten aus der
            Region, jeden Tag frisch. Montag ist Ruhetag.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button type="button" className="btn-primary" onClick={() => goToSection('speisekarte')}>
              Speisekarte ansehen
            </button>
            <button type="button" className="btn-outline" onClick={() => goToSection('reservierung')}>
              Tisch reservieren
            </button>
          </div>

          <p className="mt-8 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-rule pt-5 text-[0.875rem] text-ink-soft">
            <span
              aria-hidden="true"
              className={`inline-block h-1.5 w-1.5 rounded-full ${state.open ? 'bg-green' : 'bg-ink-mute/60'}`}
            />
            <span className="font-medium text-ink">{state.headline}</span>
            <span className="num">{state.detail}</span>
            <span aria-hidden="true" className="hidden text-ink-mute sm:inline">·</span>
            <span className="num">{site.kitchen}</span>
          </p>
        </div>

        <figure className="lg:col-span-5">
          <div className="overflow-hidden bg-paper-2">
            <img
              src={images.stube.src}
              width={images.stube.w}
              height={images.stube.h}
              alt={images.stube.alt}
              fetchPriority="high"
              className="aspect-[4/5] w-full object-cover object-[50%_72%]"
            />
          </div>
          <figcaption className="mt-2.5 text-[0.75rem] leading-snug text-ink-mute">
            Die Stube: 60 Plätze, Tische aus Ahorn, Wände aus dem Jahr 1908.
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
