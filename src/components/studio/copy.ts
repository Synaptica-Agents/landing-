import type { Lang } from '@/lib/i18n'

/** Copy of the two hero variants. Section copy lives in src/lib/i18n.tsx. */
export const HERO: Record<
  Lang,
  {
    nav: [string, string][]
    navCta: string
    title1: string
    title2: string
    sub: string
    primary: string
    secondary: string
    cardLeft: [string, string]
    cardRight: [string, string]
    ring: [string, string][]
    noteLeft: string
    noteRight: string
    body: string
    hint: string
    hintTouch: string
    imageAlt: string
  }
> = {
  de: {
    nav: [
      ['Websites', '#websites'],
      ['Produktbilder', '#produktbilder'],
      ['So läuft es', '#ablauf'],
      ['Anfrage', '#cta'],
    ],
    navCta: 'Kostenloser Entwurf',
    title1: 'Ihr Unternehmen,',
    title2: 'sichtbar besser.',
    sub: 'Moderne Websites und KI-Produktbilder für den Mittelstand.\nDer erste Entwurf Ihrer Homepage ist kostenlos.',
    primary: 'Entwurf anfragen',
    secondary: 'Beispiele ansehen',
    cardLeft: ['Aus alt\nwird modern.', 'Ihre Homepage,\nneu gebaut.'],
    cardRight: ['Ein Foto,\nviele Szenen.', 'KI-Bilder statt\nShooting vor Ort.'],
    ring: [
      ['Websites', 'Modern und animiert.'],
      ['Entwurf', 'Kostenlos vorab.'],
      ['Produktbilder', 'Jede Szene per KI.'],
      ['Design', 'Aus Vorlagen.'],
      ['Fair', 'Kleiner Preis.'],
      ['Live', 'Geht online.'],
    ],
    noteLeft: 'Für Handwerk, Handel\nund Mittelstand.',
    noteRight: 'Weniger Aufwand.\nMehr Wirkung.',
    body: 'Moderne Websites und KI-Produktbilder für den Mittelstand. Der erste Entwurf Ihrer Homepage ist kostenlos.',
    hint: 'Bewegen Sie die Maus über die Form',
    hintTouch: 'Berühren Sie die Form',
    imageAlt: 'Abstrakte Skulptur aus verwobenen metallischen Fäden und Partikeln',
  },
  en: {
    nav: [
      ['Websites', '#websites'],
      ['Product images', '#produktbilder'],
      ['How it works', '#ablauf'],
      ['Contact', '#cta'],
    ],
    navCta: 'Free draft',
    title1: 'Your company,',
    title2: 'visibly better.',
    sub: 'Modern websites and AI product images for small and mid-size companies.\nThe first draft of your homepage is free.',
    primary: 'Request a draft',
    secondary: 'See examples',
    cardLeft: ['From dated\nto modern.', 'Your homepage,\nrebuilt.'],
    cardRight: ['One photo,\nmany scenes.', 'AI images instead\nof a location shoot.'],
    ring: [
      ['Websites', 'Modern and animated.'],
      ['Draft', 'Free up front.'],
      ['Product images', 'Any scene with AI.'],
      ['Design', 'From templates.'],
      ['Fair', 'Low price.'],
      ['Live', 'Goes online.'],
    ],
    noteLeft: 'For trades, retail\nand mid-size firms.',
    noteRight: 'Less effort.\nMore impact.',
    body: 'Modern websites and AI product images for small and mid-size companies. The first draft of your homepage is free.',
    hint: 'Move your cursor over the sculpture',
    hintTouch: 'Touch the sculpture',
    imageAlt: 'Abstract sculpture of interwoven metallic filaments and particles',
  },
}

/** Tells the loading screen that the hero is on screen. */
export function heroReady() {
  window.__heroReady = true
  window.dispatchEvent(new Event('synaptica:hero-ready'))
}
