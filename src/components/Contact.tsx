import { openingHours, site, weekOrder } from '../data/site'
import MapEmbed from './MapEmbed'

export default function Contact() {
  return (
    <section id="kontakt" aria-labelledby="kontakt-titel" className="scroll-mt-24 border-b border-rule bg-paper-2">
      <div className="wrap py-14 sm:py-16 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="label">Kontakt und Anfahrt</p>
            <h2 id="kontakt-titel" className="h2 mt-3 max-w-[18ch]">
              Marktstraße 12, Bad Tölz.
            </h2>

            <address className="mt-6 not-italic text-[1rem] leading-relaxed">
              <span className="font-medium">{site.name}</span>
              <br />
              {site.street}
              <br />
              {site.zip} {site.city}
            </address>

            <dl className="mt-6 space-y-2 text-[0.9375rem]">
              <div className="flex gap-3">
                <dt className="w-24 shrink-0 text-ink-mute">Telefon</dt>
                <dd className="num">
                  <a href={site.phoneHref} className="underline decoration-ink/25 underline-offset-4 hover:decoration-ink">
                    {site.phone}
                  </a>
                </dd>
              </div>
              <div className="flex gap-3">
                <dt className="w-24 shrink-0 text-ink-mute">E-Mail</dt>
                <dd>
                  <a
                    href={`mailto:${site.email}`}
                    className="underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
                  >
                    {site.email}
                  </a>
                </dd>
              </div>
            </dl>

            <div className="mt-8 border-t border-rule pt-6">
              <h3 className="label">Öffnungszeiten</h3>
              <table className="mt-3 w-full max-w-[19rem] text-[0.875rem]">
                <tbody>
                  {weekOrder.map((idx) => {
                    const day = openingHours[idx]
                    return (
                      <tr key={day.day} className="text-ink-soft">
                        <th scope="row" className="py-[3px] pr-4 text-left font-normal">
                          {day.day}
                        </th>
                        <td className="num py-[3px] text-right">
                          {day.hours ? `${day.hours[0]}–${day.hours[1]} Uhr` : 'Ruhetag'}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
              <p className="num mt-3 text-[0.75rem] text-ink-mute">{site.kitchen}</p>
            </div>

            <div className="mt-8 border-t border-rule pt-6">
              <h3 className="label">Anfahrt</h3>
              <ul className="mt-3 space-y-2 text-[0.875rem] leading-snug text-ink-soft">
                <li>
                  <span className="text-ink">Mit der Bahn:</span> BOB bis Bahnhof Bad Tölz, von dort etwa acht
                  Minuten zu Fuß über die Marktstraße.
                </li>
                <li>
                  <span className="text-ink">Mit dem Auto:</span> Parkplätze im Umfeld der Marktstraße; bitte
                  Rücksicht auf die Anwohner nehmen.
                </li>
                <li>
                  <span className="text-ink">Barrierefrei:</span> stufenloser Zugang über den Innenhof,
                  barrierefreies WC im Erdgeschoss.
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <MapEmbed />
            <p className="mt-2 text-[0.75rem] text-ink-mute">
              Karte: OpenStreetMap-Mitwirkende, Lizenz ODbL. Der Kartendienst wird nur nach Einwilligung geladen.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
