import type { Metadata } from 'next'
import { ANBIETER as A, LegalPage } from '@/components/studio/legal-page'

export const metadata: Metadata = { title: 'Datenschutz – Synaptica', robots: { index: false } }

export default function Datenschutz() {
  return (
    <LegalPage
      title="Datenschutzerklärung"
      stand="Stand: Dezember 2026"
      blocks={[
        {
          h: '1. Verantwortlicher',
          p: [`Verantwortlich für die Datenverarbeitung auf dieser Website ist ${A.name}, ${A.marke}, ${A.strasse}, ${A.ort}, E-Mail: ${A.email}.`],
        },
        {
          h: '2. Überblick',
          p: [
            'Diese Website setzt keine Cookies zu Analyse- oder Werbezwecken ein und verwendet keine Tracking-Dienste. Personenbezogene Daten verarbeiten wir nur, soweit das für den Betrieb der Website und für die Bearbeitung Ihrer Anfrage nötig ist.',
          ],
        },
        {
          h: '3. Hosting und Server-Logdateien',
          p: [
            'Die Website wird bei Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA, gehostet. Beim Aufruf der Seiten verarbeitet der Hoster technisch notwendige Daten, insbesondere IP-Adresse, Datum und Uhrzeit des Abrufs, abgerufene Adresse, übertragene Datenmenge sowie Angaben zu Browser und Betriebssystem.',
            'Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse liegt in der sicheren und stabilen Bereitstellung der Website. Eine Übermittlung in die USA ist dabei möglich; sie stützt sich auf den Angemessenheitsbeschluss der EU-Kommission zum EU-US Data Privacy Framework beziehungsweise auf Standardvertragsklauseln.',
          ],
        },
        {
          h: '4. Anfrageformular',
          p: [
            'Wenn Sie über das Formular einen Entwurf anfragen, verarbeiten wir die von Ihnen eingegebenen Angaben: Name, Firma und E-Mail-Adresse. Wir nutzen sie ausschließlich, um Ihre Anfrage zu bearbeiten und Sie dazu zu kontaktieren.',
            'Die Anfrage wird an einen von uns betriebenen Server übermittelt und dort gespeichert. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (vorvertragliche Maßnahmen auf Ihre Anfrage) sowie Art. 6 Abs. 1 lit. f DSGVO. Wir löschen die Daten, sobald sie für die Bearbeitung nicht mehr erforderlich sind und keine gesetzlichen Aufbewahrungspflichten entgegenstehen.',
          ],
        },
        {
          h: '5. Kontakt per E-Mail',
          p: [
            'Wenn Sie uns per E-Mail schreiben, verarbeiten wir Ihre Angaben zur Beantwortung Ihres Anliegens. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b oder lit. f DSGVO.',
          ],
        },
        {
          h: '6. Speicherung der Sprachauswahl',
          p: [
            'Wenn Sie die Sprache der Website umstellen, wird diese Auswahl im lokalen Speicher Ihres Browsers abgelegt, damit sie beim nächsten Besuch erhalten bleibt. Die Angabe verlässt Ihr Gerät nicht. Rechtsgrundlage ist § 25 Abs. 2 Nr. 2 TDDDG, da die Speicherung für die von Ihnen gewünschte Funktion erforderlich ist.',
          ],
        },
        {
          h: '7. Eingebundene Inhalte Dritter',
          p: [
            'Die Grafik im oberen Bereich der Startseite wird von einem Server des Anbieters 21st.dev (cdn.21st.dev) geladen. Dabei wird Ihre IP-Adresse an diesen Server übertragen. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; unser Interesse liegt in der Darstellung der Seite.',
            'Schriftarten werden von unserem eigenen Server ausgeliefert. Es besteht dabei keine Verbindung zu Servern Dritter.',
          ],
        },
        {
          h: '8. Ihre Rechte',
          p: ['Sie haben nach der DSGVO folgende Rechte:'],
          ul: [
            'Auskunft über die zu Ihrer Person gespeicherten Daten (Art. 15)',
            'Berichtigung unrichtiger Daten (Art. 16)',
            'Löschung (Art. 17) und Einschränkung der Verarbeitung (Art. 18)',
            'Datenübertragbarkeit (Art. 20)',
            'Widerspruch gegen eine Verarbeitung auf Grundlage berechtigter Interessen (Art. 21)',
            'Widerruf einer erteilten Einwilligung mit Wirkung für die Zukunft (Art. 7 Abs. 3)',
          ],
        },
        {
          h: '9. Beschwerderecht',
          p: [
            'Sie können sich bei einer Datenschutzaufsichtsbehörde beschweren. Für uns zuständig ist die Berliner Beauftragte für Datenschutz und Informationsfreiheit.',
          ],
        },
      ]}
    />
  )
}
