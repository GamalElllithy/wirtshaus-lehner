export type Route = 'home' | 'impressum' | 'datenschutz'

export function parseRoute(hash: string): Route {
  const value = hash.replace(/^#\/?/, '')
  if (value.startsWith('impressum')) return 'impressum'
  if (value.startsWith('datenschutz')) return 'datenschutz'
  return 'home'
}
