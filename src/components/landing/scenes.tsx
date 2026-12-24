'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { dict, useLang, type Key } from '@/lib/i18n'

type Scene = { key: Key; src: string }
const SETS: Record<'sessel' | 'rad', { stage: Key; scenes: Scene[] }> = {
  sessel: {
    stage: 'sceneStage',
    scenes: [
      { key: 'scene0', src: '/produkt/modell.webp' },
      { key: 'scene1', src: '/produkt/studio.webp' },
      { key: 'scene2', src: '/produkt/rueckansicht.webp' },
      { key: 'scene3', src: '/produkt/terrasse.webp' },
      { key: 'scene4', src: '/produkt/wohnraum.webp' },
    ],
  },
  rad: {
    stage: 'sceneStageRad',
    scenes: [
      { key: 'scene0', src: '/produkt/rad/modell.webp' },
      { key: 'scene1', src: '/produkt/rad/studio.webp' },
      { key: 'rad2', src: '/produkt/rad/rueckansicht.webp' },
      { key: 'rad3', src: '/produkt/rad/berge.webp' },
      { key: 'rad4', src: '/produkt/rad/abfahrt.webp' },
    ],
  },
}
const CYCLE_MS = 3600

/**
 * "One product, many scenes": one product as a 3D model, in the studio, from
 * behind and in two settings. `set` picks the product (armchair or bicycle).
 * The views cross-fade (opacity and transform only) and cycle slowly until the
 * visitor picks one; `delay` offsets the cycle so two stages do not flip together.
 */
export function Scenes({ set = 'sessel', delay = 0 }: { set?: 'sessel' | 'rad'; delay?: number }) {
  const { stage, scenes: SCENES } = SETS[set]
  const t = dict[useLang()]
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState(true)
  const rootRef = useRef<HTMLDivElement | null>(null)
  const inViewRef = useRef(false)
  const heldRef = useRef(false)

  // Paused off screen, in a hidden tab, under reduced motion, and while the
  // pointer or the keyboard focus rests on it.
  useEffect(() => {
    if (!auto) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const root = rootRef.current
    if (!root) return

    const io = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting
      },
      { threshold: 0.3 },
    )
    io.observe(root)
    let timer = 0
    const start = window.setTimeout(() => {
      timer = window.setInterval(() => {
        if (inViewRef.current && !document.hidden && !heldRef.current) setActive((a) => (a + 1) % SCENES.length)
      }, CYCLE_MS)
    }, delay)

    return () => {
      io.disconnect()
      window.clearTimeout(start)
      window.clearInterval(timer)
    }
  }, [auto, delay, SCENES.length])

  const pick = (i: number) => {
    setAuto(false)
    setActive(i)
  }

  return (
    <div
      ref={rootRef}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') heldRef.current = true
      }}
      onPointerLeave={() => {
        heldRef.current = false
      }}
      onFocus={() => {
        heldRef.current = true
      }}
      onBlur={() => {
        heldRef.current = false
      }}
    >
      <div
        role="img"
        aria-label={`${t[stage]} ${t[SCENES[active].key]}`}
        className="relative aspect-[3/2] overflow-hidden rounded-xl border border-white/15 bg-[var(--st-stage)] shadow-[0_40px_120px_-30px_rgba(0,0,0,0.7)]"
      >
        {SCENES.map((scene, i) => (
          <Image
            key={scene.key}
            src={scene.src}
            alt=""
            width={1320}
            height={880}
            quality={90}
            sizes="(min-width: 1024px) 540px, 100vw"
            data-active={active === i}
            className="scene-layer absolute inset-0 size-full object-cover"
          />
        ))}
        <span aria-hidden className="absolute left-3 top-3 rounded-full bg-black/70 px-3 py-1 text-sm font-medium text-white">
          {t[SCENES[active].key]}
        </span>
      </div>

      <div role="group" aria-label={t.scenePick} className="relative mt-4 flex flex-wrap justify-center gap-1.5 sm:mt-5 sm:gap-2">
        {SCENES.map((scene, i) => (
          <button
            key={scene.key}
            type="button"
            aria-pressed={active === i}
            onClick={() => pick(i)}
            className={`min-h-11 cursor-pointer rounded-full border px-3.5 text-sm font-medium sm:px-4 sm:text-[15px] transition-[color,background-color,border-color,transform] duration-200 active:scale-[0.96] motion-reduce:active:scale-100 ${
              active === i
                ? 'border-white bg-white text-[var(--st-ink)]'
                : 'border-white/30 bg-white/5 text-white hover:border-white/60 hover:bg-white/10'
            }`}
          >
            {t[scene.key]}
          </button>
        ))}
      </div>
    </div>
  )
}
