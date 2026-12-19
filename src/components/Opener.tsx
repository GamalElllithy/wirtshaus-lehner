import { useEffect, useRef, useState } from 'react'
import { gsap, prefersReducedMotion } from '../lib/motion'

const STORAGE_KEY = 'wirtshaus-intro'

export default function Opener() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false
    if (prefersReducedMotion()) return false
    try {
      return sessionStorage.getItem(STORAGE_KEY) !== 'done'
    } catch {
      return true
    }
  })
  const rootRef = useRef<HTMLDivElement>(null)
  const ruleRef = useRef<HTMLSpanElement>(null)
  const nameRef = useRef<HTMLSpanElement>(null)
  const subRef = useRef<HTMLParagraphElement>(null)
  const barRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!visible) {
      window.dispatchEvent(new Event('wirtshaus:ready'))
      return
    }
    const root = rootRef.current
    if (!root) return

    document.documentElement.style.overflow = 'hidden'
    const done = () => {
      document.documentElement.style.overflow = ''
      try {
        sessionStorage.setItem(STORAGE_KEY, 'done')
      } catch {
        /* Speicher gesperrt, Intro läuft dann erneut */
      }
      setVisible(false)
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, onComplete: done })
      tl.fromTo(ruleRef.current, { scaleX: 0 }, { scaleX: 1, duration: 0.7, ease: 'power2.inOut' }, 0)
        .fromTo(
          nameRef.current ? Array.from(nameRef.current.children) : [],
          { yPercent: 112 },
          { yPercent: 0, duration: 0.95, stagger: 0.1, ease: 'power4.out' },
          0.15,
        )
        .fromTo(subRef.current, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.6 }, 0.55)
        .fromTo(barRef.current, { scaleX: 0 }, { scaleX: 1, duration: 1.05, ease: 'power1.inOut' }, 0.5)
        .to(root, { yPercent: -100, duration: 0.95, ease: 'power4.inOut' }, 1.55)
        .add(() => window.dispatchEvent(new Event('wirtshaus:ready')), 1.62)
    }, root)

    return () => {
      document.documentElement.style.overflow = ''
      ctx.revert()
    }
  }, [visible])

  if (!visible) return null

  return (
    <div ref={rootRef} aria-hidden="true" className="fixed inset-0 z-[90] flex flex-col justify-between bg-forest-deep px-6 py-8 text-ivory sm:px-10 sm:py-10">
      <span ref={ruleRef} className="block h-px w-full origin-left bg-ivory/25" />
      <div className="flex flex-col items-center text-center">
        <span ref={nameRef} className="block overflow-hidden font-display font-light leading-[0.9] tracking-[-0.02em]" style={{ fontSize: 'clamp(2.6rem, 7vw, 6.4rem)' }}>
          <span className="block">Wirtshaus</span>
          <span className="block italic text-brass">Lehner</span>
        </span>
        <p ref={subRef} className="mt-6 font-sans text-[0.625rem] uppercase tracking-wide3 text-ivory/55">
          Bad Tölz · Marktstraße 12 · seit 1908
        </p>
      </div>
      <div>
        <span ref={barRef} className="block h-px w-full origin-left bg-brass/70" />
        <div className="mt-4 flex items-center justify-between font-sans text-[0.5625rem] uppercase tracking-wide3 text-ivory/35">
          <span>Bayerische Küche</span>
          <span className="num">1908 — 2026</span>
        </div>
      </div>
    </div>
  )
}
