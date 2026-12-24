'use client'

import { useEffect } from 'react'
import { OrbitHero } from '@/components/ui/orbit-hero'
import { useLang } from '@/lib/i18n'
import { HERO, heroReady } from './copy'
import { LangSwitch } from './lang-switch'

const SERIF = '"Orbit Newsreader", Newsreader, Georgia, serif'

export function HeroOrbit() {
  const t = HERO[useLang()]

  useEffect(() => {
    const img = document.querySelector<HTMLImageElement>('.oh .man')
    if (!img || img.complete) heroReady()
    else {
      img.addEventListener('load', heroReady, { once: true })
      img.addEventListener('error', heroReady, { once: true })
    }
  }, [])

  return (
    <div id="top">
      {/* Phones: the copy in normal flow; the stage below shows the head and its ring. */}
      <div className="px-5 pt-4 min-[820px]:hidden">
        <div className="flex items-center justify-between">
          <span className="text-[22px] font-semibold tracking-[-0.035em]">
            Synaptica<sup className="text-[10px] font-medium">°</sup>
          </span>
          <LangSwitch />
        </div>
        <h1
          className="mt-12 text-[clamp(44px,13.5vw,72px)] leading-[0.92] tracking-[-0.06em]"
          style={{ fontFamily: SERIF, fontWeight: 500 }}
        >
          <span className="block">{t.title1}</span>
          <span className="block">{t.title2}</span>
        </h1>
        <p className="mt-6 max-w-md text-[17px] leading-relaxed text-[var(--st-mute)]">{t.body}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href="#cta"
            className="inline-flex h-12 items-center rounded-full bg-[#141414] px-6 text-[15.5px] font-medium text-white"
          >
            {t.primary}
          </a>
          <a
            href="#websites"
            className="inline-flex h-12 items-center rounded-full px-6 text-[15.5px] font-medium shadow-[inset_0_0_0_1px_#dcdad4]"
          >
            {t.secondary}
          </a>
        </div>
      </div>

      <OrbitHero
        brand="Synaptica"
        navLinks={t.nav.map(([label, href]) => ({ label, href }))}
        navCta={{ label: t.navCta, href: '#cta' }}
        navExtra={<LangSwitch compact />}
        titleLine1={t.title1}
        titleLine2={t.title2}
        subtitle={t.sub}
        primaryCta={{ label: t.primary, href: '#cta' }}
        secondaryCta={{ label: t.secondary, href: '#websites' }}
        cardLeft={t.cardLeft}
        cardRight={t.cardRight}
        ringCards={t.ring}
        badgeText="WEBSITES • PRODUKTBILDER • KI —"
        noteLeft={t.noteLeft}
        noteRight={t.noteRight}
      />
    </div>
  )
}
