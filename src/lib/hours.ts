import { openingHours } from '../data/site'

const weekdayFormat = new Intl.DateTimeFormat('de-DE', {
  timeZone: 'Europe/Berlin',
  weekday: 'short',
})
const timeFormat = new Intl.DateTimeFormat('de-DE', {
  timeZone: 'Europe/Berlin',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
})

const dayIndex: Record<string, number> = {
  So: 0, Mo: 1, Di: 2, Mi: 3, Do: 4, Fr: 5, Sa: 6,
}

function berlinParts(now: Date) {
  const day = weekdayFormat.format(now).replace('.', '')
  const [h, m] = timeFormat.format(now).split(':').map(Number)
  return { weekday: dayIndex[day] ?? now.getDay(), minutes: h * 60 + m }
}

function toMinutes(value: string) {
  const [h, m] = value.split(':').map(Number)
  return h * 60 + m
}

export type OpeningState = {
  open: boolean
  headline: string
  detail: string
  weekday: number
}

export function openingState(now: Date = new Date()): OpeningState {
  const { weekday, minutes } = berlinParts(now)
  const today = openingHours[weekday]
  const tomorrow = openingHours[(weekday + 1) % 7]
  const nextLine = tomorrow.hours
    ? `Öffnet morgen um ${tomorrow.hours[0]} Uhr`
    : 'Morgen ist Ruhetag'

  if (!today.hours) {
    return { open: false, headline: 'Heute Ruhetag', detail: nextLine, weekday }
  }

  const [opens, closes] = today.hours
  if (minutes >= toMinutes(opens) && minutes < toMinutes(closes)) {
    return { open: true, headline: 'Jetzt geöffnet', detail: `bis ${closes} Uhr`, weekday }
  }
  if (minutes < toMinutes(opens)) {
    return { open: false, headline: 'Heute geschlossen', detail: `Öffnet um ${opens} Uhr`, weekday }
  }
  return { open: false, headline: 'Heute geschlossen', detail: nextLine, weekday }
}

export function todayLine(now: Date = new Date()): string {
  const { weekday } = berlinParts(now)
  const today = openingHours[weekday]
  return today.hours
    ? `Heute ${today.hours[0]}–${today.hours[1]} Uhr`
    : 'Heute Ruhetag'
}

export function isMonday(dateValue: string): boolean {
  if (!dateValue) return false
  const d = new Date(`${dateValue}T12:00:00`)
  return d.getDay() === 1
}

export function formatDateDe(dateValue: string): string {
  if (!dateValue) return ''
  const d = new Date(`${dateValue}T12:00:00`)
  return new Intl.DateTimeFormat('de-DE', {
    weekday: 'long',
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(d)
}
