import { openingHours, site, weekOrder } from '../data/site'
import MapEmbed from './MapEmbed'

export default function Lage() {
  return (
    <section id="lage" className="border-t border-charcoal/10 bg-ivory py-24 sm:py-28">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="eyebrow-ink" data-reveal>
            Lage und Kontakt
          </p>
          <h2 className="h2 mt-5 max-w-[14ch]" data-words>
            Marktstraße 12, Bad Tölz.
          </h2>

          <address className="mt-8 not-italic font-sans text-[0.9375rem] leading-[1.9] text-charcoal/75" data-reveal>
            {site.name}
            <br />
            {site.street}
            <br />
            {site.zip} {site.city}
          </address>

          <dl className="mt-6 space-y-2 font-sans text-[0.875rem]" data-reveal>
            <div className="flex gap-4">
              <dt className="w-20 shrink-0 text-charcoal/40">Telefon</dt>
              <dd className="num">
                <a href={site.phoneHref} className="underline decoration-brass decoration-1 underline-offset-4">
                  {site.phone}
                </a>
              </dd>
            </div>
            <div className="flex gap-4">
              <dt className="w-20 shrink-0 text-charcoal/40">E-Mail</dt>
              <dd>
                <a href={`mailto:${site.email}`} className="underline decoration-brass decoration-1 underline-offset-4">
                  {site.email}
                </a>
              </dd>
            </div>
          </dl>

          <div className="mt-10 border-t border-charcoal/15 pt-6" data-reveal>
            <p className="eyebrow-ink">Öffnungszeiten</p>
            <table className="mt-4 w-full max-w-[19rem] font-sans text-[0.8125rem]">
              <tbody>
                {weekOrder.map((idx) => {
                  const day = openingHours[idx]
                  return (
                    <tr key={day.day} className="text-charcoal/65">
                      <th scope="row" className="py-1 pr-4 text-left font-normal">
                        {day.day}
                      </th>
                      <td className="num py-1 text-right">
                        {day.hours ? `${day.hours[0]}–${day.hours[1]}` : 'Ruhetag'}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
            <p className="num mt-3 font-sans text-[0.6875rem] uppercase tracking-wide2 text-charcoal/35">
              {site.kitchen}
            </p>
          </div>

          <div className="mt-10 border-t border-charcoal/15 pt-6" data-reveal>
            <p className="eyebrow-ink">Anfahrt</p>
            <ul className="mt-4 space-y-3 font-sans text-[0.8125rem] leading-[1.75] text-charcoal/60">
              <li>
                <span className="text-charcoal">Mit der Bahn:</span> BOB bis Bahnhof Bad Tölz, von dort acht Minuten
                zu Fuß über die Marktstraße.
              </li>
              <li>
                <span className="text-charcoal">Mit dem Auto:</span> Parkplätze im Umfeld der Marktstraße, bitte
                Rücksicht auf die Anwohner.
              </li>
              <li>
                <span className="text-charcoal">Barrierefrei:</span> stufenloser Zugang über den Innenhof,
                barrierefreies WC im Erdgeschoss.
              </li>
            </ul>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="min-h-[340px] overflow-hidden border border-charcoal/15 lg:h-[540px]" data-clip>
            <MapEmbed />
          </div>
          <p className="mt-3 font-sans text-[0.625rem] uppercase tracking-wide2 text-charcoal/35">
            Karte: OpenStreetMap-Mitwirkende, ODbL · lädt erst nach Einwilligung
          </p>
        </div>
      </div>
    </section>
  )
}
