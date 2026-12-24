import type { Metadata } from 'next'
import { ANBIETER as A, LegalPage } from '@/components/studio/legal-page'

export const metadata: Metadata = { title: 'AGB – Synaptica', robots: { index: false } }

export default function Agb() {
  return (
    <LegalPage
      title="Allgemeine Geschäftsbedingungen"
      stand="Stand: Dezember 2026"
      blocks={[
        {
          h: '1. Geltungsbereich',
          p: [
            `Diese Bedingungen gelten für alle Verträge zwischen ${A.name}, ${A.marke}, ${A.strasse}, ${A.ort} (im Folgenden „Anbieter“) und seinen Kunden über die Erstellung von Websites und von Produktbildern.`,
            'Das Angebot richtet sich ausschließlich an Unternehmer im Sinne des § 14 BGB. Abweichende Bedingungen des Kunden gelten nur, wenn der Anbieter ihnen ausdrücklich in Textform zugestimmt hat.',
          ],
        },
        {
          h: '2. Vertragsschluss und kostenloser Entwurf',
          p: [
            'Die Darstellungen auf der Website sind kein verbindliches Angebot. Ein Vertrag kommt erst zustande, wenn der Kunde ein Angebot des Anbieters in Textform annimmt.',
            'Ein kostenloser erster Entwurf ist unverbindlich und begründet keine Pflicht zur Beauftragung. Ohne Beauftragung darf der Kunde den Entwurf nicht verwenden.',
          ],
        },
        {
          h: '3. Leistungen',
          p: [
            'Der Umfang der Leistungen ergibt sich aus dem jeweiligen Angebot. Websites werden auf Grundlage vorhandener Vorlagen erstellt und an den Kunden angepasst. Produktbilder werden mit Hilfe von KI-Werkzeugen aus Material des Kunden erzeugt.',
            'Leistungen Dritter, etwa Domain, Hosting oder Lizenzen, sind nur enthalten, wenn das Angebot sie ausdrücklich nennt.',
          ],
        },
        {
          h: '4. Mitwirkung des Kunden',
          p: [
            'Der Kunde stellt die erforderlichen Inhalte wie Texte, Bilder, Logos und Produktfotos rechtzeitig bereit. Er versichert, dass er an diesem Material die nötigen Rechte hat und dass es keine Rechte Dritter verletzt, und stellt den Anbieter insoweit von Ansprüchen Dritter frei.',
            'Für die inhaltliche und rechtliche Richtigkeit der Website, insbesondere für Impressum, Datenschutzerklärung und Produktangaben, ist der Kunde verantwortlich.',
          ],
        },
        {
          h: '5. Korrekturen und Abnahme',
          p: [
            'Im Angebot ist festgelegt, wie viele Korrekturschleifen enthalten sind. Weitere Änderungen werden nach Aufwand berechnet.',
            'Der Kunde prüft die Leistung nach Fertigstellung und erklärt die Abnahme in Textform. Die Leistung gilt als abgenommen, wenn der Kunde sie nutzt oder innerhalb von 14 Tagen nach Bereitstellung keine wesentlichen Mängel rügt.',
          ],
        },
        {
          h: '6. Vergütung und Zahlung',
          p: [
            'Es gelten die Preise des Angebots zuzüglich der gesetzlichen Umsatzsteuer, soweit diese anfällt. Rechnungen sind innerhalb von 14 Tagen ohne Abzug zu zahlen. Der Anbieter kann bei Auftragserteilung eine angemessene Anzahlung verlangen.',
          ],
        },
        {
          h: '7. Nutzungsrechte',
          p: [
            'Mit vollständiger Zahlung erhält der Kunde das Recht, die für ihn erstellten Ergebnisse für seine eigenen geschäftlichen Zwecke zeitlich und räumlich unbeschränkt zu nutzen.',
            'An Vorlagen, Programmbibliotheken, Schriften und anderen Bestandteilen Dritter erhält der Kunde Rechte nur in dem Umfang, den die jeweiligen Lizenzbedingungen zulassen. Der Anbieter darf Vorlagen und allgemeine Gestaltungselemente auch für andere Kunden verwenden.',
          ],
        },
        {
          h: '8. Hinweis zu KI-erzeugten Bildern',
          p: [
            'Produktbilder werden mit KI-Werkzeugen erzeugt. Der Kunde prüft vor der Veröffentlichung, ob sein Produkt in Form, Farbe und Ausstattung zutreffend dargestellt ist. Für rein KI-erzeugte Inhalte kann ein urheberrechtlicher Schutz ausgeschlossen sein; der Anbieter übernimmt dafür keine Gewähr.',
          ],
        },
        {
          h: '9. Nennung als Referenz',
          p: ['Der Anbieter nennt den Kunden und die erstellten Arbeiten nur dann als Referenz, wenn der Kunde zugestimmt hat.'],
        },
        {
          h: '10. Gewährleistung',
          p: [
            'Mängel sind dem Anbieter unverzüglich in Textform anzuzeigen. Der Anbieter beseitigt Mängel zunächst durch Nachbesserung. Gewährleistungsansprüche verjähren in einem Jahr ab Abnahme, soweit kein Vorsatz oder grobe Fahrlässigkeit vorliegt.',
          ],
        },
        {
          h: '11. Haftung',
          p: [
            'Der Anbieter haftet unbeschränkt bei Vorsatz und grober Fahrlässigkeit sowie bei der Verletzung von Leben, Körper oder Gesundheit. Bei leicht fahrlässiger Verletzung wesentlicher Vertragspflichten ist die Haftung auf den vertragstypischen, vorhersehbaren Schaden begrenzt. Im Übrigen ist die Haftung ausgeschlossen.',
            'Der Anbieter haftet nicht für Ausfälle oder Störungen bei Diensten Dritter wie Hosting oder Domain-Anbietern.',
          ],
        },
        {
          h: '12. Schlussbestimmungen',
          p: [
            'Es gilt das Recht der Bundesrepublik Deutschland unter Ausschluss des UN-Kaufrechts. Ist der Kunde Kaufmann, juristische Person des öffentlichen Rechts oder öffentlich-rechtliches Sondervermögen, ist Gerichtsstand Berlin.',
            'Sollte eine Bestimmung dieser Bedingungen unwirksam sein, bleibt die Wirksamkeit der übrigen Bestimmungen unberührt.',
          ],
        },
      ]}
    />
  )
}
