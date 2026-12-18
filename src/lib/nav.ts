export function goToSection(id: string) {
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    return
  }
  window.location.hash = '#/'
  window.setTimeout(() => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'auto', block: 'start' })
  }, 80)
}

export const navItems = [
  { id: 'speisekarte', label: 'Speisekarte' },
  { id: 'wirtshaus', label: 'Wirtshaus' },
  { id: 'raeume', label: 'Räume' },
  { id: 'reservierung', label: 'Reservierung' },
  { id: 'kontakt', label: 'Kontakt' },
]
