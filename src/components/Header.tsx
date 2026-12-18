import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { site } from '../data/site'
import { goToSection, navItems } from '../lib/nav'
import { openingState, todayLine } from '../lib/hours'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const state = openingState()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const jump = (id: string) => {
    setMenuOpen(false)
    goToSection(id)
  }

  return (
    <header
      className={`sticky top-0 z-40 border-b border-rule bg-paper/95 backdrop-blur-[2px] ${
        scrolled ? 'shadow-[0_1px_0_rgba(26,25,23,0.04)]' : ''
      }`}
    >
      <div className="hidden border-b border-rule/70 bg-paper-2 md:block">
        <div className="wrap flex h-9 items-center justify-between text-[0.75rem] text-ink-soft">
          <p className="num">
            {site.street} · {site.zip} {site.city}
          </p>
          <div className="flex items-center gap-6">
            <p className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className={`inline-block h-1.5 w-1.5 rounded-full ${
                  state.open ? 'bg-green' : 'bg-ink-mute/60'
                }`}
              />
              <span className="num">{todayLine()}</span>
              {!state.open && <span className="text-ink-mute">· {state.headline}</span>}
            </p>
            <a href={site.phoneHref} className="num font-medium hover:text-ink">
              {site.phone}
            </a>
          </div>
        </div>
      </div>

      <div className="wrap flex h-[4.5rem] items-center justify-between gap-6">
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: 'smooth' })
            window.location.hash = '#/'
          }}
          className="group flex flex-col justify-center"
        >
          <span className="font-serif text-[1.3125rem] font-medium leading-none tracking-[-0.01em] sm:text-[1.4375rem]">
            {site.name}
          </span>
          <span className="mt-1 text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-ink-mute">
            {site.claim}
          </span>
        </a>

        <nav aria-label="Hauptnavigation" className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <button key={item.id} type="button" className="navlink" onClick={() => jump(item.id)}>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href={site.phoneHref} className="num hidden text-[0.9375rem] font-medium text-ink lg:block">
            {site.phone}
          </a>
          <button type="button" className="btn-primary hidden sm:inline-flex" onClick={() => jump('reservierung')}>
            Tisch reservieren
          </button>
          <button
            type="button"
            aria-label="Menü öffnen"
            aria-expanded={menuOpen}
            className="flex h-11 w-11 items-center justify-center border border-rule lg:hidden"
            onClick={() => setMenuOpen(true)}
          >
            <span aria-hidden="true" className="flex w-5 flex-col gap-[5px]">
              <span className="h-px w-full bg-ink" />
              <span className="h-px w-full bg-ink" />
              <span className="h-px w-full bg-ink" />
            </span>
          </button>
        </div>
      </div>

      {menuOpen && createPortal(
        <div className="fixed inset-0 z-[100] flex flex-col bg-paper lg:hidden">
          <div className="wrap flex h-[4.5rem] items-center justify-between border-b border-rule">
            <span className="font-serif text-[1.3125rem] font-medium">{site.name}</span>
            <button
              type="button"
              aria-label="Menü schließen"
              className="flex h-11 w-11 items-center justify-center border border-rule"
              onClick={() => setMenuOpen(false)}
            >
              <span aria-hidden="true" className="text-xl leading-none">
                ×
              </span>
            </button>
          </div>
          <nav aria-label="Mobile Navigation" className="wrap flex flex-1 flex-col justify-between py-6">
            <ul className="divide-y divide-rule">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between py-4 text-left font-serif text-[1.375rem]"
                    onClick={() => jump(item.id)}
                  >
                    {item.label}
                    <span aria-hidden="true" className="text-ink-mute">
                      →
                    </span>
                  </button>
                </li>
              ))}
            </ul>
            <div className="space-y-3 pb-6">
              <p className="num text-[0.875rem] text-ink-soft">
                {todayLine()}
                {!state.open && ` · ${state.headline}`}
              </p>
              <a href={site.phoneHref} className="btn-primary w-full">
                {site.phone} anrufen
              </a>
              <p className="num text-[0.8125rem] text-ink-mute">
                {site.street}, {site.zip} {site.city}
              </p>
            </div>
          </nav>
        </div>,
        document.body,
      )}
    </header>
  )
}
