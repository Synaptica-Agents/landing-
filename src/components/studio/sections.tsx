import { EmailForm } from '@/components/landing/email-form'
import { LazyCompare, LazyScenes } from '@/components/landing/lazy'
import { T, type Key } from '@/lib/i18n'

const STEPS: { title: Key; text: Key }[] = [
  { title: 'step1', text: 'step1Text' },
  { title: 'step2', text: 'step2Text' },
  { title: 'step3', text: 'step3Text' },
]

const PRODUCTS: { set: 'sessel' | 'rad'; label: Key }[] = [
  { set: 'sessel', label: 'catMoebel' },
  { set: 'rad', label: 'catRad' },
]

// Privacy, Terms and Imprint still point nowhere: those pages do not exist yet.
const LINKS: { href: string; label: Key }[] = [
  { href: '#', label: 'privacy' },
  { href: '#', label: 'terms' },
  { href: 'mailto:hello@synaptica.ai', label: 'contact' },
  { href: '#', label: 'imprint' },
]

const i = (n: number) => ({ '--i': n }) as React.CSSProperties

/** Everything below the hero. Colours and faces come from .studio (globals.css). */
export function StudioSections() {
  return (
    <>
      <main>
        <section id="websites" className="scroll-mt-6 px-5 py-24 md:px-10 md:py-32">
          <div className="mx-auto max-w-6xl">
            <div className="grid items-end gap-6 md:grid-cols-[auto_minmax(0,1fr)] md:gap-16">
              <h2 data-sr className="text-[clamp(34px,5.6vw,76px)] leading-[1] sm:whitespace-nowrap">
                <T k="webTitle" block />
              </h2>
              <p data-sr style={i(1)} className="text-lg leading-relaxed text-[var(--st-mute)] md:pb-3 md:text-xl">
                <T k="webText" block />
              </p>
            </div>

            <div data-sr className="st-dark mt-12 rounded-[28px] bg-[var(--st-dark)] p-3 pb-6 sm:p-6 md:mt-16 md:p-10">
              <LazyCompare />
              <p className="relative mt-1 text-center text-sm leading-relaxed text-white/75">
                <T k="compareNote" flow /> <T k="credit" flow />{' '}
                <a
                  href="https://commons.wikimedia.org/wiki/File:Traditional_Hand_Plane,_China.jpg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3.5 underline underline-offset-2 transition-[color] duration-200 hover:text-white"
                >
                  Rod Waddington
                </a>{' '}
                (CC BY-SA 2.0, Wikimedia Commons)
              </p>
            </div>
          </div>
        </section>

        <section id="produktbilder" className="scroll-mt-6 px-5 pb-24 md:px-10 md:pb-32">
          <div className="mx-auto max-w-6xl">
            <div className="grid items-end gap-6 md:grid-cols-[7fr_5fr] md:gap-14">
              <h2 data-sr className="text-[clamp(38px,5.4vw,72px)] leading-[1]">
                <T k="prodTitle" block />
              </h2>
              <p data-sr style={i(1)} className="text-lg leading-relaxed text-[var(--st-mute)] md:pb-2 md:text-xl">
                <T k="prodText" block />
              </p>
            </div>
            <div className="mt-12 grid gap-5 md:mt-16 lg:grid-cols-2 lg:gap-6">
              {PRODUCTS.map((p, n) => (
                <div
                  key={p.set}
                  data-sr
                  style={i(n)}
                  className="st-dark rounded-[28px] bg-[var(--st-dark)] p-3 pb-5 text-white sm:p-6"
                >
                  <h3 className="mb-4 px-1 text-xl">
                    <T k={p.label} />
                  </h3>
                  <LazyScenes set={p.set} delay={n * 1800} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="ablauf" className="scroll-mt-6 px-5 pb-24 md:px-10 md:pb-32">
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
          <div className="st-dark flex min-h-[54svh] flex-col md:min-h-[70svh] items-center justify-center rounded-[32px] bg-[var(--st-dark)] px-4 py-20 text-center text-white sm:px-6 md:py-24">
            <h2 data-sr className="max-w-4xl text-[clamp(40px,6.4vw,88px)] leading-[1]">
              <T k="ctaTitle" block />
            </h2>
            <p data-sr style={i(1)} className="mt-6 text-lg text-white/80 md:text-xl">
              <T k="ctaText" block />
            </p>
            <div data-sr style={i(2)} className="mt-10">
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
            {LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="inline-flex min-h-11 min-w-11 items-center justify-center text-sm text-[var(--st-mute)] transition-[color] duration-200 hover:text-[var(--st-ink)]"
              >
                <T k={link.label} />
              </a>
            ))}
          </nav>
        </div>
      </footer>
    </>
  )
}
