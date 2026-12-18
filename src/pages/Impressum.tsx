import LegalLayout from '../components/LegalLayout'
import { site } from '../data/site'

export default function Impressum() {
  return (
    <LegalLayout title="Impressum">
      <h2>Angaben gemäß § 5 DDG</h2>
      <p>
        {site.name}
        <br />
        Inhaber: Stefan Lehner e.K.
        <br />
        {site.street}
        <br />
        {site.zip} {site.city}
      </p>
      <p className="border-l-2 border-rule pl-4 text-[0.875rem] leading-relaxed">
        Diese Website ist ein unabhängiges Gestaltungsprojekt und kein Angebot eines bestehenden Betriebs: Alle
        Firmenangaben, Namen, Adressen und Kontaktdaten auf dieser Seite sind erfunden.
      </p>

      <h2>Kontakt</h2>
      <p>
        Telefon: {site.phone}
        <br />
        E-Mail: <a href={`mailto:${site.email}`}>{site.email}</a>
      </p>

      <h2>Umsatzsteuer-Identifikationsnummer</h2>
      <p>Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz: DE 123 456 789</p>

      <h2>Redaktionell verantwortlich</h2>
      <p>
        Stefan Lehner
        <br />
        {site.street}, {site.zip} {site.city}
      </p>

      <h2>Verbraucherstreitbeilegung</h2>
      <p>
        Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer
        Verbraucherschlichtungsstelle teilzunehmen.
      </p>

      <h2>Haftung für Inhalte</h2>
      <p>
        Die Inhalte dieser Seiten wurden mit Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität
        der Inhalte können wir jedoch keine Gewähr übernehmen. Als Diensteanbieter sind wir gemäß § 7 Abs. 1 DDG für
        eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 DDG sind wir
        als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu
        überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen. Verpflichtungen
        zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon
        unberührt. Eine Haftung ist erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung möglich. Bei
        Bekanntwerden von Rechtsverletzungen entfernen wir diese Inhalte umgehend.
      </p>

      <h2>Haftung für Links</h2>
      <p>
        Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Für
        diese fremden Inhalte können wir keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets
        der jeweilige Anbieter oder Betreiber verantwortlich. Die verlinkten Seiten wurden zum Zeitpunkt der
        Verlinkung auf mögliche Rechtsverstöße überprüft; rechtswidrige Inhalte waren nicht erkennbar. Eine
        permanente inhaltliche Kontrolle ist ohne konkrete Anhaltspunkte einer Rechtsverletzung nicht zumutbar. Bei
        Bekanntwerden von Rechtsverletzungen entfernen wir solche Links umgehend.
      </p>

      <h2>Urheberrecht</h2>
      <p>
        Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen
        Urheberrecht. Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen
        des Urheberrechts bedürfen der schriftlichen Zustimmung des jeweiligen Autors oder Erstellers. Downloads und
        Kopien dieser Seite sind nur für den privaten, nicht kommerziellen Gebrauch gestattet. Soweit die Inhalte
        auf dieser Seite nicht vom Betreiber erstellt wurden, werden die Urheberrechte Dritter beachtet.
      </p>

      <h2 id="bildnachweise">Bildnachweise</h2>
      <p>
        Fotografien: Pexels (Pexels-Lizenz, kostenlose kommerzielle Nutzung ohne Namensnennung). Motive für
        Innenräume, Küche, Service und Gerichte stammen aus der Pexels-Bibliothek.
      </p>
      <p>
        Zwei Produktaufnahmen stammen von Wikimedia Commons und stehen unter freier Lizenz: „Obatzter-1.jpg“ und
        „Weißwurst-1.jpg“, jeweils CC BY-SA, Quellen und Urheber sind auf den Dateiseiten von Wikimedia Commons
        angegeben.
      </p>
      <p>
        Die Karte im Bereich Kontakt wird von OpenStreetMap geladen. Kartendaten: © OpenStreetMap-Mitwirkende,
        Lizenz ODbL.
      </p>
    </LegalLayout>
  )
}
