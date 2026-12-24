import Link from 'next/link'

export type LegalBlock = { h?: string; p?: string[]; ul?: string[] }

/** Shared frame of the legal pages. They are in German only: they are German legal notices. */
export function LegalPage({ title, stand, blocks, children }: { title: string; stand?: string; blocks?: LegalBlock[]; children?: React.ReactNode }) {
  return (
    <div className="studio studio-sw min-h-svh">
      <header className="mx-auto flex max-w-3xl items-center justify-between px-5 py-6 md:px-0">
        <Link href="/" aria-label="Synaptica Agents, zur Startseite" className="inline-flex min-h-11 items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/Logo Synaptica Navy.png" alt="Synaptica Agents" width={1129} height={272} className="h-9 w-auto" />
        </Link>
        <Link href="/" className="inline-flex min-h-11 items-center text-sm text-[var(--st-mute)] hover:text-[var(--st-ink)]">
          Zur Startseite
        </Link>
      </header>
      <main className="recht mx-auto max-w-3xl px-5 pb-24 pt-8 md:px-0 md:pt-14">
        <h1 className="text-[clamp(40px,6vw,72px)] leading-[1]">{title}</h1>
        {stand ? <p>{stand}</p> : null}
        {children}
        {blocks?.map((b, n) => (
          <section key={n}>
            {b.h ? <h2>{b.h}</h2> : null}
            {b.p?.map((t, k) => <p key={k}>{t}</p>)}
            {b.ul ? (
              <ul>
                {b.ul.map((t, k) => (
                  <li key={k}>{t}</li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
      </main>
      <footer className="mx-auto flex max-w-3xl flex-wrap gap-x-6 gap-y-1 px-5 pb-10 text-sm text-[var(--st-mute)] md:px-0">
        <Link href="/impressum" className="inline-flex min-h-11 items-center hover:text-[var(--st-ink)]">Impressum</Link>
        <Link href="/datenschutz" className="inline-flex min-h-11 items-center hover:text-[var(--st-ink)]">Datenschutz</Link>
        <Link href="/agb" className="inline-flex min-h-11 items-center hover:text-[var(--st-ink)]">AGB</Link>
      </footer>
    </div>
  )
}

export const ANBIETER = {
  name: 'Alejandro Landgraf',
  marke: 'Synaptica Agents',
  strasse: 'Kruppstraße 11',
  ort: '10559 Berlin',
  email: 'alejandro@synaptica-agents.com',
}
