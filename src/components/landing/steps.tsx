import { MessageSquareText, PenLine, Rocket } from 'lucide-react'
import { T, type Key } from '@/lib/i18n'

const STEPS: { icon: typeof PenLine; title: Key; text: Key }[] = [
  { icon: PenLine, title: 'step1', text: 'step1Text' },
  { icon: MessageSquareText, title: 'step2', text: 'step2Text' },
  { icon: Rocket, title: 'step3', text: 'step3Text' },
]

export function Steps() {
  return (
    <section id="ablauf" className="grad-steps px-6 py-24 md:py-28">
      <div className="mx-auto max-w-5xl">
        <h2 data-sr className="text-center text-4xl font-semibold text-white md:text-5xl">
          <T k="stepsTitle" />
        </h2>

        <div className="relative mt-14 md:mt-20">
          <div
            aria-hidden
            className="absolute left-[16.66%] right-[16.66%] top-7 hidden h-px bg-gradient-to-r from-white/10 via-white/40 to-white/10 md:block"
          />
          <ol className="relative grid gap-10 md:grid-cols-3 md:gap-8">
          {STEPS.map((step, i) => (
            <li
              key={step.title}
              data-sr
              style={{ '--i': i } as React.CSSProperties}
              className="relative flex flex-col items-center text-center"
            >
              <span className="relative flex size-14 items-center justify-center rounded-full border border-white/25 bg-[#0b1d4a] text-[#a9d4ff]">
                <step.icon size={22} aria-hidden />
              </span>
              <span className="mt-5 font-mono text-sm tracking-[0.2em] text-[#a9d4ff]">0{i + 1}</span>
              <h3 className="mt-2 text-2xl font-semibold text-white">
                <T k={step.title} />
              </h3>
              <p className="mt-3 max-w-xs text-base leading-relaxed text-white/80">
                <T k={step.text} />
              </p>
            </li>
          ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
