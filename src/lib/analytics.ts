import type { Consent } from './consent'

const COUNT_KEY = 'wl-pageviews'

/**
 * Reichweitenmessung ohne personenbezogene Profile.
 * Wird ausschließlich nach ausdrücklicher Einwilligung geladen (Statistik).
 */
export function trackPageview(path: string, consent: Consent | null) {
  if (!consent?.statistics) return
  try {
    document.cookie = 'wl_stat=1; path=/; max-age=2592000; samesite=lax'
    const previous = Number(localStorage.getItem(COUNT_KEY) ?? '0')
    localStorage.setItem(COUNT_KEY, String(previous + 1))
    localStorage.setItem(`wl_last_path`, path)
  } catch {
    /* Messung ist optional */
  }
}
