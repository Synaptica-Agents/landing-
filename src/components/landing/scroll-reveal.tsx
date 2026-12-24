'use client'

import { useEffect } from 'react'

/**
 * Fades [data-sr] elements in as they enter the viewport. The hidden state is
 * only switched on (html.sr) once this observer runs, so content stays
 * visible without JavaScript.
 */
export function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!('IntersectionObserver' in window)) return

    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-sr]'))
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-in', '')
            io.unobserve(entry.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
    )
    document.documentElement.classList.add('sr')
    els.forEach((el) => io.observe(el))

    return () => {
      io.disconnect()
      document.documentElement.classList.remove('sr')
    }
  }, [])

  return null
}
