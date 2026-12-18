import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'

export type Consent = {
  statistics: boolean
  external: boolean
  ts: string
}

const KEY = 'wl-consent-v1'

type ConsentContextValue = {
  consent: Consent | null
  bannerOpen: boolean
  settingsOpen: boolean
  save: (next: { statistics: boolean; external: boolean }) => void
  acceptAll: () => void
  acceptNecessary: () => void
  openSettings: () => void
  closeSettings: () => void
  allowExternal: () => void
}

const ConsentContext = createContext<ConsentContextValue | null>(null)

function read(): Consent | null {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Consent
    if (typeof parsed?.statistics !== 'boolean') return null
    return parsed
  } catch {
    return null
  }
}

export function ConsentProvider({ children }: { children: ReactNode }) {
  const [consent, setConsent] = useState<Consent | null>(() => read())
  const [bannerOpen, setBannerOpen] = useState<boolean>(() => read() === null)
  const [settingsOpen, setSettingsOpen] = useState(false)

  useEffect(() => {
    if (consent) {
      try {
        localStorage.setItem(KEY, JSON.stringify(consent))
      } catch {
        /* Speicher nicht verfügbar */
      }
    }
  }, [consent])

  const save = useCallback((next: { statistics: boolean; external: boolean }) => {
    setConsent({ ...next, ts: new Date().toISOString() })
    setBannerOpen(false)
    setSettingsOpen(false)
  }, [])

  const acceptAll = useCallback(() => save({ statistics: true, external: true }), [save])
  const acceptNecessary = useCallback(() => save({ statistics: false, external: false }), [save])

  const value = useMemo<ConsentContextValue>(
    () => ({
      consent,
      bannerOpen,
      settingsOpen,
      save,
      acceptAll,
      acceptNecessary,
      openSettings: () => setSettingsOpen(true),
      closeSettings: () => setSettingsOpen(false),
      allowExternal: () => save({ statistics: consent?.statistics ?? false, external: true }),
    }),
    [consent, bannerOpen, settingsOpen, save, acceptAll, acceptNecessary],
  )

  return <ConsentContext.Provider value={value}>{children}</ConsentContext.Provider>
}

export function useConsent() {
  const ctx = useContext(ConsentContext)
  if (!ctx) throw new Error('useConsent muss innerhalb von ConsentProvider verwendet werden')
  return ctx
}
