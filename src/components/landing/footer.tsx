import { T, type Key } from '@/lib/i18n'

// Same four destinations the previous footer had. Privacy, Terms and Imprint
// still point nowhere: those pages do not exist yet.
const LINKS: { href: string; label: Key }[] = [
  { href: '#', label: 'privacy' },
  { href: '#', label: 'terms' },
  { href: 'mailto:hello@synaptica.ai', label: 'contact' },
  { href: '#', label: 'imprint' },
]

export function Footer() {
  return (
    <footer className="grad-footer border-t border-white/10 px-6 py-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 sm:flex-row">
        <span className="text-sm text-white/70">
          <T k="rights" />
        </span>
        <nav className="flex flex-wrap items-center justify-center gap-x-6">
          {LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="inline-flex min-h-11 min-w-11 items-center justify-center text-sm text-white/70 transition-colors hover:text-white"
            >
              <T k={link.label} />
            </a>
          ))}
        </nav>
      </div>
    </footer>
  )
}
