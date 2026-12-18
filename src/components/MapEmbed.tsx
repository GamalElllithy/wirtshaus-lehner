import { useConsent } from '../lib/consent'

const embedUrl =
  'https://www.openstreetmap.org/export/embed.html?bbox=11.5465%2C47.7550%2C11.5665%2C47.7660&layer=mapnik&marker=47.7607%2C11.5572'

export default function MapEmbed() {
  const { consent, allowExternal, openSettings } = useConsent()
  const allowed = Boolean(consent?.external)

  if (allowed) {
    return (
      <iframe
        title="Karte: Wirtshaus Lehner, Marktstraße 12, Bad Tölz"
        src={embedUrl}
        className="h-full min-h-[320px] w-full border border-rule"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    )
  }

  return (
    <div className="flex h-full min-h-[320px] flex-col justify-between border border-rule bg-white p-6">
      <div>
        <p className="label">Karte</p>
        <p className="mt-3 max-w-[36ch] text-[0.9375rem] leading-relaxed text-ink-soft">
          Die Karte wird von OpenStreetMap geladen. Dabei wird eine Verbindung zu den Servern der OpenStreetMap
          Foundation hergestellt und Ihre IP-Adresse übertragen.
        </p>
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button type="button" className="btn-outline" onClick={allowExternal}>
          Karte laden
        </button>
        <button type="button" className="btn-quiet text-[0.8125rem]" onClick={openSettings}>
          Cookie-Einstellungen
        </button>
      </div>
    </div>
  )
}
