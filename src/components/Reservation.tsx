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
    <section id="reservierung" aria-labelledby="reservierung-titel" className="scroll-mt-24 border-b border-rule">
      <div className="wrap py-14 sm:py-16 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="label">Reservierung</p>
            <h2 id="reservierung-titel" className="h2 mt-3 max-w-[16ch]">
              Tisch reservieren.
            </h2>
            <p className="mt-5 text-[1rem] leading-relaxed text-ink-soft">
              Reservierungen sind telefonisch oder über das Formular möglich. Für Gruppen ab zehn Personen bitten
              wir um einen Anruf. Wir bestätigen jede Anfrage persönlich, in der Regel innerhalb eines Werktags.
            </p>
            <dl className="mt-8 space-y-5 border-t border-rule pt-6">
              <div>
                <dt className="label">Telefon</dt>
                <dd className="mt-1">
                  <a href={site.phoneHref} className="num font-serif text-[1.375rem] font-medium">
                    {site.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="label">Heute</dt>
                <dd className="num mt-1 text-[0.9375rem] text-ink-soft">
                  {state.headline} · {state.detail}
                </dd>
              </div>
              <div>
                <dt className="label">Hinweis</dt>
                <dd className="mt-1 max-w-[38ch] text-[0.875rem] leading-snug text-ink-soft">
                  Hunde sind in der Stube willkommen, im Stüberl nur nach Absprache. Kinderstühle sind vorhanden.
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-7">
            <div className="border border-rule bg-white p-5 sm:p-8">
              {sent ? (
                <div>
                  <p className="label">Anfrage eingegangen</p>
                  <h3 ref={successRef} tabIndex={-1} className="h3 mt-3 outline-none">
                    Vielen Dank, {sent.name.split(' ')[0]}.
                  </h3>
                  <p className="mt-4 text-[0.9375rem] leading-relaxed text-ink-soft">
                    Wir haben Ihre Anfrage für{' '}
                    <strong className="font-medium text-ink">{formatDateDe(sent.date)}</strong>,{' '}
                    <strong className="num font-medium text-ink">{sent.time} Uhr</strong> für{' '}
                    <strong className="font-medium text-ink">
                      {sent.persons} {sent.persons === '1' ? 'Person' : 'Personen'}
                    </strong>{' '}
                    erhalten. Die Bestätigung geht an {sent.email ? sent.email : `Ihre Telefonnummer ${sent.phone}`}.
                    Bei Rückfragen erreichen Sie uns unter {site.phone}.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      type="button"
                      className="btn-outline"
                      onClick={() => {
                        setSent(null)
                        setForm(emptyForm)
                      }}
                    >
                      Weitere Reservierung
                    </button>
                    <a href={site.phoneHref} className="btn-quiet num">
                      {site.phone} anrufen
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={submit} noValidate>
                  <div className="grid gap-5 sm:grid-cols-2">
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
                        className={`field num ${errors.date ? 'border-[#A32B2B]' : ''}`}
                        aria-invalid={Boolean(errors.date)}
                        aria-describedby={errors.date ? 'res-date-error' : undefined}
                        data-error={errors.date ? 'true' : undefined}
                      />
                      {errors.date && (
                        <p id="res-date-error" className="mt-1.5 text-[0.8125rem] text-[#A32B2B]">
                          {errors.date}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="field-label" htmlFor="res-time">
                        Uhrzeit *
                      </label>
                      <select
                        id="res-time"
                        value={form.time}
                        onChange={(e) => update('time', e.target.value)}
                        className={`field num ${errors.time ? 'border-[#A32B2B]' : ''}`}
                        aria-invalid={Boolean(errors.time)}
                        aria-describedby={errors.time ? 'res-time-error' : undefined}
                        data-error={errors.time ? 'true' : undefined}
                      >
                        <option value="">Bitte wählen</option>
                        {times.map((t) => (
                          <option key={t} value={t}>
                            {t} Uhr
                          </option>
                        ))}
                      </select>
                      {errors.time && (
                        <p id="res-time-error" className="mt-1.5 text-[0.8125rem] text-[#A32B2B]">
                          {errors.time}
                        </p>
                      )}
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
                        className={`field ${errors.name ? 'border-[#A32B2B]' : ''}`}
                        aria-invalid={Boolean(errors.name)}
                        data-error={errors.name ? 'true' : undefined}
                      />
                      {errors.name && <p className="mt-1.5 text-[0.8125rem] text-[#A32B2B]">{errors.name}</p>}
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
                        className={`field num ${errors.phone ? 'border-[#A32B2B]' : ''}`}
                        aria-invalid={Boolean(errors.phone)}
                        data-error={errors.phone ? 'true' : undefined}
                      />
                      {errors.phone && <p className="mt-1.5 text-[0.8125rem] text-[#A32B2B]">{errors.phone}</p>}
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
                        className={`field ${errors.email ? 'border-[#A32B2B]' : ''}`}
                        aria-invalid={Boolean(errors.email)}
                        data-error={errors.email ? 'true' : undefined}
                      />
                      {errors.email && <p className="mt-1.5 text-[0.8125rem] text-[#A32B2B]">{errors.email}</p>}
                    </div>

                    <div className="sm:col-span-2">
                      <label className="field-label" htmlFor="res-message">
                        Nachricht
                      </label>
                      <textarea
                        id="res-message"
                        rows={3}
                        value={form.message}
                        onChange={(e) => update('message', e.target.value)}
                        className="field resize-y"
                        placeholder="Kinderstuhl, Allergien, Platzwünsche"
                      />
                    </div>
                  </div>

                  <div className="mt-6 border-t border-rule pt-5">
                    <label className="flex items-start gap-3 text-[0.8125rem] leading-snug text-ink-soft">
                      <input
                        type="checkbox"
                        checked={form.privacy}
                        onChange={(e) => update('privacy', e.target.checked)}
                        className="mt-0.5 h-4 w-4 shrink-0 accent-[#2B4436]"
                        aria-invalid={Boolean(errors.privacy)}
                        data-error={errors.privacy ? 'true' : undefined}
                      />
                      <span>
                        Ich habe die{' '}
                        <a
                          href="#/datenschutz"
                          className="text-ink underline decoration-ink/30 underline-offset-2 hover:decoration-ink"
                        >
                          Datenschutzerklärung
                        </a>{' '}
                        gelesen und bin mit der Verarbeitung meiner Angaben zur Bearbeitung der Reservierung
                        einverstanden. *
                      </span>
                    </label>
                    {errors.privacy && <p className="mt-1.5 text-[0.8125rem] text-[#A32B2B]">{errors.privacy}</p>}

                    <div className="mt-5 flex flex-wrap items-center gap-4">
                      <button type="submit" className="btn-primary">
                        Reservierung anfragen
                      </button>
                      <p className="text-[0.75rem] text-ink-mute">* Pflichtfeld</p>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
