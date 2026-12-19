import { useCallback, useEffect, useRef, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Opener from './components/Opener'
import Marquee from './components/Marquee'
import Counters from './components/Counters'
import Philosophy from './components/Philosophy'
import Signatures from './components/Signatures'
import Menu from './components/Menu'
import Heritage from './components/Heritage'
import Inside from './components/Inside'
import Lage from './components/Lage'
import Reservation from './components/Reservation'
import type { Prefill } from './components/Reservation'
import Footer from './components/Footer'
import CookieBanner from './components/CookieBanner'
import Cursor from './components/Cursor'
import Impressum from './pages/Impressum'
import Datenschutz from './pages/Datenschutz'
import { ConsentProvider, useConsent } from './lib/consent'
import { parseRoute } from './lib/router'
import type { Route } from './lib/router'
import { trackPageview } from './lib/analytics'
import { ScrollTrigger, gsap, initReveals, prefersReducedMotion, scrollTo, scrollToTop, startSmoothScroll } from './lib/motion'

const titles: Record<Route, string> = {
  home: 'Wirtshaus Lehner – Bayerische Küche in Bad Tölz',
  impressum: 'Impressum – Wirtshaus Lehner',
  datenschutz: 'Datenschutzerklärung – Wirtshaus Lehner',
}

function Shell() {
  const [route, setRoute] = useState<Route>(() => parseRoute(window.location.hash))
  const [prefill, setPrefill] = useState<Prefill | null>(null)
  const mainRef = useRef<HTMLDivElement>(null)
  const curtainRef = useRef<HTMLDivElement>(null)
  const { consent } = useConsent()
  const firstRoute = useRef(true)

  useEffect(() => {
    startSmoothScroll()
    const onLoad = () => ScrollTrigger.refresh()
    window.addEventListener('load', onLoad)
    return () => window.removeEventListener('load', onLoad)
  }, [])

  useEffect(() => {
    const onHash = () => setRoute(parseRoute(window.location.hash))
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    document.title = titles[route]
    trackPageview(`/${route}`, consent)
  }, [route, consent])

  useEffect(() => {
    scrollToTop(true)

    if (!firstRoute.current && !prefersReducedMotion() && curtainRef.current) {
      gsap.fromTo(
        curtainRef.current,
        { yPercent: 0 },
        { yPercent: -101, duration: 0.9, ease: 'power4.inOut', delay: 0.04 },
      )
    }

    firstRoute.current = false
    const cleanup = initReveals(mainRef.current)
    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 400)
    return () => {
      cleanup()
      window.clearTimeout(refresh)
    }
  }, [route])

  const goHome = useCallback(() => {
    if (parseRoute(window.location.hash) !== 'home') {
      window.location.hash = '#/'
    } else {
      scrollTo(0)
    }
  }, [])

  const requestRoom = useCallback(() => {
    setPrefill({ occasion: 'Firmenessen', message: 'Anfrage für eine Feier oder eine geschlossene Gesellschaft.' })
    window.setTimeout(() => scrollTo('#reservierung'), 80)
  }, [])

  return (
    <div className="relative flex min-h-screen flex-col bg-ivory">
      <a
        href="#inhalt"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[80] focus:bg-forest focus:px-4 focus:py-2 focus:text-ivory"
      >
        Zum Inhalt springen
      </a>

      <Opener />
      <Cursor />
      <Header onHome={goHome} solidBar={route !== 'home'} />

      <div ref={mainRef} className="flex-1">
        {route === 'home' && (
          <main id="inhalt">
            <Hero />
            <Marquee />
            <Philosophy />
            <Signatures />
            <Menu />
            <Heritage />
            <Counters />
            <Inside />
            <Lage />
            <Reservation prefill={prefill} />
            <section className="bg-forest pb-24 pt-2 text-center sm:pb-28">
              <div className="shell">
                <p className="eyebrow" data-reveal>
                  Räume und Feiern
                </p>
                <h2 className="mx-auto mt-5 max-w-[22ch] text-ivory" data-words style={{ fontSize: 'clamp(1.9rem, 3.6vw, 3rem)', lineHeight: 1.05, fontFamily: 'inherit' }}>
                  Stüberl für 20, Stube für 40, Biergarten für 40.
                </h2>
                <p className="mx-auto mt-6 max-w-[52ch] font-sans text-[0.875rem] leading-[1.85] text-ivory/60" data-reveal>
                  Für Hochzeiten, Taufen, Vereinsabende und Firmenessen stellen wir eine eigene Karte zusammen, ab
                  zehn Personen nach Absprache. Anfragen bitte mindestens zwei Wochen vorher.
                </p>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-6" data-reveal>
                  <button type="button" className="btn-ox" onClick={requestRoom} data-cursor>
                    Raum anfragen
                  </button>
                  <a
                    href="tel:+4980414567"
                    className="num font-sans text-[0.625rem] uppercase tracking-wide2 text-ivory/60 underline decoration-brass/60 underline-offset-4 hover:text-ivory"
                  >
                    08041 4567
                  </a>
                </div>
              </div>
            </section>
          </main>
        )}

        {route === 'impressum' && <Impressum />}
        {route === 'datenschutz' && <Datenschutz />}
      </div>

      <Footer onHome={goHome} />
      <CookieBanner />
      <div
        ref={curtainRef}
        aria-hidden="true"
        style={{ transform: "translateY(-101%)" }}
        className="pointer-events-none fixed inset-0 z-[65] bg-forest"
      />
    </div>
  )
}

export default function App() {
  return (
    <ConsentProvider>
      <Shell />
    </ConsentProvider>
  )
}
