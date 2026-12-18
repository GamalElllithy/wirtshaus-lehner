import type { ReactNode } from 'react'

export default function LegalLayout({
  title,
  intro,
  children,
}: {
  title: string
  intro?: string
  children: ReactNode
}) {
  return (
    <main id="inhalt" className="border-b border-rule">
      <div className="wrap py-12 sm:py-16">
        <a href="#/" className="btn-quiet text-[0.8125rem]">
          <span aria-hidden="true">←</span> Zur Startseite
        </a>
        <h1 className="h2 mt-6 max-w-[24ch]">{title}</h1>
        <p className="mt-2 text-[0.8125rem] text-ink-mute">Stand: Dezember 2026</p>
        {intro && <p className="mt-6 max-w-prose text-[0.9375rem] leading-relaxed text-ink-soft">{intro}</p>}
        <article className="legal mt-6">{children}</article>
      </div>
    </main>
  )
}
