import { useEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../lib/motion'

export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (prefersReducedMotion()) return
    if (!window.matchMedia('(pointer: fine)').matches) return
    const el = ref.current
    if (!el) return

    gsap.set(el, { xPercent: -50, yPercent: -50, opacity: 0 })
    const xTo = gsap.quickTo(el, 'x', { duration: 0.4, ease: 'power3' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.4, ease: 'power3' })

    const move = (event: MouseEvent) => {
      xTo(event.clientX)
      yTo(event.clientY)
      gsap.to(el, { opacity: 1, duration: 0.25, overwrite: 'auto' })
    }
    const over = (event: MouseEvent) => {
      const target = (event.target as HTMLElement | null)?.closest('[data-cursor]')
      gsap.to(el, {
        scale: target ? 2.4 : 1,
        borderColor: target ? 'rgba(173,145,99,0.35)' : 'rgba(173,145,99,0.9)',
        duration: 0.35,
        overwrite: 'auto',
      })
    }
    const leave = () => gsap.to(el, { opacity: 0, duration: 0.25 })

    window.addEventListener('mousemove', move)
    window.addEventListener('mouseover', over)
    document.addEventListener('mouseleave', leave)
    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseover', over)
      document.removeEventListener('mouseleave', leave)
    }
  }, [])

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[70] hidden h-7 w-7 rounded-full border border-brass md:block"
    />
  )
}
