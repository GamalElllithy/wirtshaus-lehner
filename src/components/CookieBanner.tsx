import { useEffect, useState } from 'react'
import { useConsent } from '../lib/consent'

function Switch({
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
    <div className="flex items-start justify-between gap-6 border-b border-rule py-4 last:border-b-0">
      <div>
        <p className="text-[0.9375rem] font-medium">{label}</p>
        <p className="mt-1 max-w-[46ch] text-[0.8125rem] leading-snug text-ink-soft">{description}</p>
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
          className={`block h-6 w-11 rounded-full border transition-colors ${
            checked ? 'border-green bg-green' : 'border-rule bg-paper-2'
          } ${disabled ? 'opacity-60' : ''}`}
        />
        <span
          aria-hidden="true"
          className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${
            checked ? 'translate-x-5' : 'translate-x-0'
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
          className="fixed inset-x-0 bottom-0 z-50 border-t border-rule bg-white shadow-[0_-8px_24px_rgba(26,25,23,0.08)]"
        >
          <div className="wrap flex flex-col gap-5 py-5 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
            <div className="max-w-[62ch]">
              <p id="cookie-titel" className="text-[0.9375rem] font-medium">
                Cookies und Einwilligung
              </p>
              <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-ink-soft">
                Wir verwenden technisch notwendige Cookies. Statistik und externe Inhalte, etwa die Karte, laden wir
                nur mit Ihrer Einwilligung. Mehr dazu in der{' '}
                <a
                  href="#/datenschutz"
                  className="text-ink underline decoration-ink/30 underline-offset-2 hover:decoration-ink"
                >
                  Datenschutzerklärung
                </a>
                .
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button type="button" className="btn border border-ink/25 bg-white text-ink hover:border-ink" onClick={acceptNecessary}>
                Nur notwendige
              </button>
              <button type="button" className="btn border border-ink/25 bg-white text-ink hover:border-ink" onClick={acceptAll}>
                Alle akzeptieren
              </button>
              <button type="button" className="btn-quiet text-[0.875rem]" onClick={openSettings}>
                Einstellungen
              </button>
            </div>
          </div>
        </div>
      )}

      {settingsOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/40 p-0 sm:items-center sm:p-6">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="einstellungen-titel"
            className="max-h-[90vh] w-full max-w-[560px] overflow-y-auto border border-rule bg-white p-6 shadow-xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="label">Einwilligung</p>
                <h2 id="einstellungen-titel" className="h3 mt-2">
                  Cookie-Einstellungen
                </h2>
              </div>
              <button
                type="button"
                aria-label="Schließen"
                className="-mr-2 -mt-1 flex h-10 w-10 items-center justify-center text-xl text-ink-soft hover:text-ink"
                onClick={closeSettings}
              >
                ×
              </button>
            </div>

            <p className="mt-4 text-[0.8125rem] leading-relaxed text-ink-soft">
              Sie können Ihre Auswahl jederzeit über den Link „Cookie-Einstellungen“ im Seitenfuß ändern. Technisch
              notwendige Cookies lassen sich nicht abwählen.
            </p>

            <div className="mt-4">
              <Switch
                id="consent-necessary"
                checked
                disabled
                label="Technisch notwendig"
                description="Speichert Ihre Auswahl in diesem Dialog und hält die Seite funktionsfähig. Rechtsgrundlage ist § 25 Abs. 2 TDDDG."
              />
              <Switch
                id="consent-statistics"
                checked={statistics}
                onChange={setStatistics}
                label="Statistik"
                description="Anonyme Reichweitenmessung ohne Profile und ohne Weitergabe an Dritte. Wird nur mit Ihrer Einwilligung geladen."
              />
              <Switch
                id="consent-external"
                checked={external}
                onChange={setExternal}
                label="Externe Inhalte (Karte)"
                description="Lädt die Karte von OpenStreetMap. Dabei wird Ihre IP-Adresse an die OpenStreetMap Foundation übertragen."
              />
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-rule pt-5">
              <button type="button" className="btn-primary" onClick={() => save({ statistics, external })}>
                Auswahl speichern
              </button>
              <button
                type="button"
                className="btn border border-ink/25 bg-white text-ink hover:border-ink"
                onClick={acceptAll}
              >
                Alle akzeptieren
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
