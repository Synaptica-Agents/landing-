'use client'

import { dict, useLang } from '@/lib/i18n'

export function ScrollCue({ children }: { children: React.ReactNode }) {
  const lang = useLang()
  return (
    <a
      href="#websites"
      aria-label={dict[lang].scroll}
      className="absolute bottom-3 left-1/2 z-10 flex size-11 -translate-x-1/2 items-center justify-center rounded-full text-white/80 transition-colors hover:text-white"
    >
      {children}
    </a>
  )
}
