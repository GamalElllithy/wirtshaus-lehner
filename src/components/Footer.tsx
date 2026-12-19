import { openingHours, site, weekOrder } from '../data/site'
import { navItems } from '../lib/nav'
import { useConsent } from '../lib/consent'
import { scrollTo } from '../lib/motion'

export default function Footer({ onHome }: { onHome: () => void }) {
  const { openSettings } = useConsent()

  const jump = (id: string) => {
    onHome()
    window.setTimeout(() => scrollTo(`#${id}`), 60)
  }

  return (
    <footer className="bg-charcoal text-ivory">
      <div className="shell py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-display text-[2.6rem] font-light leading-none sm:text-[3.4rem]">{site.name}</p>
            <p className="mt-3 font-sans text-[0.5625rem] font-semibold uppercase tracking-wide3 text-brass">
              {site.claim}
            </p>
            <address className="mt-8 not-italic font-sans text-[0.875rem] leading-[1.9] text-ivory/55">
              {site.street}
              <br />
              {site.zip} {site.city}
            </address>
            <p className="num mt-3 font-sans text-[0.875rem] text-ivory/55">
              <a href={site.phoneHref} className="transition-colors hover:text-ivory">
                {site.phone}
              </a>
            </p>
            <p className="mt-1 font-sans text-[0.875rem] text-ivory/55">
              <a href={`mailto:${site.email}`} className="transition-colors hover:text-ivory">
                {site.email}
              </a>
            </p>
          </div>

          <div className="lg:col-span-3">
            <p className="font-sans text-[0.5625rem] font-semibold uppercase tracking-wide2 text-ivory/35">
              Öffnungszeiten
            </p>
            <ul className="mt-5 space-y-1.5 font-sans text-[0.8125rem]">
              {weekOrder.map((idx) => {
                const day = openingHours[idx]
                return (
                  <li key={day.day} className="flex justify-between gap-4 text-ivory/55">
                    <span>{day.day}</span>
                    <span className="num text-ivory/40">
                      {day.hours ? `${day.hours[0]}–${day.hours[1]}` : 'Ruhetag'}
                    </span>
                  </li>
                )
              })}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="font-sans text-[0.5625rem] font-semibold uppercase tracking-wide2 text-ivory/35">
              Navigation
            </p>
            <ul className="mt-5 space-y-2 font-sans text-[0.8125rem] text-ivory/55">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button type="button" className="transition-colors hover:text-ivory" onClick={() => jump(item.id)}>
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="font-sans text-[0.5625rem] font-semibold uppercase tracking-wide2 text-ivory/35">
              Rechtliches
            </p>
            <ul className="mt-5 space-y-2 font-sans text-[0.8125rem] text-ivory/55">
              <li>
                <a href="#/impressum" className="transition-colors hover:text-ivory">
                  Impressum
                </a>
              </li>
              <li>
                <a href="#/datenschutz" className="transition-colors hover:text-ivory">
                  Datenschutz
                </a>
              </li>
              <li>
                <button type="button" className="transition-colors hover:text-ivory" onClick={openSettings}>
                  Cookie-Einstellungen
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-ivory/10 pt-6 font-sans text-[0.625rem] uppercase tracking-wide2 text-ivory/30 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {site.name} · Alle Preise inkl. MwSt.</p>
          <p>Umsetzung: Gamal Ellithy</p>
        </div>
      </div>
    </footer>
  )
}
