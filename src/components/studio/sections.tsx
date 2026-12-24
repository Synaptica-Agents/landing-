import Image from 'next/image'
import Link from 'next/link'
import { EmailForm } from '@/components/landing/email-form'
import { LazyCompare } from '@/components/landing/lazy'
import { T, type Key } from '@/lib/i18n'

const STEPS: { title: Key; text: Key }[] = [
  { title: 'step1', text: 'step1Text' },
  { title: 'step2', text: 'step2Text' },
  { title: 'step3', text: 'step3Text' },
]

/** Four example sites: fictional firms, built on templates. */
const SITES: { name: string; title: Key; text: Key }[] = [
  { name: 'lindhof', title: 'ex1', text: 'ex1Text' },
  { name: 'bau', title: 'ex2', text: 'ex2Text' },
  { name: 'leuchten', title: 'ex3', text: 'ex3Text' },
  { name: 'studio', title: 'ex4', text: 'ex4Text' },
]

const PATH: { src: string; title: Key; text: Key }[] = [
  { src: '/produkt/modell.webp', title: 'path1', text: 'path1Text' },
  { src: '/produkt/studio.webp', title: 'path2', text: 'path2Text' },
  { src: '/produkt/terrasse.webp', title: 'path3', text: 'path3Text' },
]

type View = { src: string; label: Key }
const PRODUCTS: { label: Key; line: Key; big: View; views: View[] }[] = [
  {
    label: 'catMoebel',
    line: 'lineMoebel',
    big: { src: '/produkt/wohnraum.webp', label: 'scene4' },
    views: [
      { src: '/produkt/modell.webp', label: 'scene0' },
      { src: '/produkt/studio.webp', label: 'scene1' },
      { src: '/produkt/rueckansicht.webp', label: 'scene2' },
      { src: '/produkt/terrasse.webp', label: 'scene3' },
    ],
  },
  {
    label: 'catRad',
    line: 'lineRad',
    big: { src: '/produkt/mtb/berge.webp', label: 'rad3' },
    views: [
      { src: '/produkt/mtb/modell.webp', label: 'scene0' },
      { src: '/produkt/mtb/studio.webp', label: 'scene1' },
      { src: '/produkt/mtb/rueckansicht.webp', label: 'rad2' },
      { src: '/produkt/mtb/abfahrt.webp', label: 'rad4' },
    ],
  },
  {
    label: 'catLeuchte',
    line: 'lineLeuchte',
    big: { src: '/produkt/leuchte/esszimmer.webp', label: 'l3' },
    views: [
      { src: '/produkt/leuchte/modell.webp', label: 'scene0' },
      { src: '/produkt/leuchte/studio.webp', label: 'scene1' },
      { src: '/produkt/leuchte/detail.webp', label: 'l2' },
      { src: '/produkt/leuchte/kueche.webp', label: 'l4' },
    ],
  },
]

const LINKS: { href: string; label: Key }[] = [
  { href: '/datenschutz', label: 'privacy' },
  { href: '/agb', label: 'terms' },
  { href: 'mailto:alejandro@synaptica-agents.com', label: 'contact' },
  { href: '/impressum', label: 'imprint' },
]

const i = (n: number) => ({ '--i': n }) as React.CSSProperties

const tag = 'absolute left-2.5 top-2.5 rounded-full bg-black/70 px-2.5 py-0.5 text-xs font-medium text-white sm:text-[13px]'

/** Opening of one of the two service areas: a large title with its sentence beside it. */
function AreaHead({ title, text }: { title: Key; text: Key }) {
  return (
    <div className="grid items-end gap-5 border-t border-[var(--st-line)] pt-10 md:grid-cols-[auto_minmax(0,1fr)] md:gap-16 md:pt-14">
      <h2 data-sr className="text-[clamp(44px,7vw,104px)] leading-[0.95]">
        <T k={title} block />
      </h2>
      <p data-sr style={i(1)} className="max-w-xl text-lg leading-relaxed text-[var(--st-mute)] md:pb-3 md:text-xl">
        <T k={text} block />
      </p>
    </div>
  )
}

/** Everything below the hero. Colours and faces come from .studio (globals.css). */
export function StudioSections() {
  return (
    <>
      <main>
        {/* ── Area 1: websites ─────────────────────────────── */}
        <section id="websites" className="scroll-mt-6 px-5 pb-20 pt-6 md:px-10 md:pb-28">
          <div className="mx-auto max-w-6xl">
            <AreaHead title="areaWeb" text="areaWebText" />

            <div className="mt-12 md:mt-16">
              <h3 data-sr className="text-[clamp(26px,3.2vw,40px)] leading-[1.05]">
                <T k="exTitle" block />
              </h3>
              <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:gap-6">
                {SITES.map((site, n) => (
                  <li key={site.name} data-sr style={i(n % 2)} className="rounded-[24px] bg-[var(--st-soft)] p-3 sm:p-4">
                    <div className="relative">
                      <Image
                        src={`/beispiele/${site.name}-d.webp`}
                        alt=""
                        width={2000}
                        height={1250}
                        quality={90}
                        sizes="(min-width: 1152px) 540px, (min-width: 640px) 46vw, 92vw"
                        className="aspect-[16/10] w-full rounded-[14px] object-cover object-left-top shadow-[0_18px_40px_-22px_rgba(0,0,0,0.5)]"
                      />
                      <Image
                        src={`/beispiele/${site.name}-m.webp`}
                        alt=""
                        width={700}
                        height={1515}
                        quality={90}
                        sizes="110px"
                        className="absolute -bottom-3 right-3 aspect-[390/844] w-[17%] rounded-[10px] border-2 border-white object-cover object-top shadow-[0_14px_30px_-12px_rgba(0,0,0,0.6)]"
                      />
                    </div>
                    <div className="px-1.5 pb-1 pt-5">
                      <h4 className="text-xl font-medium tracking-[-0.03em]">
                        <T k={site.title} />
                      </h4>
                      <p className="mt-1 text-[15px] leading-snug text-[var(--st-mute)]">
                        <T k={site.text} block />
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-[var(--st-mute)]">
                <T k="exNote" block />
              </p>
            </div>

            {/* Before and after, the size of one example card */}
            <div className="mt-14 grid items-center gap-6 sm:grid-cols-2 md:mt-20 lg:gap-10">
              <div data-sr className="st-dark rounded-[24px] bg-[var(--st-dark)] p-3 pb-2 sm:p-4 sm:pb-2">
                <LazyCompare />
              </div>
              <div data-sr style={i(1)}>
                <h3 className="text-[clamp(26px,3.2vw,40px)] leading-[1.05]">
                  <T k="webTitle" block />
                </h3>
                <p className="mt-3 max-w-md text-lg leading-relaxed text-[var(--st-mute)]">
                  <T k="webText" block />
                </p>
                <p className="mt-4 max-w-md text-xs leading-snug text-[var(--st-mute)]">
                  <T k="compareNote" flow /> <T k="credit" flow />{' '}
                  <a
                    href="https://commons.wikimedia.org/wiki/File:Traditional_Hand_Plane,_China.jpg"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-2 transition-[color] duration-200 hover:text-[var(--st-ink)]"
                  >
                    Rod Waddington
                  </a>{' '}
                  (CC BY-SA 2.0, Wikimedia Commons)
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Area 2: product images, on its own tinted ground ── */}
        <section id="produktbilder" className="scroll-mt-6 px-3 md:px-6">
          <div className="rounded-[32px] bg-[var(--st-soft)] px-2 pb-16 pt-6 sm:px-4 md:rounded-[40px] md:px-4 md:pb-24">
            <div className="mx-auto max-w-6xl">
              <AreaHead title="areaProd" text="prodText" />

              <div className="mt-12 md:mt-16">
                <h3 data-sr className="text-[clamp(26px,3.2vw,40px)] leading-[1.05]">
                  <T k="pathTitle" block />
                </h3>
                <ol className="mt-6 grid gap-5 sm:grid-cols-3 lg:gap-7">
                  {PATH.map((p, n) => (
                    <li key={p.title} data-sr style={i(n)}>
                      <Image
                        src={p.src}
                        alt=""
                        width={1320}
                        height={880}
                        quality={90}
                        sizes="(min-width: 1152px) 360px, (min-width: 640px) 30vw, 92vw"
                        className="aspect-[5/4] w-full rounded-[18px] object-cover"
                      />
                      <span className="mt-4 grid size-8 place-items-center rounded-full bg-[var(--st-ink)] text-sm font-medium text-white">
                        {n + 1}
                      </span>
                      <h4 className="mt-2.5 text-xl font-medium tracking-[-0.03em]">
                        <T k={p.title} />
                      </h4>
                      <p className="mt-1 text-[15px] leading-snug text-[var(--st-mute)]">
                        <T k={p.text} block />
                      </p>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-16 grid gap-12 md:mt-24 md:gap-16">
                {PRODUCTS.map((p, n) => (
                  <div
                    key={p.label}
                    data-sr
                    className={`grid items-end gap-5 lg:gap-7 ${n % 2 ? 'lg:grid-cols-[1fr_1.42fr]' : 'lg:grid-cols-[1.42fr_1fr]'}`}
                  >
                    <div className={`relative ${n % 2 ? 'lg:order-2' : ''}`}>
                      <Image
                        src={p.big.src}
                        alt=""
                        width={1320}
                        height={880}
                        quality={90}
                        sizes="(min-width: 1152px) 660px, 92vw"
                        className="aspect-[3/2] w-full rounded-[22px] object-cover"
                      />
                      <span className={tag}>
                        <T k={p.big.label} />
                      </span>
                    </div>
                    <div>
                      <h3 className="text-[clamp(32px,4vw,52px)] leading-[1]">
                        <T k={p.label} flow />.
                      </h3>
                      <p className="mt-2 text-lg text-[var(--st-mute)]">
                        <T k={p.line} block />
                      </p>
                      <ul className="mt-5 grid grid-cols-2 gap-3">
                        {p.views.map((v) => (
                          <li key={v.src} className="relative">
                            <Image
                              src={v.src}
                              alt=""
                              width={1320}
                              height={880}
                              quality={90}
                              sizes="(min-width: 1152px) 230px, 45vw"
                              className="aspect-[3/2] w-full rounded-[14px] object-cover"
                            />
                            <span className={tag}>
                              <T k={v.label} />
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="ablauf" className="scroll-mt-6 px-5 py-20 md:px-10 md:py-28">
          <div className="mx-auto max-w-6xl">
            <h2 data-sr className="text-[clamp(38px,5.4vw,72px)] leading-[1]">
              <T k="stepsTitle" block />
            </h2>
            <div data-sr className="steps mt-12 md:mt-16">
              <div aria-hidden className="steps-line">
                <span className="steps-dot" />
              </div>
              <span aria-hidden className="steps-end">
                <svg viewBox="0 0 16 16" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 8.5l3.2 3.2L13 4.8" />
                </svg>
              </span>
              <ol>
                {STEPS.map((step, n) => (
                  <li key={step.title} style={i(n)} className="steps-item">
                    <span aria-hidden className="steps-node">
                      {n + 1}
                    </span>
                    <div className="steps-card">
                      <h3 className="text-2xl md:text-[28px]">
                        <T k={step.title} block />
                      </h3>
                      <p className="mt-3 text-base leading-relaxed text-[var(--st-mute)]">
                        <T k={step.text} block />
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section id="cta" className="scroll-mt-6 px-3 pb-3 md:px-6 md:pb-6">
          <div className="st-dark flex flex-col items-center justify-center rounded-[32px] bg-[var(--st-dark)] px-4 py-14 text-center text-white sm:px-6 md:py-20">
            <h2 data-sr className="max-w-3xl text-[clamp(30px,4.2vw,56px)] leading-[1.04]">
              <T k="ctaTitle" block />
            </h2>
            <p data-sr style={i(1)} className="mt-4 max-w-xl text-base text-white/80 md:text-lg">
              <T k="ctaText" block />
            </p>
            <div data-sr style={i(2)} className="mt-8">
              <EmailForm source="entwurf-cta" />
            </div>
          </div>
        </section>
      </main>

      <footer className="px-5 py-8 md:px-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
          <span className="text-sm text-[var(--st-mute)]">
            <T k="rights" />
          </span>
          <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-x-6">
            {LINKS.map((link) => {
              const cls =
                'inline-flex min-h-11 min-w-11 items-center justify-center text-sm text-[var(--st-mute)] transition-[color] duration-200 hover:text-[var(--st-ink)]'
              return link.href.startsWith('/') ? (
                <Link key={link.label} href={link.href} className={cls}>
                  <T k={link.label} />
                </Link>
              ) : (
                <a key={link.label} href={link.href} className={cls}>
                  <T k={link.label} />
                </a>
              )
            })}
          </nav>
        </div>
      </footer>
    </>
  )
}
