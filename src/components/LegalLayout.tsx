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
    <main id="inhalt" className="bg-ivory pb-28 pt-32 sm:pt-40">
      <div className="shell">
        <div className="mx-auto max-w-[46rem]">
          <a
            href="#/"
            className="font-sans text-[0.625rem] uppercase tracking-wide2 text-charcoal/45 transition-colors hover:text-charcoal"
          >
            ← Zur Startseite
          </a>
          <h1 className="mt-8 font-display text-[clamp(2.6rem,7vw,4.5rem)] font-light leading-[0.95] tracking-[-0.015em]">
            {title}
          </h1>
          <p className="mt-3 font-sans text-[0.625rem] uppercase tracking-wide2 text-charcoal/35">
            Stand: Dezember 2026
          </p>
          {intro && (
            <p className="mt-8 font-sans text-[0.9375rem] leading-[1.85] text-charcoal/65">{intro}</p>
          )}
          <div className="mt-8 h-px w-full bg-charcoal/15" />
          <article className="legal mt-8">{children}</article>
        </div>
      </div>
    </main>
  )
}
