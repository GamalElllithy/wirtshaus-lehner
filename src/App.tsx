import { useCallback, useEffect, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import InfoBar from './components/InfoBar'
import Menu from './components/Menu'
import Kitchen from './components/Kitchen'
import About from './components/About'
import Rooms from './components/Rooms'
import Reservation from './components/Reservation'
import type { Prefill } from './components/Reservation'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CookieBanner from './components/CookieBanner'
import Impressum from './pages/Impressum'
import Datenschutz from './pages/Datenschutz'
import { ConsentProvider, useConsent } from './lib/consent'
import { parseRoute } from './lib/router'
import type { Route } from './lib/router'
import { goToSection } from './lib/nav'
import { trackPageview } from './lib/analytics'

const titles: Record<Route, string> = {
  home: 'Wirtshaus Lehner – Bayerische Küche in Bad Tölz',
  impressum: 'Impressum – Wirtshaus Lehner',
  datenschutz: 'Datenschutzerklärung – Wirtshaus Lehner',
}

function Shell() {
  const [route, setRoute] = useState<Route>(() => parseRoute(window.location.hash))
  const [prefill, setPrefill] = useState<Prefill | null>(null)
  const { consent } = useConsent()

  useEffect(() => {
    const onHash = () => {
      const next = parseRoute(window.location.hash)
      setRoute(next)
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    document.title = titles[route]
    trackPageview(`/${route}`, consent)
  }, [route, consent])

  const requestRoom = useCallback(() => {
    setPrefill({ occasion: 'Firmenessen', message: 'Anfrage für eine Feier oder eine geschlossene Gesellschaft.' })
    goToSection('reservierung')
  }, [])

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#inhalt"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Zum Inhalt springen
      </a>

      <Header />

      {route === 'home' && (
        <main id="inhalt" className="flex-1">
          <Hero />
          <InfoBar />
          <Menu />
          <Kitchen />
          <About />
          <Rooms onRequestRoom={requestRoom} />
          <Reservation prefill={prefill} />
          <Contact />
        </main>
      )}

      {route === 'impressum' && <Impressum />}
      {route === 'datenschutz' && <Datenschutz />}

      <Footer />
      <CookieBanner />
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
