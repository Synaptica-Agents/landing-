'use client'

import { useEffect } from 'react'
import SculptureHero from '@/components/ui/liquid-sculpture-hero'
import { FlowButton } from '@/components/ui/flow-button'
import { useLang } from '@/lib/i18n'
import { HERO, heroReady } from './copy'
import { LangSwitch } from './lang-switch'

/** `mono`: black type on pure white (the /sw variant). */
export function HeroSculpture({ mono }: { mono?: boolean }) {
  const t = HERO[useLang()]

  useEffect(() => {
    heroReady()
  }, [])

  return (
    <div id="top">
      <SculptureHero
        brand={
          // eslint-disable-next-line @next/next/no-img-element
          <img src="/Logo Synaptica Navy.png" alt="Synaptica Agents" width={1146} height={270} className="block h-9 w-auto md:h-11" data-hero-asset />
        }
        navLinks={t.nav.slice(0, 3).map(([label, href]) => ({ label, href }))}
        navCta={{ label: t.navCta, href: '#cta' }}
        navExtra={<LangSwitch compact />}
        eyebrow=""
        headline={`${t.title1}\n${t.title2}`}
        headlineAccent=""
        body={t.body}
        primaryCtaSlot={<FlowButton href="#cta">{t.primary}</FlowButton>}
        secondaryCta={{ label: t.secondary, href: '#websites' }}
        hint={t.hint}
        hintTouch={t.hintTouch}
        imageAlt={t.imageAlt}
        backdropText=""
        background={mono ? '#ffffff' : '#f4f7fd'}
        textColor={mono ? '#000000' : '#16245c'}
        accentColor={mono ? '#000000' : '#16245c'}
        themeToggle={false}
        loadFonts={false}
        headingFont="var(--st-head)"
        bodyFont="var(--st-body)"
        split
        sculptureScale={0.82}
        sculptureX={17}
        sculptureY={-1}
        mobileSculptureScale={0.9}
        showCredit={false}
      />
    </div>
  )
}
