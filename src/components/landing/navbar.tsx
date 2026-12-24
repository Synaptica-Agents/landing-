'use client'

import Image from 'next/image'
import { setLang, useLang, dict, type Lang } from '@/lib/i18n'

const LANGS: Lang[] = ['de', 'en']

export function Navbar() {
  const lang = useLang()

  return (
    <header className="absolute inset-x-0 top-0 z-40 flex items-center justify-between px-5 py-4 md:px-8 md:py-6">
      <a href="#hero" aria-label={dict[lang].navHome} className="inline-flex min-h-11 items-center">
        <Image
          src="/Logo Synaptica Navy.png"
          alt="Synaptica"
          width={200}
          height={48}
          sizes="200px"
          className="h-9 w-auto md:h-12"
          style={{ filter: 'brightness(0) invert(1)' }}
          priority
          data-hero-asset
        />
      </a>

      <div
        role="group"
        aria-label={dict[lang].langSwitch}
        className="flex items-center rounded-full border border-white/15 bg-white/5 p-1 backdrop-blur-sm"
      >
        {LANGS.map((l) => (
          <button
            key={l}
            type="button"
            lang={l}
            aria-pressed={lang === l}
            onClick={() => setLang(l)}
            className={`min-h-11 min-w-11 cursor-pointer rounded-full px-3 font-mono text-sm uppercase tracking-wider transition-colors ${
              lang === l ? 'bg-white text-[#081433]' : 'text-white/80 hover:text-white'
            }`}
          >
            {l}
          </button>
        ))}
      </div>
    </header>
  )
}
