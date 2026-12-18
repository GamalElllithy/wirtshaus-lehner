import { openingHours, site, weekOrder } from '../data/site'
import { goToSection, navItems } from '../lib/nav'
import { useConsent } from '../lib/consent'

export default function Footer() {
  const { openSettings } = useConsent()

  return (
    <footer className="bg-ink text-paper/75">
      <div className="wrap py-12 sm:py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div>
            <p className="font-serif text-[1.25rem] font-medium text-paper">{site.name}</p>
            <p className="mt-1 text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-paper/50">
              {site.claim}
            </p>
            <address className="mt-5 not-italic text-[0.875rem] leading-relaxed">
              {site.street}
              <br />
              {site.zip} {site.city}
            </address>
            <p className="num mt-3 text-[0.875rem]">
              <a href={site.phoneHref} className="hover:text-paper">
                {site.phone}
              </a>
            </p>
            <p className="mt-1 text-[0.875rem]">
              <a href={`mailto:${site.email}`} className="hover:text-paper">
                {site.email}
              </a>
            </p>
          </div>

          <div>
            <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-paper/50">Öffnungszeiten</p>
            <ul className="mt-4 space-y-1 text-[0.875rem]">
              {weekOrder.map((idx) => {
                const day = openingHours[idx]
                return (
                  <li key={day.day} className="flex justify-between gap-4">
                    <span>{day.day}</span>
                    <span className="num text-paper/60">
                      {day.hours ? `${day.hours[0]}–${day.hours[1]}` : 'Ruhetag'}
                    </span>
                  </li>
                )
              })}
            </ul>
            <p className="num mt-3 text-[0.75rem] text-paper/50">{site.kitchen}</p>
          </div>

          <div>
            <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-paper/50">Navigation</p>
            <ul className="mt-4 space-y-2 text-[0.875rem]">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button type="button" className="hover:text-paper" onClick={() => goToSection(item.id)}>
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-paper/50">Rechtliches</p>
            <ul className="mt-4 space-y-2 text-[0.875rem]">
              <li>
                <a href="#/impressum" className="hover:text-paper">
                  Impressum
                </a>
              </li>
              <li>
                <a href="#/datenschutz" className="hover:text-paper">
                  Datenschutzerklärung
                </a>
              </li>
              <li>
                <button type="button" className="hover:text-paper" onClick={openSettings}>
                  Cookie-Einstellungen
                </button>
              </li>
              <li>
                <a href="#/impressum" className="hover:text-paper">
                  Bildnachweise
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-paper/15 pt-6 text-[0.75rem] text-paper/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {site.name}. Alle Preise in Euro inklusive gesetzlicher Mehrwertsteuer.</p>
          <p>Umsetzung: Gamal Ellithy</p>
        </div>
      </div>
    </footer>
  )
}
