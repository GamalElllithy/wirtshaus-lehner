import { images } from '../data/images'
import { rooms, site } from '../data/site'

export default function Rooms({ onRequestRoom }: { onRequestRoom: () => void }) {
  return (
    <section id="raeume" aria-labelledby="raeume-titel" className="scroll-mt-24 border-b border-rule bg-paper-2">
      <div className="wrap py-14 sm:py-16 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <img
              src={images.tischGedeckt.src}
              width={images.tischGedeckt.w}
              height={images.tischGedeckt.h}
              alt={images.tischGedeckt.alt}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover lg:aspect-[4/5]"
            />
          </div>
          <div className="lg:col-span-7">
            <p className="label">Räume und Feiern</p>
            <h2 id="raeume-titel" className="h2 mt-3 max-w-[20ch]">
              Stüberl, Stube und Biergarten.
            </h2>
            <p className="mt-5 max-w-[58ch] text-[1rem] leading-relaxed text-ink-soft">
              Für Feiern haben wir drei Räume. Für Hochzeiten, Taufen, Vereinsabende und Firmenessen stellen wir
              eine eigene Karte zusammen, ab zehn Personen nach Absprache. Anfragen bitte mindestens zwei Wochen
              vorher, samstags ist die Stube ab 18 Uhr oft ausgebucht.
            </p>

            <table className="mt-8 w-full border-t border-rule text-[0.9375rem]">
              <caption className="sr-only">Räume und Platzzahlen</caption>
              <tbody className="divide-y divide-rule">
                {rooms.map((room) => (
                  <tr key={room.name}>
                    <th scope="row" className="py-3.5 pr-4 text-left font-serif text-[1.0625rem] font-medium">
                      {room.name}
                    </th>
                    <td className="num py-3.5 pr-4 text-right align-baseline text-ink-soft sm:text-left">{room.seats}</td>
                    <td className="hidden py-3.5 text-[0.875rem] text-ink-soft sm:table-cell">{room.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button type="button" className="btn-primary" onClick={onRequestRoom}>
                Raum anfragen
              </button>
              <a href={site.phoneHref} className="btn-quiet num">
                oder {site.phone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
