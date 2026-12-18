import LegalLayout from '../components/LegalLayout'
import { site } from '../data/site'

export default function Datenschutz() {
  return (
    <LegalLayout
      title="Datenschutzerklärung"
      intro="Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend der gesetzlichen Vorschriften (DSGVO, BDSG, TDDDG). Die folgenden Angaben geben Ihnen einen Überblick darüber, welche Daten beim Besuch dieser Website verarbeitet werden."
    >
      <h2>1. Verantwortlicher</h2>
      <p>
        Verantwortlich für die Datenverarbeitung auf dieser Website ist:
        <br />
        {site.name}, Inhaber Stefan Lehner e.K.
        <br />
        {site.street}, {site.zip} {site.city}
        <br />
        Telefon: {site.phone}
        <br />
        E-Mail: <a href={`mailto:${site.email}`}>{site.email}</a>
      </p>

      <h2>2. Hosting</h2>
      <p>
        Diese Website wird bei einem Dienstleister mit Serverstandort in Deutschland gehostet. Der Hoster
        verarbeitet in unserem Auftrag technische Zugriffsdaten, die beim Aufruf der Seiten anfallen. Mit dem
        Anbieter besteht ein Vertrag zur Auftragsverarbeitung nach Art. 28 DSGVO. Rechtsgrundlage der Verarbeitung
        ist unser berechtigtes Interesse an einer sicheren und stabilen Bereitstellung der Website nach Art. 6 Abs. 1
        lit. f DSGVO.
      </p>

      <h2>3. Server-Logfiles</h2>
      <p>
        Beim Aufruf dieser Website werden durch den Webserver automatisch Informationen erfasst und in Logfiles
        gespeichert:
      </p>
      <ul>
        <li>gekürzte IP-Adresse des anfragenden Geräts</li>
        <li>Datum und Uhrzeit des Zugriffs</li>
        <li>aufgerufene Seite und übertragene Datenmenge</li>
        <li>Referrer, also die zuvor besuchte Seite</li>
        <li>Browsertyp, Browserversion und Betriebssystem</li>
      </ul>
      <p>
        Die Daten dienen ausschließlich der technischen Bereitstellung, der Fehleranalyse und der Abwehr von
        Angriffen. Eine Zusammenführung mit anderen Datenquellen findet nicht statt. Rechtsgrundlage ist Art. 6 Abs.
        1 lit. f DSGVO. Die Logfiles werden nach sieben Tagen gelöscht, sofern sie nicht zur Aufklärung eines
        konkreten Sicherheitsvorfalls länger benötigt werden.
      </p>

      <h2>4. Kontaktaufnahme und Tischreservierung</h2>
      <p>
        Wenn Sie uns anrufen, eine E-Mail schreiben oder das Reservierungsformular nutzen, verarbeiten wir die von
        Ihnen angegebenen Daten: Name, Telefonnummer, optional E-Mail-Adresse, Datum, Uhrzeit, Personenzahl, Anlass
        und Ihre Nachricht. Diese Angaben verwenden wir ausschließlich, um Ihre Anfrage zu bearbeiten und die
        Reservierung zu bestätigen.
      </p>
      <p>
        Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, soweit die Verarbeitung der Durchführung des
        Reservierungsvertrags dient, im Übrigen Art. 6 Abs. 1 lit. f DSGVO auf Basis unseres Interesses an der
        Beantwortung Ihrer Anfrage. Eine Weitergabe an Dritte erfolgt nicht, außer an den Hoster im Rahmen der
        Auftragsverarbeitung. Wir löschen die Daten, sobald sie für den Zweck nicht mehr erforderlich sind und keine
        gesetzlichen Aufbewahrungsfristen entgegenstehen.
      </p>

      <h2>5. Cookies und Einwilligung</h2>
      <p>
        Diese Website verwendet technisch notwendige Speichertechniken. Dazu gehört ein Eintrag im lokalen Speicher
        Ihres Browsers, in dem wir Ihre Cookie-Auswahl festhalten. Diese Speicherung ist nach § 25 Abs. 2 Nr. 2
        TDDDG einwilligungsfrei, weil sie allein dem Zweck dient, die von Ihnen angeforderte Funktion bereitzustellen.
      </p>
      <p>
        Statistik und externe Inhalte laden wir ausschließlich nach Ihrer Einwilligung nach § 25 Abs. 1 TDDDG und
        Art. 6 Abs. 1 lit. a DSGVO. Sie können Ihre Einwilligung jederzeit über den Link „Cookie-Einstellungen“ im
        Seitenfuß mit Wirkung für die Zukunft widerrufen oder anpassen. Die Rechtmäßigkeit der bis zum Widerruf
        erfolgten Verarbeitung bleibt davon unberührt.
      </p>

      <h2>6. Reichweitenmessung</h2>
      <p>
        Wenn Sie der Kategorie „Statistik“ zugestimmt haben, erfassen wir anonym, welche Seiten aufgerufen werden,
        um die Website zu verbessern. Es werden keine Profile gebildet, keine Standortdaten erhoben und keine Daten
        an Dritte weitergegeben. Gespeichert werden lediglich ein technischer Zähler und ein Kennzeichen im lokalen
        Speicher Ihres Browsers. Ohne Einwilligung findet keine Messung statt.
      </p>

      <h2>7. Kartendienst OpenStreetMap</h2>
      <p>
        Im Bereich „Kontakt“ binden wir eine Karte der OpenStreetMap Foundation (St John’s Innovation Centre,
        Cowley Road, Cambridge, CB4 0WS, Vereinigtes Königreich) ein. Die Karte wird erst geladen, nachdem Sie der
        Kategorie „Externe Inhalte“ zugestimmt oder die Karte einmalig über die Schaltfläche „Karte laden“
        freigegeben haben.
      </p>
      <p>
        Beim Laden der Karte wird Ihre IP-Adresse an die Server der OpenStreetMap Foundation übertragen; dabei
        können auch Zugriffsdaten wie Browser und Uhrzeit anfallen. Rechtsgrundlage ist Ihre Einwilligung nach Art. 6
        Abs. 1 lit. a DSGVO. Weitere Informationen finden Sie in der Datenschutzerklärung von OpenStreetMap unter{' '}
        <a href="https://wiki.osmfoundation.org/wiki/Privacy_Policy" rel="noopener noreferrer" target="_blank">
          wiki.osmfoundation.org/wiki/Privacy_Policy
        </a>
        .
      </p>

      <h2>8. Schriftarten und technische Ressourcen</h2>
      <p>
        Die auf dieser Website verwendeten Schriftarten werden von unserem eigenen Server ausgeliefert. Es besteht
        keine Verbindung zu Google Fonts oder anderen Schriftdiensten, und es werden dabei keine Daten an Dritte
        übertragen.
      </p>

      <h2>9. Speicherdauer</h2>
      <p>
        Wir speichern personenbezogene Daten nur so lange, wie es für den jeweiligen Zweck erforderlich ist oder
        gesetzliche Aufbewahrungsfristen dies vorschreiben. Reservierungsanfragen löschen wir nach Ablauf der
        steuer- und handelsrechtlichen Fristen, sofern sie nicht der Vertragsdurchführung dienen.
      </p>

      <h2>10. Ihre Rechte</h2>
      <p>Sie haben uns gegenüber folgende Rechte hinsichtlich Ihrer personenbezogenen Daten:</p>
      <ul>
        <li>Recht auf Auskunft (Art. 15 DSGVO)</li>
        <li>Recht auf Berichtigung (Art. 16 DSGVO)</li>
        <li>Recht auf Löschung (Art. 17 DSGVO)</li>
        <li>Recht auf Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
        <li>Recht auf Datenübertragbarkeit (Art. 20 DSGVO)</li>
        <li>Recht auf Widerspruch gegen die Verarbeitung (Art. 21 DSGVO)</li>
        <li>Recht auf Widerruf einer erteilten Einwilligung (Art. 7 Abs. 3 DSGVO)</li>
      </ul>
      <p>
        Für die Ausübung Ihrer Rechte genügt eine Nachricht an{' '}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>

      <h2>11. Widerspruch gegen die Verarbeitung</h2>
      <p>
        Soweit wir Daten auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO verarbeiten, haben Sie das Recht, aus Gründen,
        die sich aus Ihrer besonderen Situation ergeben, Widerspruch gegen diese Verarbeitung einzulegen. Legen Sie
        Widerspruch ein, verarbeiten wir Ihre Daten nicht mehr, es sei denn, wir können zwingende schutzwürdige
        Gründe nachweisen, die Ihre Interessen überwiegen.
      </p>

      <h2>12. Beschwerderecht bei der Aufsichtsbehörde</h2>
      <p>
        Sie haben das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren. Zuständig für uns ist:
        <br />
        Bayerisches Landesamt für Datenschutzaufsicht (BayLDA)
        <br />
        Promenade 18, 91522 Ansbach
      </p>

      <h2>13. SSL- beziehungsweise TLS-Verschlüsselung</h2>
      <p>
        Diese Website nutzt aus Sicherheitsgründen eine SSL- beziehungsweise TLS-Verschlüsselung. Eine verschlüsselte
        Verbindung erkennen Sie daran, dass die Adresszeile des Browsers von „http://“ auf „https://“ wechselt und
        ein Schloss-Symbol angezeigt wird. Bei aktivierter Verschlüsselung können die Daten, die Sie an uns
        übermitteln, nicht von Dritten mitgelesen werden.
      </p>

      <h2>14. Änderungen dieser Datenschutzerklärung</h2>
      <p>
        Wir passen diese Erklärung an, wenn sich die Rechtslage oder die Verarbeitung auf dieser Website ändert. Es
        gilt jeweils die hier veröffentlichte Fassung.
      </p>
    </LegalLayout>
  )
}
