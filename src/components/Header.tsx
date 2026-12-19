import { useEffect, useRef, useState } from 'react'
import { site } from '../data/site'
import { navItems } from '../lib/nav'
import { openingState, todayLine } from '../lib/hours'
import { scrollTo } from '../lib/motion'

export default function Header({ onHome, solidBar = false }: { onHome: () => void; solidBar?: boolean }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const state = openingState()
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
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
    onHome()
    window.setTimeout(() => scrollTo(`#${id}`), 60)
  }

  const solid = solidBar || scrolled || menuOpen

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          solid
            ? 'border-b border-brass/20 bg-forest/95 py-3 text-ivory backdrop-blur-sm'
            : 'border-b border-transparent bg-transparent py-5 text-ivory'
        }`}
      >
        <div className="shell flex items-center justify-between gap-6">
          <button
            type="button"
            onClick={() => {
              onHome()
              scrollTo(0)
            }}
            className="group flex flex-col items-start text-left"
            data-cursor
          >
            <span className="font-display text-[1.4rem] font-medium leading-none tracking-[0.01em] sm:text-[1.6rem]">
              {site.name}
            </span>
            <span className="mt-1.5 font-sans text-[0.5625rem] font-semibold uppercase tracking-wide3 text-brass">
              {site.claim}
            </span>
          </button>

          <nav aria-label="Hauptnavigation" className="hidden items-center gap-9 lg:flex">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => jump(item.id)}
                data-cursor
                className="group relative font-sans text-[0.625rem] font-semibold uppercase tracking-wide2 text-ivory/75 transition-colors hover:text-ivory"
              >
                {item.label}
                <span className="absolute -bottom-2 left-0 h-px w-full origin-right scale-x-0 bg-brass transition-transform duration-300 group-hover:origin-left group-hover:scale-x-100" />
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <a
              href={site.phoneHref}
              className="num hidden font-sans text-[0.6875rem] uppercase tracking-wide2 text-ivory/60 transition-colors hover:text-ivory xl:block"
            >
              {site.phone}
            </a>
            <button type="button" className="btn-ox hidden sm:inline-flex" onClick={() => jump('reservierung')} data-cursor>
              Reservieren
            </button>
            <button
              type="button"
              aria-label="Menü öffnen"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
              className="flex h-11 w-11 flex-col items-center justify-center gap-[6px] lg:hidden"
              data-cursor
            >
              <span className="h-px w-6 bg-ivory" />
              <span className="h-px w-6 bg-ivory" />
            </button>
          </div>
        </div>
      </header>

      <div
        ref={panelRef}
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-50 flex flex-col bg-forest-deep text-ivory transition-[clip-path] duration-700 ease-[cubic-bezier(.77,0,.18,1)] lg:hidden ${
          menuOpen ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
        style={{ clipPath: menuOpen ? 'inset(0% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)' }}
      >
        <div className="shell flex h-[4.5rem] shrink-0 items-center justify-between border-b border-brass/20">
          <span className="font-display text-[1.3rem] font-medium">{site.name}</span>
          <button
            type="button"
            aria-label="Menü schließen"
            onClick={() => setMenuOpen(false)}
            className="flex h-11 w-11 items-center justify-center text-2xl leading-none text-ivory/80"
          >
            ×
          </button>
        </div>

        <nav aria-label="Mobile Navigation" className="shell flex flex-1 flex-col justify-between overflow-y-auto py-8">
          <ul>
            {navItems.map((item, i) => (
              <li key={item.id} className="border-b border-ivory/10">
                <button
                  type="button"
                  onClick={() => jump(item.id)}
                  className="flex w-full items-baseline gap-4 py-4 text-left"
                >
                  <span className="font-sans text-[0.5625rem] uppercase tracking-wide2 text-brass">
                    0{i + 1}
                  </span>
                  <span className="font-display text-[2rem] font-light leading-none">{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
          <div className="mt-8 space-y-4">
            <p className="num font-sans text-[0.6875rem] uppercase tracking-wide2 text-ivory/55">
              {state.open ? `Jetzt geöffnet · ${state.detail}` : todayLine()}
            </p>
            <a href={site.phoneHref} className="btn-ox w-full">
              {site.phone}
            </a>
            <p className="num font-sans text-[0.625rem] uppercase tracking-wide2 text-ivory/40">
              {site.street} · {site.zip} {site.city}
            </p>
          </div>
        </nav>
      </div>
    </>
  )
}
