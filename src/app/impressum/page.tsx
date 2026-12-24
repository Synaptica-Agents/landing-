import type { Metadata } from 'next'
import { ANBIETER as A, LegalPage } from '@/components/studio/legal-page'

export const metadata: Metadata = { title: 'Impressum – Synaptica', robots: { index: false } }

export default function Impressum() {
  return (
    <LegalPage
      title="Impressum"
      blocks={[
        {
          h: 'Haftung für Inhalte',
          p: [
            'Als Diensteanbieter sind wir für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Wir sind jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen. Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt.',
          ],
        },
        {
          h: 'Haftung für Links',
          p: [
            'Diese Website enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber verantwortlich. Bei Bekanntwerden von Rechtsverletzungen entfernen wir solche Links umgehend.',
          ],
        },
        {
          h: 'Urheberrecht',
          p: [
            'Die Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechts bedürfen der schriftlichen Zustimmung des jeweiligen Rechteinhabers.',
            'Die auf dieser Website gezeigten Beispielseiten stellen erfundene Unternehmen dar. Die gezeigten Produktbilder sind Beispiele und mit Hilfe von KI erstellt.',
          ],
        },
        {
          h: 'Verbraucherstreitbeilegung',
          p: [
            'Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.',
          ],
        },
      ]}
    >
      <h2>Angaben gemäß § 5 DDG</h2>
      <address>
        <p>
          {A.name}
          <br />
          {A.marke}
          <br />
          {A.strasse}
          <br />
          {A.ort}
        </p>
      </address>
      <h2>Kontakt</h2>
      <p>
        E-Mail: <a href={`mailto:${A.email}`}>{A.email}</a>
      </p>
      <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
      <p>
        {A.name}, {A.strasse}, {A.ort}
      </p>
    </LegalPage>
  )
}
