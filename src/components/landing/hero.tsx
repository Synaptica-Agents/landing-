import { ChevronDown } from 'lucide-react'
import { EmailForm } from './email-form'
import { ScrollCue } from './scroll-cue'
import { CosmicSynapseBackground } from '@/components/ui/cosmic-synapse-background'
import { T } from '@/lib/i18n'

export function Hero() {
  return (
    <section
      id="hero"
      className="grad-hero relative isolate flex min-h-[100svh] items-center justify-center overflow-hidden px-6 pb-20 pt-24"
    >
      <CosmicSynapseBackground />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            'radial-gradient(ellipse 62% 46% at 50% 50%, rgba(5,13,36,0.7) 0%, rgba(5,13,36,0.36) 50%, transparent 80%)',
        }}
      />

      <div className="relative z-10 flex w-full max-w-4xl flex-col items-center text-center">
        <p
          className="reveal font-mono text-xs uppercase tracking-[0.22em] text-[#a9d4ff] md:text-sm"
          style={{ '--i': 0 } as React.CSSProperties}
        >
          <T k="heroEyebrow" />
        </p>
        <h1
          className="reveal mt-5 text-[2.6rem] font-semibold leading-[1.08] text-white sm:text-6xl lg:text-7xl"
          style={{ '--i': 1, textShadow: '0 2px 24px rgba(0,0,0,0.5)' } as React.CSSProperties}
        >
          <T k="heroTitle" />
        </h1>
        <p
          className="reveal mt-6 max-w-2xl text-lg leading-relaxed text-white/90 md:text-xl"
          style={{ '--i': 2 } as React.CSSProperties}
        >
          <T k="heroText" />
        </p>
        <div className="reveal mt-9" style={{ '--i': 3 } as React.CSSProperties}>
          <EmailForm source="entwurf-hero" />
        </div>
      </div>

      <ScrollCue>
        <ChevronDown size={22} aria-hidden className="scroll-cue" />
      </ScrollCue>
    </section>
  )
}
