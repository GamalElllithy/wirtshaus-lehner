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
        className="h-full min-h-[340px] w-full border-0 grayscale-[35%]"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    )
  }

  return (
    <div className="relative flex h-full min-h-[340px] flex-col justify-center gap-8 overflow-hidden bg-forest p-8 text-ivory sm:p-12">
      <div className="pointer-events-none absolute inset-4 border border-brass/25" aria-hidden />
      <div className="relative">
        <p className="eyebrow">Karte</p>
        <p className="mt-4 max-w-[34ch] font-sans text-[0.875rem] leading-[1.8] text-ivory/65">
          Die Karte wird von OpenStreetMap geladen. Dabei wird eine Verbindung zu den Servern der OpenStreetMap
          Foundation hergestellt und Ihre IP-Adresse übertragen.
        </p>
      </div>
      <div className="relative flex flex-wrap items-center gap-5">
        <button type="button" className="btn-line-light" onClick={allowExternal} data-cursor>
          Karte laden
        </button>
        <button
          type="button"
          className="font-sans text-[0.625rem] uppercase tracking-wide2 text-ivory/50 underline decoration-brass/60 underline-offset-4 hover:text-ivory"
          onClick={openSettings}
        >
          Cookie-Einstellungen
        </button>
      </div>
    </div>
  )
}
