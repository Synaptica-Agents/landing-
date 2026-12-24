'use client'

import { useEffect } from 'react'
import Image from 'next/image'

const MIN_MS = 600
const MAX_MS = 2500

declare global {
  interface Window {
    __heroReady?: boolean
  }
}

/**
 * Loading screen. The markup is server-rendered so it covers the page from
 * the first paint; this effect lifts it once the fonts and the hero's assets
 * (logo image, first frame of the background canvas) are ready, no earlier
 * than MIN_MS and no later than MAX_MS after navigation start.
 */
export function Loader() {
  useEffect(() => {
    const root = document.documentElement
    if (root.hasAttribute('data-ready')) return

    const reveal = () => root.setAttribute('data-ready', '')

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      reveal()
      return
    }

    let finished = false
    let minTimer = 0
    const finish = () => {
      if (finished) return
      finished = true
      window.clearTimeout(maxTimer)
      minTimer = window.setTimeout(reveal, Math.max(0, MIN_MS - performance.now()))
    }
    const maxTimer = window.setTimeout(finish, Math.max(0, MAX_MS - performance.now()))

    const fonts = document.fonts ? document.fonts.ready.then(() => undefined) : Promise.resolve()

    const heroCanvas = new Promise<void>((resolve) => {
      if (window.__heroReady) resolve()
      else window.addEventListener('synaptica:hero-ready', () => resolve(), { once: true })
    })

    const logo = new Promise<void>((resolve) => {
      const img = document.querySelector<HTMLImageElement>('[data-hero-asset]')
      if (!img || img.complete) resolve()
      else {
        img.addEventListener('load', () => resolve(), { once: true })
        img.addEventListener('error', () => resolve(), { once: true })
      }
    })

    Promise.all([fonts, heroCanvas, logo]).then(finish, finish)

    return () => {
      window.clearTimeout(maxTimer)
      window.clearTimeout(minTimer)
    }
  }, [])

  return (
    <div id="loader" aria-hidden="true">
      <Image
        src="/synaptica-mark.png"
        alt=""
        width={192}
        height={176}
        priority
        unoptimized
        className="loader-mark h-16 w-auto"
      />
      <div className="loader-track">
        <div className="loader-bar" />
      </div>
    </div>
  )
}
