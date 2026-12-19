import { useEffect, useRef, useState } from 'react'
import { site } from '../data/site'
import { formatDateDe, isMonday, openingState } from '../lib/hours'

const times = [
  '11:30', '12:00', '12:30', '13:00', '13:30',
  '17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00',
]

const occasions = [
  'Kein besonderer Anlass',
  'Geburtstag',
  'Hochzeit',
  'Taufe oder Kommunion',
  'Firmenessen',
  'Vereinsabend',
  'Sonstiges',
]

type FormState = {
  date: string
  time: string
  persons: string
  name: string
  phone: string
  email: string
  occasion: string
  message: string
  privacy: boolean
}

const emptyForm: FormState = {
  date: '',
  time: '',
  persons: '2',
  name: '',
  phone: '',
  email: '',
  occasion: occasions[0],
  message: '',
  privacy: false,
}

type Errors = Partial<Record<keyof FormState, string>>

export type Prefill = { occasion?: string; message?: string }

export default function Reservation({ prefill }: { prefill: Prefill | null }) {
  const [form, setForm] = useState<FormState>(emptyForm)
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState<FormState | null>(null)
  const successRef = useRef<HTMLHeadingElement>(null)
  const state = openingState()
  const today = new Date().toISOString().slice(0, 10)

  useEffect(() => {
    if (!prefill) return
    setSent(null)
    setForm((prev) => ({
      ...prev,
      occasion: prefill.occasion ?? prev.occasion,
      message: prefill.message ?? prev.message,
    }))
  }, [prefill])

  useEffect(() => {
    if (sent) successRef.current?.focus()
  }, [sent])

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  const validate = (): Errors => {
    const next: Errors = {}
    if (!form.date) next.date = 'Bitte wählen Sie ein Datum.'
    else if (isMonday(form.date)) next.date = 'Am Montag ist unser Ruhetag. Bitte wählen Sie einen anderen Tag.'
    if (!form.time) next.time = 'Bitte wählen Sie eine Uhrzeit.'
    if (!form.persons) next.persons = 'Bitte geben Sie die Personenzahl an.'
    if (form.name.trim().length < 2) next.name = 'Bitte geben Sie Ihren Namen an.'
    if (form.phone.replace(/\D/g, '').length < 6) next.phone = 'Bitte geben Sie eine Telefonnummer an.'
    if (form.email && !/^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(form.email)) {
      next.email = 'Bitte prüfen Sie die E-Mail-Adresse.'
    }
    if (!form.privacy) next.privacy = 'Bitte bestätigen Sie die Datenschutzerklärung.'
    return next
  }

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const found = validate()
    setErrors(found)
    if (Object.keys(found).length > 0) {
      const first = document.querySelector<HTMLElement>('[data-error="true"]')
      first?.focus()
      return
    }
    setSent(form)
  }

  return (
    <section id="reservierung" className="relative overflow-hidden bg-forest py-24 text-ivory sm:py-28">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="eyebrow" data-reveal>
            Reservierung
          </p>
          <h2 className="h2 mt-5 max-w-[12ch] text-ivory" data-words>
            Tisch reservieren.
          </h2>
          <p className="mt-7 max-w-[38ch] body-light" data-reveal>
            Telefonisch oder über das Formular. Für Gruppen ab zehn Personen bitten wir um einen Anruf. Wir
            bestätigen jede Anfrage persönlich, in der Regel innerhalb eines Werktags.
          </p>

          <dl className="mt-10 space-y-6 border-t border-ivory/15 pt-8" data-reveal>
            <div>
              <dt className="font-sans text-[0.5625rem] uppercase tracking-wide2 text-brass">Telefon</dt>
              <dd className="mt-2">
                <a href={site.phoneHref} className="num font-display text-[1.6rem] leading-none text-ivory">
                  {site.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-sans text-[0.5625rem] uppercase tracking-wide2 text-brass">Heute</dt>
              <dd className="num mt-2 font-sans text-[0.8125rem] text-ivory/65">
                {state.headline} · {state.detail}
              </dd>
            </div>
            <div>
              <dt className="font-sans text-[0.5625rem] uppercase tracking-wide2 text-brass">Hinweis</dt>
              <dd className="mt-2 max-w-[36ch] font-sans text-[0.8125rem] leading-[1.75] text-ivory/55">
                Hunde sind in der Stube willkommen, im Stüberl nur nach Absprache. Kinderstühle sind vorhanden.
              </dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-7">
          <div className="bg-ivory p-6 text-charcoal sm:p-10" data-reveal>
            {sent ? (
              <div>
                <p className="eyebrow-ink">Anfrage eingegangen</p>
                <h3 ref={successRef} tabIndex={-1} className="h3 mt-4 outline-none">
                  Vielen Dank, {sent.name.split(' ')[0]}.
                </h3>
                <p className="mt-5 font-sans text-[0.875rem] leading-[1.8] text-charcoal/65">
                  Wir haben Ihre Anfrage für{' '}
                  <strong className="font-medium text-charcoal">{formatDateDe(sent.date)}</strong>,{' '}
                  <strong className="num font-medium text-charcoal">{sent.time} Uhr</strong> für{' '}
                  <strong className="font-medium text-charcoal">
                    {sent.persons} {sent.persons === '1' ? 'Person' : 'Personen'}
                  </strong>{' '}
                  erhalten. Die Bestätigung geht an {sent.email ? sent.email : `Ihre Telefonnummer ${sent.phone}`}.
                  Bei Rückfragen erreichen Sie uns unter {site.phone}.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <button
                    type="button"
                    className="btn-line"
                    onClick={() => {
                      setSent(null)
                      setForm(emptyForm)
                    }}
                  >
                    Weitere Reservierung
                  </button>
                  <a href={site.phoneHref} className="num font-sans text-[0.6875rem] uppercase tracking-wide2 text-charcoal/60 underline decoration-brass underline-offset-4">
                    {site.phone} anrufen
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
                  <div>
                    <label className="field-label" htmlFor="res-date">
                      Datum *
                    </label>
                    <input
                      id="res-date"
                      type="date"
                      lang="de-DE"
                      min={today}
                      value={form.date}
                      onChange={(e) => update('date', e.target.value)}
                      className="field num"
                      aria-invalid={Boolean(errors.date)}
                      data-error={errors.date ? 'true' : undefined}
                    />
                    {errors.date && <p className="mt-1.5 font-sans text-[0.75rem] text-oxblood">{errors.date}</p>}
                  </div>

                  <div>
                    <label className="field-label" htmlFor="res-time">
                      Uhrzeit *
                    </label>
                    <select
                      id="res-time"
                      value={form.time}
                      onChange={(e) => update('time', e.target.value)}
                      className="field num"
                      aria-invalid={Boolean(errors.time)}
                      data-error={errors.time ? 'true' : undefined}
                    >
                      <option value="">Bitte wählen</option>
                      {times.map((t) => (
                        <option key={t} value={t}>
                          {t} Uhr
                        </option>
                      ))}
                    </select>
                    {errors.time && <p className="mt-1.5 font-sans text-[0.75rem] text-oxblood">{errors.time}</p>}
                  </div>

                  <div>
                    <label className="field-label" htmlFor="res-persons">
                      Personen *
                    </label>
                    <select
                      id="res-persons"
                      value={form.persons}
                      onChange={(e) => update('persons', e.target.value)}
                      className="field num"
                    >
                      {Array.from({ length: 12 }, (_, i) => String(i + 1)).map((n) => (
                        <option key={n} value={n}>
                          {n}
                        </option>
                      ))}
                      <option value="mehr als 12">mehr als 12</option>
                    </select>
                  </div>

                  <div>
                    <label className="field-label" htmlFor="res-occasion">
                      Anlass
                    </label>
                    <select
                      id="res-occasion"
                      value={form.occasion}
                      onChange={(e) => update('occasion', e.target.value)}
                      className="field"
                    >
                      {occasions.map((o) => (
                        <option key={o} value={o}>
                          {o}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="field-label" htmlFor="res-name">
                      Name *
                    </label>
                    <input
                      id="res-name"
                      type="text"
                      autoComplete="name"
                      value={form.name}
                      onChange={(e) => update('name', e.target.value)}
                      className="field"
                      aria-invalid={Boolean(errors.name)}
                      data-error={errors.name ? 'true' : undefined}
                    />
                    {errors.name && <p className="mt-1.5 font-sans text-[0.75rem] text-oxblood">{errors.name}</p>}
                  </div>

                  <div>
                    <label className="field-label" htmlFor="res-phone">
                      Telefon *
                    </label>
                    <input
                      id="res-phone"
                      type="tel"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={(e) => update('phone', e.target.value)}
                      className="field num"
                      aria-invalid={Boolean(errors.phone)}
                      data-error={errors.phone ? 'true' : undefined}
                    />
                    {errors.phone && <p className="mt-1.5 font-sans text-[0.75rem] text-oxblood">{errors.phone}</p>}
                  </div>

                  <div className="sm:col-span-2">
                    <label className="field-label" htmlFor="res-email">
                      E-Mail
                    </label>
                    <input
                      id="res-email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) => update('email', e.target.value)}
                      className="field"
                      aria-invalid={Boolean(errors.email)}
                      data-error={errors.email ? 'true' : undefined}
                    />
                    {errors.email && <p className="mt-1.5 font-sans text-[0.75rem] text-oxblood">{errors.email}</p>}
                  </div>

                  <div className="sm:col-span-2">
                    <label className="field-label" htmlFor="res-message">
                      Nachricht
                    </label>
                    <textarea
                      id="res-message"
                      rows={2}
                      value={form.message}
                      onChange={(e) => update('message', e.target.value)}
                      className="field resize-none"
                      placeholder="Kinderstuhl, Allergien, Platzwünsche"
                    />
                  </div>
                </div>

                <div className="mt-8 border-t border-charcoal/15 pt-6">
                  <label className="flex items-start gap-3 font-sans text-[0.75rem] leading-[1.7] text-charcoal/60">
                    <input
                      type="checkbox"
                      checked={form.privacy}
                      onChange={(e) => update('privacy', e.target.checked)}
                      className="mt-1 h-3.5 w-3.5 shrink-0 accent-[#762F2D]"
                      aria-invalid={Boolean(errors.privacy)}
                      data-error={errors.privacy ? 'true' : undefined}
                    />
                    <span>
                      Ich habe die{' '}
                      <a
                        href="#/datenschutz"
                        className="text-charcoal underline decoration-brass underline-offset-2"
                      >
                        Datenschutzerklärung
                      </a>{' '}
                      gelesen und bin mit der Verarbeitung meiner Angaben zur Bearbeitung der Reservierung
                      einverstanden. *
                    </span>
                  </label>
                  {errors.privacy && (
                    <p className="mt-2 font-sans text-[0.75rem] text-oxblood">{errors.privacy}</p>
                  )}

                  <div className="mt-7 flex flex-wrap items-center gap-6">
                    <button type="submit" className="btn-ox" data-cursor>
                      Reservierung anfragen
                    </button>
                    <p className="font-sans text-[0.625rem] uppercase tracking-wide2 text-charcoal/35">
                      * Pflichtfeld
                    </p>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
