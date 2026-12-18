import { openingHours, site, weekOrder } from '../data/site'
import { goToSection } from '../lib/nav'
import { openingState } from '../lib/hours'

export default function InfoBar() {
  const state = openingState()

  return (
    <section id="ueberblick" aria-labelledby="auf-einen-blick" className="border-b border-rule bg-paper-2">
      <div className="wrap">
        <h2 id="auf-einen-blick" className="sr-only">
          Auf einen Blick
        </h2>
        <div className="grid divide-y divide-rule md:grid-cols-3 md:divide-x md:divide-y-0">
          <div className="py-7 md:pr-10">
            <p className="label">Öffnungszeiten</p>
            <table className="mt-3 w-full max-w-[17rem] text-[0.875rem]">
              <tbody>
                {weekOrder.map((idx) => {
                  const day = openingHours[idx]
                  const isToday = idx === state.weekday
                  return (
                    <tr key={day.day} className={isToday ? 'text-ink' : 'text-ink-soft'}>
                      <th
                        scope="row"
                        className={`py-[3px] pr-4 text-left font-normal ${isToday ? 'font-medium' : ''}`}
                      >
                        <span className="inline-flex items-center gap-2">
                          {isToday && (
                            <span aria-hidden="true" className="inline-block h-1 w-1 rounded-full bg-green" />
                          )}
                          {day.day}
                        </span>
                      </th>
                      <td className={`num py-[3px] text-right ${isToday ? 'font-medium' : ''}`}>
                        {day.hours ? `${day.hours[0]}–${day.hours[1]} Uhr` : 'Ruhetag'}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
            <p className="num mt-3 text-[0.75rem] leading-snug text-ink-mute">{site.kitchen}</p>
          </div>

          <div className="py-7 md:px-10">
            <p className="label">Adresse</p>
            <address className="mt-3 not-italic text-[0.9375rem] leading-relaxed text-ink">
              {site.street}
              <br />
              {site.zip} {site.city}
            </address>
            <ul className="mt-3 space-y-1 text-[0.8125rem] leading-snug text-ink-soft">
              <li>8 Gehminuten vom Bahnhof Bad Tölz (BOB)</li>
              <li>Stufenloser Zugang über den Innenhof</li>
              <li>Biergarten von Mai bis September</li>
            </ul>
            <button type="button" className="btn-quiet mt-4 text-[0.8125rem]" onClick={() => goToSection('kontakt')}>
              Anfahrt und Karte
            </button>
          </div>

          <div className="py-7 md:pl-10">
            <p className="label">Reservierung</p>
            <a href={site.phoneHref} className="num mt-3 block font-serif text-[1.5rem] font-medium leading-none">
              {site.phone}
            </a>
            <a
              href={`mailto:${site.reservationEmail}`}
              className="mt-2 block text-[0.8125rem] text-ink-soft underline decoration-ink/20 underline-offset-4 hover:decoration-ink"
            >
              {site.reservationEmail}
            </a>
            <p className="mt-3 text-[0.8125rem] leading-snug text-ink-soft">
              Für Gruppen ab zehn Personen bitten wir um einen Anruf. Samstags ist die Stube ab 18 Uhr oft
              ausgebucht.
            </p>
            <button type="button" className="btn-outline mt-4 w-full text-[0.8125rem]" onClick={() => goToSection('reservierung')}>
              Zum Reservierungsformular
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
