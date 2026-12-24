'use client'

import dynamic from 'next/dynamic'

/** Below-the-fold pieces, split into their own chunks. */

// Decorative canvas: no server render, loaded when the browser gets to it.
export const LazyWaves = dynamic(
  () => import('@/components/ui/glowy-waves-background').then((m) => m.GlowyWavesBackground),
  { ssr: false },
)

// Server-rendered (visible without JavaScript), hydrated from separate chunks.
export const LazyCompare = dynamic(() => import('./compare').then((m) => m.Compare))
export const LazyScenes = dynamic(() => import('./scenes').then((m) => m.Scenes))
