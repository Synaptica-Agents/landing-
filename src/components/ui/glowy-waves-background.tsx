'use client'

import { useEffect, useRef } from 'react'

type Point = {
  x: number
  y: number
}

interface WaveConfig {
  offset: number
  amplitude: number
  frequency: number
  haloColor: string
  coreColor: string
}

const MAX_DPR = 1.5

export function GlowyWavesBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const mouseRef = useRef<Point>({ x: 0, y: 0 })
  const targetMouseRef = useRef<Point>({ x: 0, y: 0 })
  const visibleRef = useRef(true)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined

    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    let animationId = 0
    let time = 0

    const computeThemeColors = () => {
      const rootStyles = getComputedStyle(document.documentElement)
      const tempEl = document.createElement('div')
      tempEl.style.position = 'absolute'
      tempEl.style.visibility = 'hidden'
      tempEl.style.width = '1px'
      tempEl.style.height = '1px'
      document.body.appendChild(tempEl)

      const resolve = (variables: string[], alpha = 1): string => {
        for (const variable of variables) {
          const raw = rootStyles.getPropertyValue(variable).trim()
          if (!raw) continue
          const css =
            alpha >= 1
              ? `var(${variable})`
              : `color-mix(in srgb, var(${variable}) ${Math.round(
                  alpha * 100,
                )}%, transparent)`
          tempEl.style.backgroundColor = ''
          tempEl.style.backgroundColor = css
          const computed = getComputedStyle(tempEl).backgroundColor
          if (computed && computed !== 'rgba(0, 0, 0, 0)') {
            return computed
          }
        }
        return `rgba(255, 255, 255, ${alpha})`
      }

      const result = {
        backgroundTop: resolve(['--background'], 1),
        backgroundBottom: resolve(['--muted', '--background'], 0.95),
        wavePalette: [
          {
            offset: 0,
            amplitude: 70,
            frequency: 0.003,
            haloColor: resolve(['--secondary'], 0.12),
            coreColor: resolve(['--secondary'], 0.45),
          },
          {
            offset: Math.PI / 2,
            amplitude: 90,
            frequency: 0.0026,
            haloColor: resolve(['--accent', '--secondary'], 0.1),
            coreColor: resolve(['--accent', '--secondary'], 0.35),
          },
          {
            offset: Math.PI,
            amplitude: 60,
            frequency: 0.0034,
            haloColor: resolve(['--secondary', '--foreground'], 0.08),
            coreColor: resolve(['--secondary', '--foreground'], 0.3),
          },
          {
            offset: Math.PI * 1.5,
            amplitude: 80,
            frequency: 0.0022,
            haloColor: resolve(['--primary-foreground', '--foreground'], 0.06),
            coreColor: resolve(['--primary-foreground', '--foreground'], 0.25),
          },
          {
            offset: Math.PI * 2,
            amplitude: 55,
            frequency: 0.004,
            haloColor: resolve(['--foreground'], 0.05),
            coreColor: resolve(['--foreground'], 0.2),
          },
        ] satisfies WaveConfig[],
      }

      document.body.removeChild(tempEl)
      return result
    }

    let themeColors = computeThemeColors()

    const handleThemeMutation = () => {
      themeColors = computeThemeColors()
    }

    const observer = new MutationObserver(handleThemeMutation)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class', 'data-theme'],
    })

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    const mouseInfluence = prefersReducedMotion ? 10 : 70
    const influenceRadius = prefersReducedMotion ? 160 : 320
    const smoothing = prefersReducedMotion ? 0.04 : 0.1

    // Sized to the parent in CSS pixels, with the device pixel ratio capped.
    let width = 0
    let height = 0
    const resizeCanvas = () => {
      const parent = canvas.parentElement
      width = parent ? parent.clientWidth : window.innerWidth
      height = parent ? parent.clientHeight : window.innerHeight
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const recenterMouse = () => {
      const centerPoint = { x: width / 2, y: height / 2 }
      mouseRef.current = centerPoint
      targetMouseRef.current = centerPoint
    }

    const handleResize = () => {
      resizeCanvas()
      recenterMouse()
      if (!running) drawFrame()
    }

    const handleMouseMove = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      targetMouseRef.current = { x: event.clientX - rect.left, y: event.clientY - rect.top }
    }

    const handleMouseLeave = () => {
      recenterMouse()
    }

    window.addEventListener('resize', handleResize)
    if (!prefersReducedMotion) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true })
      window.addEventListener('mouseleave', handleMouseLeave)
    }

    const drawWave = (wave: WaveConfig) => {
      ctx.beginPath()
      for (let x = 0; x <= width; x += 6) {
        const dx = x - mouseRef.current.x
        const dy = height / 2 - mouseRef.current.y
        const distance = Math.sqrt(dx * dx + dy * dy)
        const influence = Math.max(0, 1 - distance / influenceRadius)
        const mouseEffect =
          influence *
          mouseInfluence *
          Math.sin(time * 0.001 + x * 0.01 + wave.offset)

        const y =
          height / 2 +
          Math.sin(x * wave.frequency + time * 0.002 + wave.offset) *
            wave.amplitude +
          Math.sin(x * wave.frequency * 0.4 + time * 0.003) *
            (wave.amplitude * 0.45) +
          mouseEffect

        if (x === 0) {
          ctx.moveTo(x, y)
        } else {
          ctx.lineTo(x, y)
        }
      }

      ctx.lineWidth = 2.5
      ctx.strokeStyle = wave.coreColor
      ctx.stroke()
    }

    const drawFrame = () => {
      mouseRef.current.x +=
        (targetMouseRef.current.x - mouseRef.current.x) * smoothing
      mouseRef.current.y +=
        (targetMouseRef.current.y - mouseRef.current.y) * smoothing

      ctx.clearRect(0, 0, width, height)

      themeColors.wavePalette.forEach(drawWave)
    }

    // The loop only runs while the section is on screen and the tab is visible;
    // with reduced motion a single static frame is drawn instead.
    let running = false
    const loop = () => {
      time += 1
      drawFrame()
      animationId = window.requestAnimationFrame(loop)
    }
    const sync = () => {
      const shouldRun = !prefersReducedMotion && visibleRef.current && !document.hidden
      if (shouldRun && !running) {
        running = true
        animationId = window.requestAnimationFrame(loop)
      } else if (!shouldRun && running) {
        running = false
        window.cancelAnimationFrame(animationId)
      }
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting
        sync()
      },
      { threshold: 0.01 },
    )
    if (canvas.parentElement) io.observe(canvas.parentElement)
    document.addEventListener('visibilitychange', sync)

    resizeCanvas()
    recenterMouse()
    drawFrame()
    sync()

    return () => {
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseleave', handleMouseLeave)
      document.removeEventListener('visibilitychange', sync)
      cancelAnimationFrame(animationId)
      observer.disconnect()
      io.disconnect()
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  )
}
