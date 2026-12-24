'use client'

import { useCallback, useEffect, useRef } from 'react'
import Image from 'next/image'
import { ChevronsLeftRight } from 'lucide-react'
import { T, dict, useLang } from '@/lib/i18n'

const clamp = (v: number) => Math.max(0, Math.min(100, v))

/**
 * Draggable before/after comparison. The position lives in the CSS variable
 * --p on the stage (0 to 100, share of the old page) and is written straight
 * to the DOM, so dragging never re-renders React. Only clip-path and
 * transform change.
 */
export function Compare() {
  const t = dict[useLang()]
  const stageRef = useRef<HTMLDivElement | null>(null)
  const rangeRef = useRef<HTMLInputElement | null>(null)
  const posRef = useRef(50)
  const draggingRef = useRef(false)
  const touchedRef = useRef(false)

  const apply = useCallback((value: number) => {
    const v = Math.round(clamp(value) * 10) / 10
    posRef.current = v
    stageRef.current?.style.setProperty('--p', String(v))
    if (rangeRef.current) {
      rangeRef.current.value = String(Math.round(v))
      rangeRef.current.setAttribute('aria-valuetext', `${Math.round(v)} %`)
    }
  }, [])

  const fromPointer = useCallback(
    (clientX: number) => {
      const stage = stageRef.current
      if (!stage) return
      const rect = stage.getBoundingClientRect()
      apply(((clientX - rect.left) / rect.width) * 100)
    },
    [apply],
  )

  // One short sweep the first time the comparison scrolls into view, to show
  // that it moves. Any interaction cancels it.
  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let raf = 0
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        const start = performance.now()
        const duration = 2200
        const tick = (now: number) => {
          if (touchedRef.current) return
          const k = Math.min(1, (now - start) / duration)
          apply(50 + Math.sin(k * Math.PI * 2) * 22 * (1 - k * 0.25))
          if (k < 1) raf = requestAnimationFrame(tick)
          else apply(50)
        }
        raf = requestAnimationFrame(tick)
      },
      { threshold: 0.6 },
    )
    io.observe(stage)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [apply])

  return (
    <div>
      <div className="overflow-hidden rounded-xl border border-white/15 bg-[var(--st-stage)] shadow-[0_40px_120px_-30px_rgba(0,0,0,0.7)]">
        <div aria-hidden className="flex h-8 items-center gap-1.5 bg-white/[0.08] px-4 md:h-10">
          <span className="size-2.5 rounded-full bg-white/30" />
          <span className="size-2.5 rounded-full bg-white/30" />
          <span className="size-2.5 rounded-full bg-white/30" />
          <span className="ml-3 h-4 flex-1 max-w-72 rounded-full bg-white/10 md:h-5" />
        </div>

        <div
          ref={stageRef}
          role="group"
          aria-label={t.compareStage}
          className="compare relative aspect-[16/10] cursor-ew-resize overflow-hidden"
          onPointerDown={(e) => {
            if (e.button !== 0) return
            touchedRef.current = true
            draggingRef.current = true
            e.currentTarget.setPointerCapture(e.pointerId)
            fromPointer(e.clientX)
          }}
          onPointerMove={(e) => {
            if (draggingRef.current) fromPointer(e.clientX)
          }}
          onPointerUp={() => {
            draggingRef.current = false
          }}
          onPointerCancel={() => {
            draggingRef.current = false
          }}
        >
          {/* Nachher: screenshot of our own template */}
          <Image
            src="/vorlage-schreinerei-hell.webp"
            alt={t.afterAlt}
            fill
            sizes="(min-width: 1088px) 1024px, 100vw"
            quality={90}
            className="object-cover"
            draggable={false}
          />
          <span className="absolute bottom-3 right-3 rounded-full bg-black/75 px-3 py-1 text-sm font-medium text-white">
            <T k="after" flow />
          </span>

          {/* Vorher: dated mock for a fictional firm, built in HTML and CSS */}
          <div className="compare-before absolute inset-0">
            <OldSite />
            <span className="absolute bottom-3 left-3 rounded-full bg-black/80 px-3 py-1 text-sm font-medium text-white">
              <T k="before" flow />
            </span>
          </div>

          {/* The knob is for the pointer only. Keyboard and screen readers use
              the range below, so the comparison has one control, not two. */}
          <div aria-hidden className="compare-handle pointer-events-none absolute inset-y-0 left-0 w-0">
            <div className="absolute inset-y-0 -left-px w-0.5 bg-white shadow-[0_0_12px_rgba(0,0,0,0.5)]" />
            <div className="absolute left-0 top-1/2 flex size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[var(--st-ink)] shadow-[0_6px_24px_rgba(0,0,0,0.45)]">
              <ChevronsLeftRight size={22} />
            </div>
          </div>
        </div>
      </div>

      <label className="relative mt-4 flex flex-col items-center gap-0 px-1 text-sm text-white/75">
        <T k="compareHint" />
        <input
          ref={rangeRef}
          type="range"
          min={0}
          max={100}
          step={1}
          defaultValue={50}
          aria-label={t.compareLabel}
          aria-valuetext="50 %"
          className="compare-range max-w-md"
          onInput={(e) => {
            touchedRef.current = true
            apply(Number(e.currentTarget.value))
          }}
        />
      </label>
    </div>
  )
}

const NAV = ['Startseite', 'Über uns', 'Leistungen', 'Bildergalerie', 'Gästebuch', 'Anfahrt', 'Kontakt']

/** A deliberately dated homepage. The firm is fictional. All sizes are in em. */
function OldSite() {
  return (
    <div aria-hidden className="oldsite absolute inset-0 overflow-hidden">
      <div className="bevel mx-auto mt-[1.6em] w-[56em] bg-white">
        <div className="bg-[#0000a0] px-[1em] py-[0.9em] text-center">
          <div
            className="text-[2.7em] font-bold leading-none text-[#ffff00]"
            style={{ fontFamily: '"Comic Sans MS", "Comic Sans", "Chalkboard SE", cursive' }}
          >
            Schreinerei Lindhof
          </div>
          <div className="mt-[0.4em] text-[1.3em] italic text-white">
            ~ Ihr Meisterbetrieb in Musterstadt ~
          </div>
        </div>
        <div
          className="overflow-hidden whitespace-nowrap bg-[#ff0000] px-[0.8em] py-[0.25em] text-[1.1em] font-bold text-white"
          style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}
        >
          +++ Herzlich willkommen auf unserer Homepage +++ NEU: Jetzt auch mit Gästebuch +++ Herzlich willkommen +++
        </div>

        <div className="grid grid-cols-[13em_1fr]">
          <div
            className="bg-[#ffffcc] p-[1em] text-[1.25em] leading-[1.9]"
            style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}
          >
            {NAV.map((item) => (
              <div key={item}>
                <span className="text-[#ff0000]">&raquo;</span> <span className="lnk">{item}</span>
              </div>
            ))}
            <div className="inset mt-[1em] bg-[#ffcc00] px-[0.4em] py-[0.5em] text-center text-[0.85em] font-bold leading-tight">
              Seite im Aufbau!
            </div>
          </div>

          <div className="p-[1.4em]" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>
            <div
              className="text-[2.1em] font-bold leading-tight text-[#800000]"
              style={{ fontFamily: '"Times New Roman", Times, serif' }}
            >
              Willkommen!
            </div>
            <div className="my-[0.7em] h-[0.2em] bg-[#008000]" />
            <div className="grid grid-cols-[1fr_13em] gap-[1.2em]">
              <div className="text-[1.15em] leading-[1.45]">
                Wir fertigen Küchen, Einbauschränke und Innenausbau nach Maß. Schauen Sie sich in Ruhe auf unseren
                Seiten um!
                <div className="mt-[0.8em]">
                  <span className="lnk">Hier klicken</span> für unsere Leistungen.
                </div>
                <div className="mt-[1.2em] text-[0.82em] text-[#555555]">
                  Diese Seite ist optimiert für eine Auflösung von 1024 x 768.
                </div>
              </div>
              <div>
                <div className="inset flex h-[10em] items-center justify-center bg-[#d4d0c8] text-[1em] text-[#555555]">
                  bild01.jpg
                </div>
                <div className="mt-[0.3em] text-center text-[0.95em]">Unsere Werkstatt</div>
              </div>
            </div>
            <div className="inset mt-[1.2em] bg-[#eeeeee] px-[1em] py-[0.7em]">
              <div className="text-[1.2em] font-bold text-[#0000a0]">Aktuelles</div>
              <div className="mt-[0.3em] text-[1.1em] leading-[1.45]">
                Unsere Homepage ist jetzt online! Tragen Sie sich doch in unser{' '}
                <span className="lnk">Gästebuch</span> ein.
              </div>
            </div>
          </div>
        </div>

        <div
          className="border-t-[0.15em] border-[#0000a0] py-[0.7em] text-center text-[1.05em]"
          style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}
        >
          <span className="lnk">Startseite</span> | <span className="lnk">Kontakt</span> |{' '}
          <span className="lnk">Impressum</span>
        </div>
      </div>
    </div>
  )
}
