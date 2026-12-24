import { LazyScenes } from './lazy'
import { T } from '@/lib/i18n'

export function Products() {
  return (
    <section id="produktbilder" className="grad-products px-4 py-24 sm:px-6 md:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div className="text-center lg:text-left">
          <p data-sr className="font-mono text-sm uppercase tracking-[0.22em] text-[#a9d4ff]">
            <T k="prodEyebrow" />
          </p>
          <h2
            data-sr
            style={{ '--i': 1 } as React.CSSProperties}
            className="mt-4 text-4xl font-semibold leading-tight text-white md:text-5xl xl:text-6xl"
          >
            <T k="prodTitle" />
          </h2>
          <p
            data-sr
            style={{ '--i': 2 } as React.CSSProperties}
            className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/90 md:text-xl lg:mx-0"
          >
            <T k="prodText" />
          </p>
        </div>

        <div data-sr>
          <LazyScenes />
        </div>
      </div>
    </section>
  )
}
