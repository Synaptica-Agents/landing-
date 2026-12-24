import { EmailForm } from './email-form'
import { LazyWaves } from './lazy'
import { T } from '@/lib/i18n'

export function CTA() {
  return (
    <section
      id="cta"
      className="grad-cta relative isolate flex min-h-[80svh] items-center justify-center overflow-hidden px-6 py-28"
    >
      <div className="pointer-events-none absolute inset-x-0 bottom-0 top-1/2 overflow-hidden">
        <LazyWaves />
      </div>
      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center">
        <h2 data-sr className="text-4xl font-semibold leading-tight text-white md:text-6xl">
          <T k="ctaTitle" />
        </h2>
        <p
          data-sr
          style={{ '--i': 1 } as React.CSSProperties}
          className="mt-5 text-lg text-white/90 md:text-xl"
        >
          <T k="ctaText" />
        </p>
        <div data-sr style={{ '--i': 2 } as React.CSSProperties} className="mt-9">
          <EmailForm source="entwurf-cta" />
        </div>
      </div>
    </section>
  )
}
