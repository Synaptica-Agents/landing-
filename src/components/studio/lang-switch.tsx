'use client'

import { useEffect } from 'react'
import { setLang, useLang, dict, type Lang } from '@/lib/i18n'

const LANGS: Lang[] = ['de', 'en']

/**
 * DE/EN switch. `compact` is the version inside the nav: 38px pills in a 44px
 * track, with the tap area of each pill stretched to the full 44px.
 */
export function LangSwitch({ compact }: { compact?: boolean }) {
  const lang = useLang()

  // A saved language is restored before React runs (boot script in layout.tsx);
  // the document title follows here. Next writes its own (German) <title> once
  // more after hydration, so the title is put back whenever it changes.
  useEffect(() => {
    const apply = () => {
      if (document.title !== dict[lang].metaTitle) document.title = dict[lang].metaTitle
    }
    apply()
    const mo = new MutationObserver(apply)
    mo.observe(document.head, { subtree: true, childList: true, characterData: true })
    return () => mo.disconnect()
  }, [lang])

  return (
    <div
      role="group"
      aria-label={dict[lang].langSwitch}
      className="flex items-center rounded-full p-[3px] shadow-[inset_0_0_0_1px_color-mix(in_srgb,currentColor_16%,transparent)]"
    >
      {LANGS.map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
          className={`relative cursor-pointer rounded-full text-[13px] font-medium transition-[color,background-color,opacity,transform] duration-200 before:absolute before:-inset-y-[3px] before:inset-x-0 active:scale-[0.96] motion-reduce:active:scale-100 ${
            compact ? 'h-[38px] min-w-11 px-2.5' : 'h-10 min-w-11 px-3'
          } ${lang === l ? 'bg-[var(--st-ink)] text-white' : 'opacity-75 hover:opacity-100'}`}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  )
}
