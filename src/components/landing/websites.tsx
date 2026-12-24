import { LazyCompare } from './lazy'
import { T } from '@/lib/i18n'

export function Websites() {
  return (
    <section id="websites" className="grad-statement scroll-mt-0 px-4 py-24 sm:px-6 md:py-32">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-2xl text-center">
          <p data-sr className="font-mono text-sm uppercase tracking-[0.22em] text-[#a9d4ff]">
            <T k="webEyebrow" />
          </p>
          <h2
            data-sr
            style={{ '--i': 1 } as React.CSSProperties}
            className="mt-4 text-4xl font-semibold text-white md:text-6xl"
          >
            <T k="webTitle" />
          </h2>
          <p
            data-sr
            style={{ '--i': 2 } as React.CSSProperties}
            className="mt-5 text-lg leading-relaxed text-white/90 md:text-xl"
          >
            <T k="webText" />
          </p>
        </div>

        <div data-sr className="mt-12 md:mt-16">
          <LazyCompare />
        </div>

        <p className="relative mt-1 text-center text-sm leading-relaxed text-white/75">
          <T k="compareNote" flow /> <T k="credit" flow />{' '}
          <a
            href="https://commons.wikimedia.org/wiki/File:Traditional_Hand_Plane,_China.jpg"
            target="_blank"
            rel="noopener noreferrer"
            className="py-3.5 underline underline-offset-2 hover:text-white"
          >
            Rod Waddington
          </a>{' '}
          (CC BY-SA 2.0, Wikimedia Commons)
        </p>
      </div>
    </section>
  )
}
