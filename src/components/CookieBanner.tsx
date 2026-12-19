import { useEffect, useState } from 'react'
import { useConsent } from '../lib/consent'

function Toggle({
  id,
  checked,
  disabled,
  onChange,
  label,
  description,
}: {
  id: string
  checked: boolean
  disabled?: boolean
  onChange?: (value: boolean) => void
  label: string
  description: string
}) {
  return (
    <div className="flex items-start justify-between gap-6 border-b border-charcoal/10 py-4 last:border-b-0">
      <div>
        <p className="font-sans text-[0.8125rem] font-medium">{label}</p>
        <p className="mt-1 max-w-[42ch] font-sans text-[0.75rem] leading-[1.7] text-charcoal/55">{description}</p>
      </div>
      <label className="relative mt-1 inline-flex shrink-0 cursor-pointer items-center">
        <input
          id={id}
          type="checkbox"
          className="peer sr-only"
          checked={checked}
          disabled={disabled}
          onChange={(e) => onChange?.(e.target.checked)}
        />
        <span
          aria-hidden="true"
          className={`block h-5 w-9 border transition-colors ${
            checked ? 'border-forest bg-forest' : 'border-charcoal/25 bg-transparent'
          } ${disabled ? 'opacity-50' : ''}`}
        />
        <span
          aria-hidden="true"
          className={`absolute top-1 h-3 w-3 bg-ivory transition-transform ${checked ? 'translate-x-[1.35rem]' : 'translate-x-1'} ${
            checked ? 'bg-brass' : 'bg-charcoal/30'
          }`}
        />
        <span className="sr-only">{label}</span>
      </label>
    </div>
  )
}

export default function CookieBanner() {
  const { consent, bannerOpen, settingsOpen, save, acceptAll, acceptNecessary, openSettings, closeSettings } =
    useConsent()

  const [statistics, setStatistics] = useState(consent?.statistics ?? false)
  const [external, setExternal] = useState(consent?.external ?? false)

  useEffect(() => {
    setStatistics(consent?.statistics ?? false)
    setExternal(consent?.external ?? false)
  }, [consent, settingsOpen])

  useEffect(() => {
    if (!settingsOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeSettings()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [settingsOpen, closeSettings])

  return (
    <>
      {bannerOpen && !settingsOpen && (
        <div
          role="dialog"
          aria-modal="false"
          aria-labelledby="cookie-titel"
          className="fixed inset-x-0 bottom-0 z-50 border-t border-brass/25 bg-charcoal text-ivory"
        >
          <div className="shell flex flex-col gap-5 py-5 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
            <div className="max-w-[62ch]">
              <p id="cookie-titel" className="font-sans text-[0.625rem] font-semibold uppercase tracking-wide2 text-brass">
                Cookies und Einwilligung
              </p>
              <p className="mt-2 font-sans text-[0.8125rem] leading-[1.75] text-ivory/65">
                Wir verwenden technisch notwendige Cookies. Statistik und externe Inhalte, etwa die Karte, laden wir
                nur mit Ihrer Einwilligung. Mehr dazu in der{' '}
                <a href="#/datenschutz" className="text-ivory underline decoration-brass underline-offset-4">
                  Datenschutzerklärung
                </a>
                .
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button type="button" className="btn-line-light" onClick={acceptNecessary}>
                Nur notwendige
              </button>
              <button type="button" className="btn-line-light" onClick={acceptAll}>
                Alle akzeptieren
              </button>
              <button
                type="button"
                className="font-sans text-[0.625rem] uppercase tracking-wide2 text-ivory/45 underline decoration-brass/50 underline-offset-4 hover:text-ivory"
                onClick={openSettings}
              >
                Einstellungen
              </button>
            </div>
          </div>
        </div>
      )}

      {settingsOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-charcoal/60 p-0 sm:items-center sm:p-6">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="einstellungen-titel"
            className="max-h-[90vh] w-full max-w-[34rem] overflow-y-auto bg-ivory p-6 text-charcoal shadow-xl sm:p-9"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow-ink">Einwilligung</p>
                <h2 id="einstellungen-titel" className="mt-2 font-display text-[1.9rem] font-light leading-none">
                  Cookie-Einstellungen
                </h2>
              </div>
              <button
                type="button"
                aria-label="Schließen"
                className="-mr-1 -mt-1 flex h-9 w-9 items-center justify-center text-xl text-charcoal/50 hover:text-charcoal"
                onClick={closeSettings}
              >
                ×
              </button>
            </div>

            <p className="mt-5 font-sans text-[0.75rem] leading-[1.75] text-charcoal/55">
              Sie können Ihre Auswahl jederzeit über den Link „Cookie-Einstellungen“ im Seitenfuß ändern. Technisch
              notwendige Cookies lassen sich nicht abwählen.
            </p>

            <div className="mt-4">
              <Toggle
                id="consent-necessary"
                checked
                disabled
                label="Technisch notwendig"
                description="Speichert Ihre Auswahl und hält die Seite funktionsfähig. Rechtsgrundlage ist § 25 Abs. 2 TDDDG."
              />
              <Toggle
                id="consent-statistics"
                checked={statistics}
                onChange={setStatistics}
                label="Statistik"
                description="Anonyme Reichweitenmessung ohne Profile und ohne Weitergabe an Dritte. Lädt nur mit Ihrer Einwilligung."
              />
              <Toggle
                id="consent-external"
                checked={external}
                onChange={setExternal}
                label="Externe Inhalte (Karte)"
                description="Lädt die Karte von OpenStreetMap. Dabei wird Ihre IP-Adresse an die OpenStreetMap Foundation übertragen."
              />
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-charcoal/15 pt-6">
              <button type="button" className="btn-ox" onClick={() => save({ statistics, external })}>
                Auswahl speichern
              </button>
              <button type="button" className="btn-line" onClick={acceptAll}>
                Alle akzeptieren
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
