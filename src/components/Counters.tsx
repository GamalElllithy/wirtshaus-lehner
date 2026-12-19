import { useEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../lib/motion'

const figures = [
  { value: 26, suffix: '', label: 'Gerichte auf der Karte' },
  { value: 4, suffix: '', label: 'Generationen Familie' },
  { value: 60, suffix: '', label: 'Plätze in der Stube' },
  { value: 1908, suffix: '', label: 'Jahr der Eröffnung' },
]

export default function Counters() {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (prefersReducedMotion()) return
    const root = rootRef.current
    if (!root) return

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
        const target = Number(el.dataset.count)
        const state = { value: 0 }
        gsap.to(state, {
          value: target,
          duration: 1.6,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 92%', once: true },
          onUpdate: () => {
            el.textContent = String(Math.round(state.value))
          },
        })
      })
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section className="border-t border-ivory/10 bg-forest-deep pb-20 pt-14 text-ivory sm:pb-24">
      <div ref={rootRef} className="shell grid grid-cols-2 gap-y-10 sm:grid-cols-4">
        {figures.map((figure) => (
          <div key={figure.label} className="border-l border-ivory/12 pl-5 first:border-l-0 first:pl-0 sm:pl-6">
            <span className="num block font-display text-[2.6rem] font-light leading-none text-ivory sm:text-[3.4rem]">
              <span data-count={figure.value}>{prefersReducedMotion() ? figure.value : 0}</span>
              {figure.suffix}
            </span>
            <span className="mt-3 block max-w-[16ch] font-sans text-[0.625rem] uppercase tracking-wide2 text-ivory/45">
              {figure.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
