'use client'

import { useSyncExternalStore } from 'react'
import { cn } from '@/lib/utils'

export type Lang = 'de' | 'en'

export const STORAGE_KEY = 'synaptica-lang'

/**
 * All visible copy lives here. German is the default; the active language is
 * the `lang` attribute on <html>, which CSS uses to show one of the two spans
 * rendered by <T>. Both sit in the same grid cell, so switching never moves
 * the layout.
 */
export const dict = {
  de: {
    metaTitle: 'Synaptica – Websites und KI-Produktbilder für den Mittelstand',
    navHome: 'Synaptica, zur Startseite',
    langSwitch: 'Sprache',
    heroEyebrow: 'Designstudio für den Mittelstand',
    heroTitle: 'Ihr Unternehmen, sichtbar besser.',
    heroText:
      'Moderne Websites und KI-Produktbilder für den Mittelstand, mit einem kostenlosen ersten Entwurf Ihrer Homepage.',
    cta: 'Kostenlosen Entwurf anfragen',
    scroll: 'Weiter zu den Beispielen',
    webEyebrow: 'Websites',
    webTitle: 'Vorher. Nachher.',
    webText:
      'Wir bauen Ihre Homepage aus erprobten Vorlagen neu: modern, animiert und zum kleinen Preis.',
    before: 'Vorher',
    after: 'Nachher',
    compareHint: 'Ziehen zum Vergleichen',
    compareLabel: 'Vergleich: Anteil der alten Homepage in Prozent',
    compareStage:
      'Vorher-Nachher-Vergleich: links eine veraltete Beispiel-Homepage, rechts unsere Vorlage für eine Schreinerei',
    afterAlt: 'Unsere Website-Vorlage für eine Schreinerei',
    compareNote: 'Vorher: fiktives Beispiel. Nachher: unsere Vorlage.',
    credit: 'Foto in der Vorlage:',
    prodEyebrow: 'KI-Produktbilder',
    prodTitle: 'Ein Produkt. Viele Szenen.',
    prodText:
      'Aus nur einem Foto Ihres Produkts erstellen wir mit Hilfe von KI ein 3D-Modell und zeigen es in jeder Ansicht und Umgebung. Deutlich günstiger als ein Shooting vor Ort.',
    scenePick: 'Szene wählen',
    scene0: '3D-Modell',
    scene1: 'Studio',
    scene2: 'Rückansicht',
    scene3: 'Terrasse',
    scene4: 'Wohnraum',
    rad2: 'Rückperspektive',
    rad3: 'Berglandschaft',
    rad4: 'Abfahrt',
    sceneStageRad: 'Mountainbike, Ansicht:',
    catMoebel: 'Möbel',
    catRad: 'Fahrrad',
    areaWeb: 'Websites.',
    areaWebText: 'Moderne Websites aus erprobten Vorlagen, auf Ihr Unternehmen zugeschnitten und für das Handy gebaut.',
    areaProd: 'Produktbilder.',
    exTitle: 'Beispiele aus vier Branchen.',
    exNote: 'Die Seiten sind fiktive Beispiele auf Basis von unseren Vorlagen.',
    ex1: 'Schreinerei',
    ex1Text: 'Ruhig und hochwertig, mit klarer Anfrage.',
    ex2: 'Bauunternehmen',
    ex2Text: 'Kräftig und direkt, mit Projekten und Ablauf.',
    ex3: 'Leuchtenhaus',
    ex3Text: 'Wie ein Besuch im Showroom.',
    ex4: 'Studio',
    ex4Text: 'Kurse, Zeiten und Preise auf einen Blick.',
    pathTitle: 'Vom Foto zum Katalogbild.',
    path1: '3D-Modell aus einem Foto',
    path1Text: 'Ein einziges Bild genügt: Die KI baut daraus ein Modell Ihres Produkts.',
    path2: 'Studioansicht',
    path2Text: 'Material, Farbe und Licht, sauber freigestellt für Katalog und Shop.',
    path3: 'Szene',
    path3Text: 'Dasselbe Produkt in der Umgebung, die zu Ihrer Kundschaft passt.',
    catLeuchte: 'Leuchte',
    lineMoebel: 'Ein Sessel, fünf Ansichten.',
    lineRad: 'Ein Mountainbike, fünf Ansichten.',
    lineLeuchte: 'Eine Pendelleuchte, fünf Ansichten.',
    l2: 'Detail',
    l3: 'Esszimmer',
    l4: 'Küche am Abend',
    sceneStage: 'Sessel mit Lederbezug, Ansicht:',
    stepsTitle: 'So läuft es',
    step1: 'Kostenloser Entwurf',
    step1Text: 'Sie sehen Ihre neue Homepage, bevor Sie sich entscheiden.',
    step2: 'Ihr Feedback',
    step2Text: 'Wir passen an, bis es stimmt.',
    step3: 'Live',
    step3Text: 'Wir stellen Ihre Seite online.',
    ctaTitle: 'Sehen Sie es an Ihrem eigenen Beispiel.',
    ctaText: 'Schicken Sie uns Ihre Website-Adresse oder ein Produktfoto. Wir zeigen Ihnen, was daraus wird.',
    rights: '© 2026 Synaptica. Alle Rechte vorbehalten.',
    privacy: 'Datenschutz',
    terms: 'AGB',
    contact: 'Kontakt',
    imprint: 'Impressum',
    formTitle: 'Kostenlosen Entwurf anfragen',
    formText: 'Sagen Sie uns kurz, wer Sie sind. Wir melden uns bei Ihnen.',
    formName: 'Name',
    formNamePh: 'Ihr Name',
    formCompany: 'Firma',
    formCompanyPh: 'Ihre Firma',
    formEmail: 'E-Mail',
    formEmailPh: 'name@firma.de',
    formConfirm: 'E-Mail bestätigen',
    formConfirmPh: 'E-Mail wiederholen',
    formMismatch: 'Die E-Mail-Adressen stimmen nicht überein.',
    formSubmit: 'Anfrage senden',
    formSending: 'Wird gesendet …',
    formSuccess: 'Danke! Wir melden uns in Kürze.',
    formClose: 'Schließen',
    formDuplicate: 'Ihre Anfrage liegt uns schon vor. Wir melden uns in Kürze.',
    formError: 'Das hat nicht geklappt. Bitte versuchen Sie es erneut.',
  },
  en: {
    metaTitle: 'Synaptica – Websites and AI product images for small and mid-size companies',
    navHome: 'Synaptica, back to top',
    langSwitch: 'Language',
    heroEyebrow: 'Design studio for growing companies',
    heroTitle: 'Your company, visibly better.',
    heroText:
      'Modern websites and AI product images for small and mid-size companies, starting with a free first draft of your homepage.',
    cta: 'Request a free draft',
    scroll: 'Continue to the examples',
    webEyebrow: 'Websites',
    webTitle: 'Before. After.',
    webText:
      'We rebuild your homepage from proven templates: modern, animated and affordable.',
    before: 'Before',
    after: 'After',
    compareHint: 'Drag to compare',
    compareLabel: 'Comparison: how much of the old homepage is shown, in percent',
    compareStage:
      'Before and after comparison: a dated sample homepage on the left, our template for a joinery on the right',
    afterAlt: 'Our website template for a joinery',
    compareNote: 'Before: fictional example. After: our template.',
    credit: 'Photo in the template:',
    prodEyebrow: 'AI product images',
    prodTitle: 'One product. Many scenes.',
    prodText:
      'From just one photo of your product, we use AI to build a 3D model and show it from any angle and in any setting. Far cheaper than a location shoot.',
    scenePick: 'Choose a scene',
    scene0: '3D model',
    scene1: 'Studio',
    scene2: 'Back view',
    scene3: 'Terrace',
    scene4: 'Living room',
    rad2: 'Rear perspective',
    rad3: 'Mountains',
    rad4: 'Downhill',
    sceneStageRad: 'Mountain bike, view:',
    catMoebel: 'Furniture',
    catRad: 'Bicycle',
    areaWeb: 'Websites.',
    areaWebText: 'Modern websites built on proven templates, tailored to your company and made for phones.',
    areaProd: 'Product images.',
    exTitle: 'Examples from four trades.',
    exNote: 'The pages are fictional examples based on our templates.',
    ex1: 'Joinery',
    ex1Text: 'Calm and refined, with a clear enquiry.',
    ex2: 'Construction company',
    ex2Text: 'Bold and direct, with projects and process.',
    ex3: 'Lighting store',
    ex3Text: 'Like a visit to the showroom.',
    ex4: 'Studio',
    ex4Text: 'Classes, times and prices at a glance.',
    pathTitle: 'From photo to catalogue image.',
    path1: '3D model from one photo',
    path1Text: 'One image is enough: AI turns it into a model of your product.',
    path2: 'Studio view',
    path2Text: 'Material, colour and light on a clean background, ready for catalogue and shop.',
    path3: 'Scene',
    path3Text: 'The same product in the setting that suits your customers.',
    catLeuchte: 'Lighting',
    lineMoebel: 'One armchair, five views.',
    lineRad: 'One mountain bike, five views.',
    lineLeuchte: 'One pendant light, five views.',
    l2: 'Detail',
    l3: 'Dining room',
    l4: 'Kitchen at night',
    sceneStage: 'Leather armchair, view:',
    stepsTitle: 'How it works',
    step1: 'Free draft',
    step1Text: 'You see your new homepage before you decide.',
    step2: 'Your feedback',
    step2Text: 'We refine it until it is right.',
    step3: 'Live',
    step3Text: 'We take your site live.',
    ctaTitle: 'See it with your own example.',
    ctaText: 'Send us your website address or a product photo. We will show you what it can become.',
    rights: '© 2026 Synaptica. All rights reserved.',
    privacy: 'Privacy',
    terms: 'Terms',
    contact: 'Contact',
    imprint: 'Imprint',
    formTitle: 'Request a free draft',
    formText: 'Tell us briefly who you are and we will get back to you.',
    formName: 'Name',
    formNamePh: 'Your name',
    formCompany: 'Company',
    formCompanyPh: 'Your company',
    formEmail: 'Email',
    formEmailPh: 'name@company.com',
    formConfirm: 'Confirm email',
    formConfirmPh: 'Repeat your email',
    formMismatch: 'The email addresses do not match.',
    formSubmit: 'Send request',
    formSending: 'Sending …',
    formSuccess: 'Thank you! We will be in touch soon.',
    formClose: 'Close',
    formDuplicate: 'We already have your request. We will be in touch soon.',
    formError: 'Something went wrong. Please try again.',
  },
} as const

export type Key = keyof (typeof dict)['de']

const listeners = new Set<() => void>()

function subscribe(cb: () => void) {
  listeners.add(cb)
  return () => {
    listeners.delete(cb)
  }
}

function getSnapshot(): Lang {
  return document.documentElement.lang === 'en' ? 'en' : 'de'
}

function getServerSnapshot(): Lang {
  return 'de'
}

export function setLang(lang: Lang) {
  document.documentElement.lang = lang
  document.title = dict[lang].metaTitle
  try {
    window.localStorage.setItem(STORAGE_KEY, lang)
  } catch {
    // Storage can be blocked (private mode); the choice then lasts for this visit.
  }
  listeners.forEach((cb) => cb())
}

/** Current language. Use it for attributes (aria-label, placeholder, alt). */
export function useLang(): Lang {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}

/**
 * Visible copy. Renders both languages in one grid cell; CSS keyed on
 * html[lang] shows the active one, so it is correct before hydration and
 * switching causes no layout shift.
 */
export function T({
  k,
  block,
  flow,
  className,
}: {
  k: Key
  block?: boolean
  /** Plain inline text: the inactive language takes no space. For single-line fragments. */
  flow?: boolean
  className?: string
}) {
  return (
    <span className={cn(flow ? 'i18n-flow' : block ? 'i18n i18n-block' : 'i18n', className)}>
      <span lang="de" data-l="de">
        {dict.de[k]}
      </span>
      <span lang="en" data-l="en">
        {dict.en[k]}
      </span>
    </span>
  )
}
