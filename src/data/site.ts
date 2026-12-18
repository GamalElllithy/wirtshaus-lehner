export const site = {
  name: 'Wirtshaus Lehner',
  claim: 'Bad Tölz · seit 1908',
  street: 'Marktstraße 12',
  zip: '83646',
  city: 'Bad Tölz',
  phone: '08041 4567',
  phoneHref: 'tel:+4980414567',
  email: 'info@wirtshaus-lehner.de',
  reservationEmail: 'reservierung@wirtshaus-lehner.de',
  kitchen: 'Warme Küche bis 21:30 Uhr, sonntags bis 20:30 Uhr',
  seats: '60 Plätze in der Stube, 40 im Biergarten',
}

export type DayHours = { day: string; hours: [string, string] | null }

/** Index entspricht Date.getDay(): 0 = Sonntag */
export const openingHours: DayHours[] = [
  { day: 'Sonntag', hours: ['11:30', '21:00'] },
  { day: 'Montag', hours: null },
  { day: 'Dienstag', hours: ['17:00', '23:00'] },
  { day: 'Mittwoch', hours: ['17:00', '23:00'] },
  { day: 'Donnerstag', hours: ['17:00', '23:00'] },
  { day: 'Freitag', hours: ['17:00', '23:00'] },
  { day: 'Samstag', hours: ['11:30', '23:00'] },
]

/** Anzeigereihenfolge: Montag zuerst */
export const weekOrder = [1, 2, 3, 4, 5, 6, 0]

export const rooms = [
  { name: 'Stüberl', seats: 'bis 20 Personen', note: 'Für Feiern und geschlossene Gesellschaften' },
  { name: 'Stube', seats: 'bis 40 Personen', note: 'Auch in Teilen reservierbar' },
  { name: 'Biergarten', seats: 'bis 40 Personen', note: 'Mai bis September, bei gutem Wetter' },
]
