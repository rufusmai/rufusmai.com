import { EmailLink } from '@/components/site/EmailLink';
import { profile } from '@/content/profile';

/*
 * One privacy policy for every rufusmai service. The general part applies to
 * all of them; each service has an anchored section other sites can link to:
 * #rufusmai-com, #demo, #customer-portal, #pounce, #zeig-li and #stickerpulse.
 *
 * Service providers are named by category on purpose (Art. 13 (1) (e) GDPR
 * allows it). Their names go out on request (Art. 15) and to clients in the
 * separate customer notice.
 */

export function PrivacyDe() {
  return (
    <>
      <p>
        Diese Datenschutzerklärung gilt für rufusmai.com, alle Dienste unter
        Subdomains von rufusmai.com und den URL-Kürzer zeig.li. Der allgemeine
        Teil gilt für alle Dienste, darunter folgen die Besonderheiten der
        einzelnen Dienste: <a href="#rufusmai-com">rufusmai.com</a>,{' '}
        <a href="#demo">demo.rufusmai.com</a>,{' '}
        <a href="#customer-portal">customer.rufusmai.com</a>,{' '}
        <a href="#pounce">pounce.rufusmai.com</a>,{' '}
        <a href="#zeig-li">zeig.li</a> und{' '}
        <a href="#stickerpulse">stickerpulse.app</a>.
      </p>

      <h2>1. Verantwortlicher</h2>
      <p>
        {profile.name}
        <br />
        Oberstraße 14a
        <br />
        20144 Hamburg
        <br />
        E-Mail: <EmailLink />
      </p>

      <h2>2. Ihre Rechte</h2>
      <p>
        Sie haben jederzeit das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung
        (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18)
        und Datenübertragbarkeit (Art. 20). Eine formlose E-Mail an{' '}
        <EmailLink /> genügt.
      </p>
      <h3>Widerspruchsrecht</h3>
      <p>
        <strong>
          Soweit ich Daten auf Grundlage berechtigter Interessen verarbeite
          (Art. 6 Abs. 1 lit. f DSGVO), können Sie aus Gründen, die sich aus
          Ihrer besonderen Situation ergeben, jederzeit widersprechen (Art. 21
          DSGVO).
        </strong>{' '}
        Ich verarbeite die Daten dann nicht mehr, es sei denn, ich kann
        zwingende schutzwürdige Gründe nachweisen oder die Verarbeitung dient
        der Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen.
      </p>
      <h3>Beschwerderecht</h3>
      <p>
        Sie können sich bei einer Datenschutz-Aufsichtsbehörde beschweren (Art.
        77 DSGVO), etwa bei der für mich zuständigen Behörde: dem{' '}
        <a href="https://datenschutz-hamburg.de">
          Hamburgischen Beauftragten für Datenschutz und Informationsfreiheit
        </a>
        , Ludwig-Erhard-Straße 22, 20459 Hamburg.
      </p>

      <h2>3. Hosting und Server-Logfiles</h2>
      <p>
        Die Dienste unter rufusmai.com laufen bei einem Hosting-Dienstleister
        mit Sitz in den USA. Beim Aufruf einer Seite verarbeitet er technisch
        notwendige Daten: IP-Adresse, Datum und Uhrzeit, aufgerufene Adresse,
        Referrer sowie Browser und Betriebssystem. Rechtsgrundlage ist mein
        berechtigtes Interesse an einem sicheren und stabilen Betrieb (Art. 6
        Abs. 1 lit. f DSGVO). Die Logfiles werden spätestens nach einem Tag
        automatisch gelöscht. zeig.li läuft bei einem anderen Anbieter, siehe{' '}
        <a href="#zeig-li">Abschnitt 9</a>.
      </p>

      <h2>4. Kontakt per E-Mail</h2>
      <p>
        Wenn Sie mir schreiben, verarbeite ich Ihre Angaben, um Ihre Anfrage zu
        beantworten (Art. 6 Abs. 1 lit. b DSGVO bei vorvertraglichen Anfragen,
        sonst lit. f). Mein Postfach liegt bei einem E-Mail-Provider mit
        Rechenzentren in der EU. Ihre Angaben sind freiwillig, ohne eine
        Kontaktmöglichkeit kann ich Ihnen aber nicht antworten. Ich lösche die
        Daten, sobald die Anfrage erledigt ist und keine gesetzlichen
        Aufbewahrungspflichten bestehen.
      </p>

      <h2 id="rufusmai-com">5. rufusmai.com</h2>
      <h3>Cookies</h3>
      <p>
        rufusmai.com setzt keine Tracking-Cookies. Wenn Sie die Sprache
        wechseln, wird Ihre Wahl im Cookie <code>NEXT_LOCALE</code> gespeichert
        (§ 25 Abs. 2 Nr. 2 TDDDG).
      </p>
      <h3>Reichweitenmessung mit Umami</h3>
      <p>
        Für anonyme Besuchsstatistiken nutze ich eine selbst betriebene Instanz
        von Umami, die beim oben genannten Hosting-Dienstleister läuft und über
        rufusmai.com ausgeliefert wird. Umami setzt keine Cookies und speichert
        keine IP-Adressen. Erfasst werden nur zusammengefasste Angaben wie
        aufgerufene Seiten, Referrer, Browser, Betriebssystem, Gerätetyp und
        Land. Rechtsgrundlage ist mein berechtigtes Interesse an der
        Verbesserung des Angebots (Art. 6 Abs. 1 lit. f DSGVO).
      </p>
      <h3>Kontaktformular</h3>
      <p>
        Über das Kontaktformular übermitteln Sie Name, E-Mail-Adresse, optional
        Ihr Unternehmen sowie Ihre Nachricht. Ich nutze die Daten ausschließlich
        zur Bearbeitung Ihrer Anfrage (Art. 6 Abs. 1 lit. b bzw. f DSGVO). Die
        Nachricht stellt mir ein E-Mail-Versanddienstleister zu. Ohne Name,
        E-Mail-Adresse und Nachricht lässt sich das Formular nicht absenden; Sie
        können mir stattdessen auch direkt schreiben. Die Daten werden gelöscht,
        sobald Ihre Anfrage erledigt ist und keine Aufbewahrungspflichten
        entgegenstehen.
      </p>
      <h3>Schutz vor Spam</h3>
      <p>
        Zum Schutz des Formulars vor automatisierten Anfragen nutze ich die
        Bot-Erkennung des Hosting-Dienstleisters. Beim Absenden werden
        technische Merkmale Ihres Browsers geprüft, um Bots von Menschen zu
        unterscheiden. Rechtsgrundlage ist mein berechtigtes Interesse an einem
        missbrauchsfreien Kontaktweg (Art. 6 Abs. 1 lit. f DSGVO).
      </p>

      <h2 id="demo">6. demo.rufusmai.com</h2>
      <p>
        Unter demo.rufusmai.com zeige ich statische Momentaufnahmen von
        Kundenprojekten. Formulare, Newsletter und Tracking sind dort
        deaktiviert. Es gelten die Angaben zu Hosting und Server-Logfiles.
      </p>

      <h2 id="customer-portal">7. customer.rufusmai.com</h2>
      <p>
        Das Kundenportal steht nur ausgewählten Kundinnen und Kunden offen. Sie
        erhalten mit dem Vertrag gesonderte Datenschutzhinweise. Für die
        öffentliche Anmeldeseite gelten die Angaben zu Hosting und
        Server-Logfiles.
      </p>

      <h2 id="pounce">8. pounce.rufusmai.com</h2>
      <p>
        Pounce durchsucht Kleinanzeigen-Plattformen nach Ihren Suchaufträgen und
        benachrichtigt Sie über passende Angebote. Die Nutzung ist nur auf
        Einladung möglich. Verarbeitet werden:
      </p>
      <ul>
        <li>
          Konto: E-Mail-Adresse, Name und Anmeldesitzungen (technisch notwendige
          Cookies)
        </li>
        <li>
          Suchaufträge: Suchbegriffe, Preisrahmen, Umkreis und Abholort für die
          Berechnung der Fahrzeit
        </li>
        <li>Gefundene Anzeigen und deren Bewertung</li>
        <li>
          Benachrichtigungskanäle: Telegram-Chat, WhatsApp-Nummer oder
          E-Mail-Adresse
        </li>
        <li>
          Optional: die Sitzungsdaten Ihres Kleinanzeigen-Kontos, damit Pounce
          in Ihrem Auftrag Verkäufer anschreiben kann. Sie werden verschlüsselt
          gespeichert.
        </li>
      </ul>
      <p>
        Rechtsgrundlage ist die Bereitstellung des Dienstes (Art. 6 Abs. 1 lit.
        b DSGVO). Konto, Suchaufträge und ein Benachrichtigungskanal sind dafür
        erforderlich, die Sitzungsdaten Ihres Kleinanzeigen-Kontos sind
        freiwillig. Wenn Sie Ihr Konto löschen oder mich darum bitten, werden
        Ihre Daten sofort gelöscht. In den nächtlichen Backups bleiben sie bis
        zu 14 Tage erhalten.
      </p>
      <p>Eingesetzte Dienstleister:</p>
      <ul>
        <li>
          Hosting: der oben genannte Hosting-Dienstleister (Rechenzentrum in
          Frankfurt) und ein eigener virtueller Server bei einem
          Hosting-Anbieter in Deutschland (Rechenzentrum in Frankfurt) für den
          Such-Dienst und die Datenbank
        </li>

        <li>
          Bewertung der Anzeigen: ein KI-Dienstleister mit Sitz in der EU. Er
          erhält den Inhalt der Anzeigen und Ihre Suchkriterien, aber keine
          Kontodaten.
        </li>
        <li>
          Ortssuche: der Geokodierungsdienst einer gemeinnützigen Stiftung im
          Vereinigten Königreich, der nur den eingegebenen Ort erhält
        </li>
        <li>
          Benachrichtigungen: Telegram oder WhatsApp, je nach Ihrer Wahl, sowie
          ein E-Mail-Versanddienstleister
        </li>
      </ul>
      <p>
        Für anonyme Besuchsstatistiken nutzt Pounce dieselbe Umami-Instanz wie
        rufusmai.com, siehe <a href="#rufusmai-com">Abschnitt 5</a>.
        Einladungscodes und Links zum Zurücksetzen des Passworts werden vorher
        aus den erfassten Adressen entfernt.
      </p>

      <h2 id="zeig-li">9. zeig.li</h2>
      <p>
        zeig.li ist ein kostenloser URL-Kürzer. Website, Serverfunktionen und
        Datenbank laufen bei einem Cloud-Anbieter mit Sitz und Rechenzentrum in
        den USA.
      </p>
      <h3>Server-Logfiles</h3>
      <p>
        Beim Aufruf der Website und beim Öffnen eines Kurzlinks verarbeitet der
        Cloud-Anbieter IP-Adresse, Datum und Uhrzeit, aufgerufene Adresse,
        Referrer sowie Browser und Betriebssystem. Rechtsgrundlage ist mein
        berechtigtes Interesse an einem sicheren und stabilen Betrieb (Art. 6
        Abs. 1 lit. f DSGVO). Die Logfiles werden nach 30 Tagen automatisch
        gelöscht.
      </p>
      <h3>Kurzlinks erstellen</h3>
      <p>
        Wenn Sie einen Link kürzen, meldet zeig.li Ihren Browser ohne Namen oder
        E-Mail-Adresse an: Es entsteht eine zufällige Kennung, die in Ihrem
        Browser gespeichert wird (§ 25 Abs. 2 Nr. 2 TDDDG). Zu jedem Link
        speichere ich:
      </p>
      <ul>
        <li>die Ziel-Adresse und den Kurzlink</li>
        <li>
          Ihre Kennung, damit nur Sie die Aufrufzahlen Ihrer Links sehen können
        </li>
        <li>
          den Zeitpunkt der Erstellung und, falls gewählt, das Ablaufdatum
        </li>
        <li>falls gewählt, das Passwort, nur als Hashwert</li>
        <li>die Zahl der Aufrufe</li>
      </ul>
      <p>
        Über Personen, die einen Kurzlink öffnen, speichere ich außer den
        Server-Logfiles nichts. Das Passwort eines geschützten Links wird nur
        geprüft, nicht gespeichert. Rechtsgrundlage ist die Bereitstellung des
        Dienstes (Art. 6 Abs. 1 lit. b DSGVO). Links mit Ablaufdatum werden
        danach gelöscht, alle anderen bleiben bestehen, bis Sie mich um die
        Löschung bitten. Links zu schädlichen oder gesperrten Zielen lösche ich.
      </p>
      <h3>Schutz vor Missbrauch</h3>
      <p>
        Damit niemand massenhaft Links erzeugt oder über zeig.li Phishing und
        Schadsoftware verbreitet, setze ich drei Maßnahmen ein:
      </p>
      <ul>
        <li>
          Bot-Erkennung: Erst wenn Sie eine Adresse in das Eingabefeld eingeben,
          lädt die Bot-Erkennung des Cloud-Anbieters, beim bloßen Aufruf der
          Seite nicht. Sie wertet technische Merkmale Ihres Browsers und Ihre
          Interaktion mit der Seite aus und nutzt dafür Cookies und den
          Browserspeicher. Jeder neue Link setzt eine bestandene Prüfung voraus.
        </li>
        <li>
          Tageslimit: Aus Ihrer IP-Adresse (bei IPv6 dem /64-Netz) und dem Datum
          bilde ich einen Hashwert, um zu zählen, wie viele Links von dort an
          einem Tag entstehen. Die IP-Adresse selbst speichere ich dabei nicht,
          der Hashwert wird am Folgetag gelöscht.
        </li>
        <li>
          Prüfung des Ziels: Beim Erstellen und vor jeder Weiterleitung gleicht
          ein Dienst des Cloud-Anbieters die Ziel-Adresse mit Listen bekannter
          Phishing- und Schadsoftware-Seiten ab. Er erhält nur die Ziel-Adresse.
        </li>
      </ul>
      <p>
        Rechtsgrundlage ist mein berechtigtes Interesse, den Dienst und seine
        Nutzerinnen und Nutzer vor Missbrauch zu schützen (Art. 6 Abs. 1 lit. f
        DSGVO). Der Zugriff der Bot-Erkennung auf Ihren Browser ist dafür
        unbedingt erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG).
      </p>
      <h3>Reichweitenmessung</h3>
      <p>
        zeig.li nutzt dieselbe Umami-Instanz wie rufusmai.com, siehe{' '}
        <a href="#rufusmai-com">Abschnitt 5</a>.
      </p>

      <h2 id="stickerpulse">10. stickerpulse.app</h2>
      <p>
        StickerPulse wandelt Sticker, die man dem TikTok-Konto @stickerpulseapp
        per Nachricht schickt, in Dateien für WhatsApp und andere Messenger um.
        Wer möchte, teilt seinen Sticker anschließend in einer öffentlichen
        Galerie, aus der andere ihn herunterladen können. Für die Website gelten
        die Angaben zu Hosting und Server-Logfiles in Abschnitt 3.
      </p>
      <h3>Besuch der Website</h3>
      <p>
        Für anonyme Besuchsstatistiken nutzt StickerPulse dieselbe Umami-Instanz
        wie rufusmai.com, siehe <a href="#rufusmai-com">Abschnitt 5</a>. Die
        Kennung in Links zu einzelnen Stickern und Links zum Zurücksetzen des
        Passworts werden vorher aus den erfassten Adressen entfernt, Seiten von
        Paketen ohne deren Namen erfasst. Cookies setzt StickerPulse nur, wenn
        Sie sich anmelden (siehe unten) oder die Sprache wechseln: Dann wird
        Ihre Wahl im Cookie <code>NEXT_LOCALE</code> gespeichert (§ 25 Abs. 2
        Nr. 2 TDDDG). Welche Sticker Sie auswählen, speichert nur Ihr Browser in
        seinem lokalen Speicher, damit die Auswahl beim Neuladen erhalten bleibt
        (§ 25 Abs. 2 Nr. 2 TDDDG). Übertragen wird sie nur, wenn Sie sie als
        Paket speichern (siehe „Eigene Pakete“); die Dateien zum Herunterladen
        entstehen in Ihrem Browser. Die Sticker-Dateien liefert der Speicher-
        und Auslieferungsdienst eines Cloud-Anbieters mit Sitz in den USA aus
        (Speicherort Frankfurt, Auslieferung über ein weltweites Servernetz). Er
        verarbeitet dabei Ihre IP-Adresse und die technischen Angaben aus
        Abschnitt 3, Zugriffsprotokolle sind dort abgeschaltet. Rechtsgrundlage
        ist mein berechtigtes Interesse an einer schnellen Auslieferung (Art. 6
        Abs. 1 lit. f DSGVO).
      </p>
      <h3>Sticker per Nachricht</h3>
      <p>
        Wenn Sie @stickerpulseapp auf TikTok einen Sticker schicken oder einen
        Kommentar mit Sticker teilen, liest ein automatisierter Dienst das
        Postfach des Kontos in einem angemeldeten Browser auf meinem Server. Aus
        geteilten Stickern und Kommentaren übernehme ich die Bilddatei, die
        Kennungen von Sticker, Video und Kommentar und die Zahl der Likes. Damit
        dieselbe Nachricht nur einmal verarbeitet wird und ich Ihre Sticker
        Ihrem Konto zuordnen kann, speichere ich außerdem einen mit einem
        geheimen Schlüssel gebildeten Hashwert der Unterhaltung. Ihren
        Benutzernamen und Ihre Nutzerkennung speichere ich nur, wenn die
        Unterhaltung mit einem Konto verknüpft ist (siehe „Mit TikTok
        anmelden“); Nachrichten- und Kommentartexte sowie andere Nachrichten
        speichere ich nie, Nachrichtentexte durchsucht der Dienst nur nach einem
        Verknüpfungscode (siehe unten). Ist mit der Unterhaltung noch kein Konto
        verknüpft, schickt Ihnen der Dienst einmal eine kurze Nachricht, wie Sie
        an Ihre Sticker kommen; dass er sie geschickt hat, speichere ich zum
        selben Hashwert, damit Sie sie nur einmal bekommen. Der fertige Sticker
        liegt unter einer zufälligen Adresse, die nirgends verlinkt ist und von
        Suchmaschinen nicht aufgenommen wird. Rechtsgrundlage ist die
        Bereitstellung des von Ihnen angefragten Dienstes (Art. 6 Abs. 1 lit. b
        DSGVO). Unter „Meine Sticker“ können Sie einzelne Sticker oder Ihr
        ganzes Konto selbst löschen, auf Wunsch übernehme ich das. Die Nachricht
        bleibt dabei in Ihrer Unterhaltung mit @stickerpulseapp, und der Dienst
        liest sie beim nächsten Abruf wieder. Damit ein gelöschter Sticker nicht
        zurückkommt, behalte ich deshalb von jedem gelöschten Sticker einen
        Hashwert aus dem Hashwert der Unterhaltung und der Kennung des Stickers
        oder Kommentars, aus dem sich weder der Sticker noch Ihr TikTok-Konto
        ablesen lässt; schicken Sie denselben Sticker noch einmal, verarbeite
        ich ihn nicht. Rechtsgrundlage ist mein berechtigtes Interesse, Ihre
        Löschung dauerhaft umzusetzen (Art. 6 Abs. 1 lit. f DSGVO). Die
        Nachrichten selbst verarbeitet TikTok in eigener Verantwortung.
      </p>
      <h3>Konto</h3>
      <p>
        Um Ihre Sticker unter „Meine Sticker“ zu sehen, sie in der Galerie zu
        teilen oder Sticker als Pakete zu speichern, brauchen Sie ein Konto. Es
        entsteht mit Ihrem TikTok-Konto (siehe unten); E-Mail-Adresse und
        Passwort oder Ihr Google-Konto (siehe „Mit Google anmelden“) können Sie
        danach hinzufügen, um sich auch ohne TikTok anzumelden. Ältere Konten
        wurden zum Teil mit E-Mail-Adresse und Passwort angelegt. Ich speichere
        die E-Mail-Adresse, wenn Sie eine angeben, ob sie bestätigt ist, das
        Passwort nur als Hashwert sowie die Zeitpunkte, zu denen das Konto
        angelegt und geändert wurde. An die Adresse schicke ich nur einen Link
        zum Bestätigen (auch wenn Sie sie später hinzufügen) und, wenn Sie es
        anfordern, einen Link für ein neues Passwort; dafür nutze ich den
        E-Mail-Versanddienst des genannten Cloud-Anbieters (Rechenzentrum in
        Frankfurt). Angemeldet hält Sie ein technisch notwendiges Cookie für bis
        zu 90 Tage (§ 25 Abs. 2 Nr. 2 TDDDG); zur Sitzung speichere ich weder
        IP-Adresse noch Browserkennung. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b
        DSGVO. Damit niemand Passwörter durchprobiert, zähle ich Anmeldeversuche
        je IP-Adresse, aber nur als mit einem geheimen Schlüssel gebildeten
        Hashwert, den ich nach einem Tag lösche (Art. 6 Abs. 1 lit. f DSGVO,
        mein berechtigtes Interesse an sicheren Konten). Beim Anmelden, Anzeigen
        eines Anmelde-Codes, Anfordern eines Links und Hinzufügen einer
        E-Mail-Adresse prüft außerdem der Bot-Schutz des Hosting-Dienstleisters
        aus Abschnitt 3, ob die Anfrage aus einem echten Browser kommt: Ein
        Skript auf der Seite wertet technische Merkmale Ihres Browsers und
        Geräts aus und schickt das Ergebnis mit der Anfrage mit, der
        Dienstleister bewertet es. Ich erfahre nur, ob die Anfrage als
        automatisiert gilt, und speichere das nicht. Rechtsgrundlage ist mein
        berechtigtes Interesse, das massenhafte Anlegen von Konten und den
        Missbrauch des Mailversands zu verhindern (Art. 6 Abs. 1 lit. f DSGVO);
        das Auslesen der Browsermerkmale ist dafür unbedingt erforderlich (§ 25
        Abs. 2 Nr. 2 TDDDG).
      </p>
      <h3>Mit TikTok anmelden und TikTok-Konto verknüpfen</h3>
      <p>
        Angemeldet wird mit TikTok: Die Anmeldeseite zeigt Ihnen einen Code, den
        Sie @stickerpulseapp auf TikTok schicken. Der Dienst aus dem Abschnitt
        „Sticker per Nachricht“ erkennt den Code in Ihrer Nachricht und meldet
        der Website nur den Code, die Unterhaltung und die Nutzerkennung des
        Absenders, den übrigen Text speichere ich nicht. Zu Ihrem Konto
        speichere ich dann den Hashwert der Unterhaltung und den Zeitpunkt der
        Verknüpfung; so erscheinen Ihre Sticker in Ihrem Konto. Außerdem
        speichere ich zu Ihrem Konto die Nutzerkennung (eine Nummer) und den
        Benutzernamen Ihres TikTok-Kontos, wie das Postfach von @stickerpulseapp
        sie anzeigt; den Benutzernamen frische ich höchstens einmal am Tag auf,
        wenn Sie etwas schicken. Beides sehe nur ich im Verwaltungsbereich von
        StickerPulse, öffentlich steht es nirgends. Ich brauche es, um Konten
        bei Meldungen, Missbrauch und Supportanfragen dem richtigen TikTok-Konto
        zuzuordnen und um zu verstehen, wie der Dienst genutzt wird.
        Rechtsgrundlage ist mein berechtigtes Interesse an einem sicheren und
        funktionierenden Dienst (Art. 6 Abs. 1 lit. f DSGVO). Über Ihr
        TikTok-Konto speichere ich sonst nichts, insbesondere weder Anzeigenamen
        noch Profilbild. Benutzte Codes bewahre ich 30 Tage auf, damit eine alte
        Nachricht keinen neuen Code trifft. Damit ein Anmelde-Code nur den
        Browser anmeldet, der ihn angezeigt hat, speichert Ihr Browser dafür
        eine Zufallszahl für bis zu eine Stunde in einem technisch notwendigen
        Cookie (§ 25 Abs. 2 Nr. 2 TDDDG); ich speichere davon nur einen
        Hashwert, zusammen mit dem Code und dem Zeitpunkt, zu dem die Seite
        zuletzt nachgefragt hat. Kommt der Code an, sind Sie angemeldet. Gehört
        die Unterhaltung noch zu keinem Konto, lege ich eines ohne
        E-Mail-Adresse an, das nur aus der Verknüpfung besteht. Ältere Konten
        mit E-Mail-Adresse verknüpfen ihr TikTok-Konto einmal auf dieselbe Weise
        mit einem Code. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO. Unter
        „Meine Sticker“ können Sie sich abmelden oder Ihr Konto löschen. Dabei
        lösche ich auch Ihre Pakete, die Verknüpfung samt TikTok-Nutzerkennung
        und -Benutzername und alle Sticker aus Ihrer Unterhaltung und nehme sie
        aus der Galerie.
      </p>
      <h3>Mit Google anmelden</h3>
      <p>
        Unter „Meine Sticker“ können Sie Ihr Google-Konto mit Ihrem Konto
        verbinden, um sich danach auch mit Google anzumelden. Ein neues Konto
        lässt sich mit Google nicht anlegen. Tippen Sie auf „Google verbinden“
        oder „Mit Google anmelden“, leite ich Sie zu Google weiter, wo Sie sich
        anmelden und zustimmen. Google übermittelt mir dann die Kennung Ihres
        Google-Kontos (eine Nummer) und Ihre E-Mail-Adresse bei Google; Namen
        und Profilbild frage ich nicht an. Zu Ihrem Konto speichere ich nur die
        Kennung und wann Sie Google verbunden haben. Die E-Mail-Adresse nutze
        ich nur beim Anmelden und speichere sie nicht: Hat ein Konto dieselbe,
        bereits bestätigte Adresse, verbinde ich Google beim ersten Anmelden
        damit. Gehört die Kennung zu keinem Konto, speichere ich nichts.
        Zugangsschlüssel von Google (Tokens) bewahre ich nicht auf, ich rufe
        also nie Daten bei Google für Sie ab. Rechtsgrundlage ist Art. 6 Abs. 1
        lit. b DSGVO. Unter „Meine Sticker“ können Sie Google jederzeit wieder
        trennen; mit Ihrem Konto lösche ich auch die Verbindung. Die Anmeldung
        bei Google selbst verarbeitet Google Ireland Limited, Gordon House,
        Barrow Street, Dublin 4, Irland, in eigener Verantwortung; dabei können
        Daten an Google LLC in den USA gehen, die nach dem EU-US Data Privacy
        Framework zertifiziert ist. Näheres steht in der{' '}
        <a href="https://policies.google.com/privacy?hl=de">
          Datenschutzerklärung von Google
        </a>
        .
      </p>
      <h3>Teilen in der Galerie</h3>
      <p>
        In die Galerie kommt ein Sticker nur, wenn Sie es so entscheiden:
        angemeldet für einen einzelnen Sticker oder mit der Einstellung „Neue
        Sticker automatisch in der Galerie teilen“. Sie ist voreingestellt und
        gilt zusammen mit den Regeln von StickerPulse, sobald Sie den Code
        schicken, der Ihr Konto anlegt oder Ihr TikTok-Konto verknüpft (darauf
        weist die Seite direkt am Code hin); unter „Meine Sticker“ können Sie
        sie jederzeit abschalten. Gespeichert werden dazu diese Einstellung,
        wann Sie die Regeln bestätigt haben und wann ein Sticker geteilt wurde;
        in der Galerie steht nicht, wer einen Sticker geteilt hat. Seine
        Position unter „Beliebt“ bestimmt zuerst die Zahl der Markierungen mit
        „Gefällt mir“ (siehe unten), bei gleich vielen, wie oft und wie kürzlich
        er geteilt wurde. Unter „Meine Sticker“ können Sie ihn jederzeit wieder
        herausnehmen. Rechtsgrundlage ist auch hier Ihre Anfrage (Art. 6 Abs. 1
        lit. b DSGVO). Ein Sticker kann trotzdem eine Person zeigen. Zeigt er
        Sie oder widersprechen Sie seiner Veröffentlichung, entferne ich ihn:
        Halten Sie ihn in der Galerie gedrückt (am Computer: Rechtsklick) und
        tippen Sie auf „Melden“, oder schreiben Sie mir an <EmailLink />.
      </p>
      <h3>Stichwörter und Suche</h3>
      <p>
        Angemeldet können Sie Ihren Stickern ein kurzes Stichwort geben
        (höchstens 40 Zeichen). Ich speichere es mit dem Sticker in der
        Datenbank. Solange Sie den Sticker nicht teilen, sehen nur Sie es.
        Teilen Sie ihn, steht das Stichwort in der Galerie beim Sticker und
        lässt sich über die Suche der Galerie finden; dass es von Ihnen stammt,
        steht dort nicht. Nehmen Sie den Sticker aus der Galerie, ist auch das
        Stichwort nicht mehr öffentlich. Löschen Sie Ihr Konto, lösche ich es
        mit den Stickern. Nach den Regeln von StickerPulse nennen Stichwörter
        keine Privatpersonen und enthalten keine @-Konten, Kontaktdaten oder
        Links; verstößt eines dagegen, lösche ich es nach einer Meldung.
        Rechtsgrundlage ist wie beim Teilen Ihre Anfrage (Art. 6 Abs. 1 lit. b
        DSGVO).
      </p>
      <p>
        StickerPulse gibt es auf Deutsch und auf Englisch, und die Galerie zeigt
        Stichwörter in der Sprache der Seite. Deshalb schicke ich ein Stichwort,
        das Sie eingeben, an den KI-Dienstleister aus dem Abschnitt
        „Stichwort-Vorschläge per KI“, der es in die jeweils andere Sprache
        übersetzt. Er erhält nur den Text des Stichworts, nicht, von wem es
        stammt. Die Übersetzung speichere ich mit dem Stichwort, öffentlich wird
        sie wie das Stichwort erst, wenn Sie den Sticker teilen, und ich lösche
        sie mit ihm. Rechtsgrundlage ist mein berechtigtes Interesse, die
        Galerie in beiden Sprachen anzubieten (Art. 6 Abs. 1 lit. f DSGVO).
      </p>
      <p>
        Die Suche durchsucht nur die Stichwörter geteilter Sticker in beiden
        Sprachen und die Vorschläge dazu (siehe unten). Ihre Suchbegriffe stehen
        in der Adresse der Seite und damit in den Server-Logfiles aus Abschnitt
        3. Damit dieselbe Suche schneller geht, speichert der
        Hosting-Dienstleister Suchbegriffe und Ergebnis bis zu sechs Stunden
        zwischen, ohne Bezug zu der Person, die gesucht hat (Art. 6 Abs. 1 lit.
        f DSGVO). Darüber hinaus speichere ich Suchbegriffe nicht.
      </p>
      <h3>Stichwort-Vorschläge per KI</h3>
      <p>
        Damit sich Sticker in der Galerie finden lassen und Sie ein Stichwort
        mit einem Tipp übernehmen können, schicke ich jeden neuen Sticker einmal
        an einen KI-Dienstleister, auch wenn Sie ihn nicht teilen; Sticker, die
        schon vorher eingegangen sind, kann ich nachträglich schicken. Der
        Dienstleister erhält nur das Bild, bei animierten Stickern drei
        Einzelbilder daraus, aber keine Kontodaten, keine TikTok-Kennungen oder
        Namen und keine Nachrichtentexte. Er antwortet mit einem
        Stichwort-Vorschlag auf Deutsch und auf Englisch und ein paar
        Suchwörtern, die ich beim Sticker in der Datenbank speichere. Den
        Vorschlag sieht nur, wer den Sticker geschickt hat; sein Stichwort wird
        er erst, wenn er ihn übernimmt. Vorschlag und Suchwörter zeigt die
        Galerie nirgends an, ihre Suche findet geteilte Sticker aber auch
        darüber.
      </p>
      <p>
        Zeigt ein Sticker einen Menschen, soll das Modell nur beschreiben, was
        zu sehen ist, etwa „Mann lacht“: Es ist angewiesen, niemanden am Gesicht
        zu erkennen und keine Namen echter Personen zu nennen. Ich nutze es
        nicht, um Personen zu identifizieren. Nach seinen Bedingungen verwendet
        der Dienstleister die Bilder und Stichwörter nicht zum Training seiner
        Modelle; er bewahrt die Anfragen bis zu 30 Tage auf, um Missbrauch zu
        erkennen, und löscht sie dann, soweit er sie nicht gesetzlich länger
        aufbewahren muss. Rechtsgrundlage ist mein berechtigtes Interesse, die
        Sticker auffindbar zu machen und Ihnen passende Stichwörter
        vorzuschlagen (Art. 6 Abs. 1 lit. f DSGVO). Vorschlag und Suchwörter
        gehören zum Sticker, nicht zu Ihrem Konto. Nach einer Meldung oder auf
        Ihren Wunsch lösche ich sie.
      </p>
      <h3>Eigene Pakete</h3>
      <p>
        Angemeldet können Sie ausgewählte Sticker als Paket speichern, um sie
        später wieder herunterzuladen. Zu Ihrem Konto speichere ich den Namen,
        den Sie dem Paket geben (höchstens 60 Zeichen), welche Sticker in
        welcher Reihenfolge darin liegen und wann Sie das Paket angelegt und
        geändert haben. Ihre Pakete sehen nur Sie, bis Sie eines öffentlich
        machen (siehe unten); an der Galerie ändern sie nichts. Ein Sticker
        erscheint in Ihrem Paket nur, solange er in der Galerie geteilt ist oder
        von Ihnen selbst stammt. Unter „Meine Pakete“ können Sie Sticker aus
        einem Paket nehmen und Pakete jederzeit löschen; löschen Sie Ihr Konto,
        lösche ich alle Ihre Pakete. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b
        DSGVO.
      </p>
      <h3>Öffentliche Pakete</h3>
      <p>
        Ein eigenes Paket wird öffentlich nur, wenn Sie es so entscheiden und
        bestätigen. Dazu speichere ich, seit wann es öffentlich ist. Andere
        sehen es dann unter „Pakete“ und auf seiner eigenen Seite mit seinem
        Namen, der Zahl der Sticker und der Markierungen mit „Gefällt mir“ und
        können es herunterladen. Sie sehen darin nur Sticker, die in der Galerie
        geteilt sind, mit deren Stichwörtern aus der Galerie; Sticker, die Sie
        nicht geteilt haben, und Ihre privaten Stichwörter bleiben verborgen.
        Dass das Paket von Ihnen stammt, steht nirgends. Die Liste der
        öffentlichen Pakete unter „Pakete“ können Suchmaschinen aufnehmen, die
        Seiten einzelner Pakete nicht. Nach den Regeln von StickerPulse nennt
        der Name eines öffentlichen Pakets keine Privatpersonen und enthält
        keine @-Konten, Kontaktdaten oder Links. Verstößt ein Paket dagegen,
        blende ich es nach einer Meldung aus („Melden“ in seinem Menü unter
        „Pakete“, „Paket melden“ auf seiner Seite oder an <EmailLink />
        ): Es ist dann nicht mehr öffentlich, bleibt aber in Ihrem Konto. Unter
        „Meine Pakete“ können Sie ein Paket jederzeit wieder privat machen.
        Rechtsgrundlage ist Ihre Anfrage (Art. 6 Abs. 1 lit. b DSGVO).
      </p>
      <h3>„Gefällt mir“</h3>
      <p>
        Angemeldet können Sie Sticker in der Galerie und öffentliche Pakete mit
        „Gefällt mir“ markieren. Zu Ihrem Konto speichere ich, welche Sticker
        und Pakete Sie markiert haben und wann. Andere sehen nur, wie oft ein
        Sticker oder Paket insgesamt markiert wurde, nicht von wem; das gilt
        auch für den Besitzer eines Pakets. Unter „Beliebt“ stehen Sticker und
        Pakete mit den meisten Markierungen vorn. Sie können eine Markierung
        jederzeit zurücknehmen. Löschen Sie Ihr Konto, lösche ich alle Ihre
        Markierungen; wird ein Sticker oder Paket gelöscht, auch die
        Markierungen dafür. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO.
      </p>
      <p>Eingesetzte Dienstleister:</p>
      <ul>
        <li>Website: der oben genannte Hosting-Dienstleister</li>
        <li>
          Datenbank: ein Datenbank-Anbieter mit Sitz in den USA (Rechenzentrum
          in Frankfurt)
        </li>
        <li>Sticker-Dateien: der genannte Speicher- und Auslieferungsdienst</li>
        <li>
          E-Mails zum Konto: der E-Mail-Versanddienst desselben Cloud-Anbieters
          (Rechenzentrum in Frankfurt)
        </li>
        <li>
          Lesen des Postfachs und Umwandlung der Bilder: derselbe eigene
          virtuelle Server wie bei Pounce (Rechenzentrum in Frankfurt)
        </li>
        <li>
          Stichwort-Vorschläge und Übersetzungen: ein KI-Dienstleister mit Sitz
          in der EU, der die Daten auch in den USA verarbeitet
        </li>
      </ul>

      <h2>11. Übermittlung in Drittländer</h2>
      <p>
        Einige der genannten Dienstleister haben ihren Sitz oder ihre
        Muttergesellschaft außerhalb der EU oder verarbeiten Daten dort:
        Hosting, der Cloud-Anbieter von zeig.li, Datenbank und Dateiauslieferung
        von StickerPulse, E-Mail-Versand und KI-Bewertung in den USA, der
        KI-Dienstleister für die Stichwort-Vorschläge und Übersetzungen von
        StickerPulse über verbundene Unternehmen in den USA, der E-Mail-Provider
        in Indien. Daten gehen dorthin nur auf Grundlage des
        Angemessenheitsbeschlusses zum EU-US Data Privacy Framework, soweit der
        Anbieter danach zertifiziert ist, und sonst auf Grundlage von
        Standardvertragsklauseln der EU-Kommission (Art. 46 Abs. 2 lit. c
        DSGVO). Eine Kopie erhalten Sie auf Anfrage. Für das Vereinigte
        Königreich gilt ein Angemessenheitsbeschluss.
      </p>
      <p>
        Wählen Sie bei Pounce Telegram oder WhatsApp als Benachrichtigungskanal,
        gehen Ihre Benachrichtigungen an diesen Dienst. Er verarbeitet sie in
        eigener Verantwortung, auch außerhalb der EU. Grundlage ist Art. 49 Abs.
        1 lit. b DSGVO, weil die Übermittlung für den von Ihnen gewählten Kanal
        erforderlich ist.
      </p>
    </>
  );
}

export function PrivacyEn() {
  return (
    <>
      <p>
        This privacy policy applies to rufusmai.com, all services on subdomains
        of rufusmai.com and the URL shortener zeig.li. The general part applies
        to all services; the specifics of each service follow below:{' '}
        <a href="#rufusmai-com">rufusmai.com</a>,{' '}
        <a href="#demo">demo.rufusmai.com</a>,{' '}
        <a href="#customer-portal">customer.rufusmai.com</a>,{' '}
        <a href="#pounce">pounce.rufusmai.com</a>,{' '}
        <a href="#zeig-li">zeig.li</a> and{' '}
        <a href="#stickerpulse">stickerpulse.app</a>.
      </p>

      <h2>1. Controller</h2>
      <p>
        {profile.name}
        <br />
        Oberstraße 14a
        <br />
        20144 Hamburg
        <br />
        E-mail: <EmailLink />
      </p>

      <h2>2. Your rights</h2>
      <p>
        You have the right to access (Art. 15 GDPR), rectification (Art. 16),
        erasure (Art. 17), restriction of processing (Art. 18) and data
        portability (Art. 20) at any time. An informal e-mail to <EmailLink />{' '}
        is enough.
      </p>
      <h3>Right to object</h3>
      <p>
        <strong>
          Where I process data on the basis of legitimate interests (Art. 6 (1)
          (f) GDPR), you can object at any time on grounds relating to your
          particular situation (Art. 21 GDPR).
        </strong>{' '}
        I will then stop processing the data unless I can demonstrate compelling
        legitimate grounds or the processing serves to establish, exercise or
        defend legal claims.
      </p>
      <h3>Right to lodge a complaint</h3>
      <p>
        You can lodge a complaint with a data protection supervisory authority
        (Art. 77 GDPR), for example the one responsible for me: the{' '}
        <a href="https://datenschutz-hamburg.de">
          Hamburg Commissioner for Data Protection and Freedom of Information
        </a>
        , Ludwig-Erhard-Straße 22, 20459 Hamburg.
      </p>

      <h2>3. Hosting and server log files</h2>
      <p>
        The services on rufusmai.com run on a hosting provider based in the USA.
        When you open a page, it processes technically necessary data: IP
        address, date and time, the requested address, referrer, browser and
        operating system. The legal basis is my legitimate interest in secure
        and stable operation (Art. 6 (1) (f) GDPR). The log files are deleted
        automatically after one day at the latest. zeig.li runs on a different
        provider, see <a href="#zeig-li">section 9</a>.
      </p>

      <h2>4. Contact by e-mail</h2>
      <p>
        When you write to me, I process your details to answer your enquiry
        (Art. 6 (1) (b) GDPR for pre-contractual enquiries, otherwise (f)). My
        mailbox is hosted by an e-mail provider with data centres in the EU.
        Your details are voluntary, but without a way to reach you I cannot
        reply. I delete the data once the enquiry is settled and no statutory
        retention obligations apply.
      </p>

      <h2 id="rufusmai-com">5. rufusmai.com</h2>
      <h3>Cookies</h3>
      <p>
        rufusmai.com does not set tracking cookies. If you switch the language,
        your choice is stored in the <code>NEXT_LOCALE</code> cookie (§ 25 (2)
        no. 2 TDDDG).
      </p>
      <h3>Analytics with Umami</h3>
      <p>
        For anonymous visitor statistics I use a self-hosted instance of Umami
        that runs on the hosting provider above and is served through
        rufusmai.com. Umami does not set cookies and does not store IP
        addresses. It only records aggregated information such as pages viewed,
        referrer, browser, operating system, device type and country. The legal
        basis is my legitimate interest in improving the site (Art. 6 (1) (f)
        GDPR).
      </p>
      <h3>Contact form</h3>
      <p>
        Through the contact form you send your name, e-mail address, optionally
        your company and your message. I use this data solely to handle your
        enquiry (Art. 6 (1) (b) or (f) GDPR). An e-mail delivery provider
        delivers the message to me. The form cannot be sent without name, e-mail
        address and message; you can also write to me directly instead. The data
        is deleted once your enquiry is settled and no retention obligations
        apply.
      </p>
      <h3>Spam protection</h3>
      <p>
        To protect the form from automated requests I use the hosting provider’s
        bot detection. When you submit the form, technical characteristics of
        your browser are checked to tell bots from people. The legal basis is my
        legitimate interest in a contact channel free of abuse (Art. 6 (1) (f)
        GDPR).
      </p>

      <h2 id="demo">6. demo.rufusmai.com</h2>
      <p>
        demo.rufusmai.com shows static snapshots of client projects. Forms,
        newsletters and tracking are disabled there. The information on hosting
        and server log files applies.
      </p>

      <h2 id="customer-portal">7. customer.rufusmai.com</h2>
      <p>
        The customer portal is only open to selected clients. They receive a
        separate privacy notice with their contract. The information on hosting
        and server log files applies to the public sign-in page.
      </p>

      <h2 id="pounce">8. pounce.rufusmai.com</h2>
      <p>
        Pounce searches classifieds platforms for your search jobs and notifies
        you about matching offers. It is invite-only. It processes:
      </p>
      <ul>
        <li>
          Account: e-mail address, name and sign-in sessions (technically
          necessary cookies)
        </li>
        <li>
          Search jobs: search terms, price range, radius and pickup location for
          the travel time
        </li>
        <li>Listings found and their ratings</li>
        <li>
          Notification channels: Telegram chat, WhatsApp number or e-mail
          address
        </li>
        <li>
          Optionally: the session data of your Kleinanzeigen account, so that
          Pounce can message sellers on your behalf. It is stored encrypted.
        </li>
      </ul>
      <p>
        The legal basis is providing the service (Art. 6 (1) (b) GDPR). An
        account, search jobs and a notification channel are required for it; the
        session data of your Kleinanzeigen account is optional. If you delete
        your account or ask me to, your data is deleted immediately. It remains
        in the nightly backups for up to 14 days.
      </p>
      <p>Service providers:</p>
      <ul>
        <li>
          Hosting: the hosting provider above (Frankfurt data centre) and an own
          virtual server at a hosting provider in Germany (Frankfurt data
          centre) for the search service and the database
        </li>

        <li>
          Rating listings: an AI provider based in the EU. It receives the
          listing content and your search criteria, but no account data.
        </li>
        <li>
          Location search: the geocoding service of a non-profit foundation in
          the United Kingdom, which only receives the location you enter
        </li>
        <li>
          Notifications: Telegram or WhatsApp, as you choose, and an e-mail
          delivery provider
        </li>
      </ul>
      <p>
        For anonymous visitor statistics Pounce uses the same Umami instance as
        rufusmai.com, see <a href="#rufusmai-com">section 5</a>. Invite codes
        and password reset links are removed from the recorded addresses first.
      </p>

      <h2 id="zeig-li">9. zeig.li</h2>
      <p>
        zeig.li is a free URL shortener. Its website, server functions and
        database run on a cloud provider based in the USA, in a data centre
        there.
      </p>
      <h3>Server log files</h3>
      <p>
        When you open the website or a short link, the cloud provider processes
        your IP address, date and time, the requested address, referrer, browser
        and operating system. The legal basis is my legitimate interest in
        secure and stable operation (Art. 6 (1) (f) GDPR). The log files are
        deleted automatically after 30 days.
      </p>
      <h3>Creating short links</h3>
      <p>
        When you shorten a link, zeig.li signs your browser in without a name or
        e-mail address: it gets a random identifier that is stored in your
        browser (§ 25 (2) no. 2 TDDDG). For each link I store:
      </p>
      <ul>
        <li>the target address and the short link</li>
        <li>
          your identifier, so that only you can see how often your links were
          opened
        </li>
        <li>when it was created and, if you chose one, the expiry date</li>
        <li>if you chose one, the password, only as a hash</li>
        <li>how often it was opened</li>
      </ul>
      <p>
        Apart from the server log files, I store nothing about the people who
        open a short link. The password of a protected link is only checked,
        never stored. The legal basis is providing the service (Art. 6 (1) (b)
        GDPR). Links with an expiry date are deleted once it has passed, all
        others remain until you ask me to delete them. I delete links to harmful
        or blocked targets.
      </p>
      <h3>Protection against abuse</h3>
      <p>
        To stop anyone from creating links in bulk or spreading phishing and
        malware through zeig.li, I use three measures:
      </p>
      <ul>
        <li>
          Bot detection: the cloud provider’s bot detection only loads once you
          enter an address in the input field, not when you merely open the
          page. It evaluates technical characteristics of your browser and how
          you interact with the page, using cookies and browser storage. Every
          new link requires a passed check.
        </li>
        <li>
          Daily limit: from your IP address (for IPv6 its /64 network) and the
          date I compute a hash to count how many links are created from there
          per day. The IP address itself is not stored, and the hash is deleted
          the following day.
        </li>
        <li>
          Checking the target: when a link is created and before every redirect,
          a service of the cloud provider compares the target address with lists
          of known phishing and malware sites. It only receives the target
          address.
        </li>
      </ul>
      <p>
        The legal basis is my legitimate interest in protecting the service and
        its users from abuse (Art. 6 (1) (f) GDPR). The bot detection’s access
        to your browser is strictly necessary for this (§ 25 (2) no. 2 TDDDG).
      </p>
      <h3>Analytics</h3>
      <p>
        zeig.li uses the same Umami instance as rufusmai.com, see{' '}
        <a href="#rufusmai-com">section 5</a>.
      </p>

      <h2 id="stickerpulse">10. stickerpulse.app</h2>
      <p>
        StickerPulse turns stickers that people send to the TikTok account
        @stickerpulseapp by direct message into files for WhatsApp and other
        messengers. If they like, senders can then share their sticker in a
        public gallery, where others can download it. For the website, the
        information on hosting and server log files in section 3 applies.
      </p>
      <h3>Visiting the website</h3>
      <p>
        For anonymous visitor statistics StickerPulse uses the same Umami
        instance as rufusmai.com, see <a href="#rufusmai-com">section 5</a>. The
        ID in links to single stickers and password reset links are removed from
        the recorded addresses first, and pack pages are recorded without their
        names. StickerPulse only sets cookies when you sign in (see below) or
        switch the language: then your choice is stored in the{' '}
        <code>NEXT_LOCALE</code> cookie (§ 25 (2) no. 2 TDDDG). The stickers you
        select are stored only in your browser’s local storage, so the selection
        survives a reload (§ 25 (2) no. 2 TDDDG). It is only transmitted if you
        save it as a pack (see “Saved packs”); the files to download are built
        in your browser. The sticker files are delivered by the storage and
        delivery service of a cloud provider based in the USA (stored in
        Frankfurt, delivered through a worldwide server network). It processes
        your IP address and the technical data listed in section 3; access
        logging is switched off there. The legal basis is my legitimate interest
        in fast delivery (Art. 6 (1) (f) GDPR).
      </p>
      <h3>Stickers by direct message</h3>
      <p>
        If you send @stickerpulseapp a sticker on TikTok or share a comment with
        a sticker, an automated service reads the account’s inbox in a signed-in
        browser on my server. From shared stickers and comments I take the image
        file, the IDs of the sticker, video and comment, and the number of
        likes. So that the same message is processed only once and I can assign
        your stickers to your account, I also store a hash of the conversation,
        created with a secret key. I only store your username and user ID if the
        conversation is linked to an account (see “Signing in with TikTok”); I
        never store the text of messages or comments, or any other messages, and
        the service only searches message texts for a linking code (see below).
        If no account is linked to the conversation yet, the service sends you
        one short message on how to get your stickers; I store that it did so
        with the same hash, so that you get it only once. The finished sticker
        is placed at a random address that is not linked anywhere and not
        indexed by search engines. The legal basis is providing the service you
        requested (Art. 6 (1) (b) GDPR). Under “Meine Sticker” (my stickers) you
        can delete single stickers or your whole account yourself, or I do it at
        your request. The message stays in your conversation with
        @stickerpulseapp, and the service reads it again on its next check. So
        that a deleted sticker does not come back, I keep, for each deleted
        sticker, a hash made from the hash of the conversation and the ID of the
        sticker or comment, from which neither the sticker nor your TikTok
        account can be read; if you send the same sticker again, I do not
        process it. The legal basis is my legitimate interest in making your
        deletion permanent (Art. 6 (1) (f) GDPR). TikTok processes the messages
        themselves under its own responsibility.
      </p>
      <h3>Account</h3>
      <p>
        To see your stickers under “Meine Sticker”, share them in the gallery or
        save stickers as packs, you need an account. It is created with your
        TikTok account (see below); you can add an e-mail address and a password
        or your Google account (see “Signing in with Google”) afterwards to sign
        in without TikTok as well. Some older accounts were created with an
        e-mail address and a password. I store the e-mail address if you provide
        one, whether it is confirmed, the password only as a hash, and the times
        the account was created and changed. I only send a link to confirm the
        address (also when you add it later) and, if you ask for it, a link to
        set a new password; for this I use the e-mail service of the cloud
        provider named above (data centre in Frankfurt). A strictly necessary
        cookie keeps you signed in for up to 90 days (§ 25 (2) no. 2 TDDDG); I
        store neither your IP address nor your browser’s user agent with the
        session. The legal basis is Art. 6 (1) (b) GDPR. To stop anyone from
        trying out passwords, I count sign-in attempts per IP address, but only
        as a hash created with a secret key, which I delete after a day (Art. 6
        (1) (f) GDPR, my legitimate interest in secure accounts). When you sign
        in, display a sign-in code, request a link or add an e-mail address, the
        bot protection of the hosting provider from section 3 also checks that
        the request comes from a real browser: a script on the page evaluates
        technical features of your browser and device and sends the result along
        with the request, and the provider assesses it. I only learn whether the
        request counts as automated, and I do not store that. The legal basis is
        my legitimate interest in preventing accounts from being created in bulk
        and the e-mail sending from being misused (Art. 6 (1) (f) GDPR); reading
        the browser features is strictly necessary for this (§ 25 (2) no. 2
        TDDDG).
      </p>
      <h3>Signing in with TikTok and linking your TikTok account</h3>
      <p>
        You sign in with TikTok: the sign-in page shows you a code, which you
        send to @stickerpulseapp on TikTok. The service from the section
        “Stickers by direct message” finds the code in your message and reports
        only the code, the conversation and the sender’s user ID to the website;
        I do not store the rest of the text. With your account I then store the
        hash of the conversation and the time of linking; this is how your
        stickers appear in your account. I also store your TikTok account’s user
        ID (a number) and username with your account, as the inbox of
        @stickerpulseapp shows them; I refresh the username at most once a day,
        when you send something. Only I see both, in StickerPulse’s admin area;
        they are not shown anywhere publicly. I need them to match accounts to
        the right TikTok account for reports, abuse and support requests, and to
        understand how the service is used. The legal basis is my legitimate
        interest in a secure and working service (Art. 6 (1) (f) GDPR). I store
        nothing else about your TikTok account, in particular neither your
        display name nor your profile picture. Used codes are kept for 30 days,
        so that an old message never matches a new code. So that a sign-in code
        only signs in the browser that displayed it, your browser stores a
        random number for up to one hour in a strictly necessary cookie (§ 25
        (2) no. 2 TDDDG); I only store a hash of it, together with the code and
        the time the page last checked. Once the code arrives, you are signed
        in. If the conversation does not belong to an account yet, I create one
        without an e-mail address that consists only of the link. Older accounts
        with an e-mail address link their TikTok account once in the same way,
        with a code. The legal basis is Art. 6 (1) (b) GDPR. Under “Meine
        Sticker” you can sign out or delete your account. This also deletes your
        packs, the link including your TikTok user ID and username, and all
        stickers from your conversation and takes them out of the gallery.
      </p>
      <h3>Signing in with Google</h3>
      <p>
        Under “Meine Sticker” you can connect your Google account to your
        account, so that you can sign in with Google as well. A new account
        cannot be created with Google. When you tap “Connect Google” or “Sign in
        with Google”, I send you to Google, where you sign in and agree. Google
        then gives me your Google account’s ID (a number) and your e-mail
        address at Google; I do not request your name or profile picture. With
        your account I only store the ID and when you connected Google. I only
        use the e-mail address while signing in and do not store it: if an
        account has the same, already confirmed address, I connect Google to it
        the first time you sign in. If the ID does not belong to any account, I
        store nothing. I do not keep any access keys (tokens) from Google, so I
        never retrieve data from Google on your behalf. The legal basis is Art.
        6 (1) (b) GDPR. Under “Meine Sticker” you can disconnect Google at any
        time; deleting your account also deletes the connection. Google Ireland
        Limited, Gordon House, Barrow Street, Dublin 4, Ireland, processes the
        sign-in at Google under its own responsibility; data may go to Google
        LLC in the USA, which is certified under the EU-US Data Privacy
        Framework. For details, see{' '}
        <a href="https://policies.google.com/privacy?hl=en">
          Google’s privacy policy
        </a>
        .
      </p>
      <h3>Sharing in the gallery</h3>
      <p>
        A sticker only appears in the gallery if you decide so: for a single
        sticker while signed in, or with the setting “Neue Sticker automatisch
        in der Galerie teilen” (share new stickers in the gallery
        automatically). It is on by default and applies, together with
        StickerPulse’s rules, as soon as you send the code that creates your
        account or links your TikTok account (the page says so right next to the
        code); you can turn it off under “Meine Sticker” at any time. For this I
        store that setting, when you confirmed the rules and when a sticker was
        shared; the gallery does not say who shared a sticker. Its position
        under “Beliebt” (popular) is determined first by its number of likes
        (see below) and, where those are equal, by how often and how recently it
        was shared. You can take it out again under “Meine Sticker” at any time.
        The legal basis is again your request (Art. 6 (1) (b) GDPR). A sticker
        may still show a person. If it shows you or you object to it being
        published, I remove it: press and hold it in the gallery (on a computer:
        right-click) and tap “Melden” (report), or write to me at <EmailLink />.
      </p>
      <h3>Labels and search</h3>
      <p>
        While signed in, you can give your stickers a short label
        (“Stichwörter”, at most 40 characters). I store it with the sticker in
        the database. As long as you do not share the sticker, only you can see
        it. Once you share it, the label appears next to the sticker in the
        gallery and can be found through the gallery search; the gallery does
        not say that it came from you. If you take the sticker out of the
        gallery, the label is no longer public either. If you delete your
        account, I delete it along with the stickers. Under StickerPulse’s
        rules, labels do not name private persons and contain no @ accounts,
        contact details or links; if one breaks these rules, I delete it after a
        report. As with sharing, the legal basis is your request (Art. 6 (1) (b)
        GDPR).
      </p>
      <p>
        StickerPulse is available in German and English, and the gallery shows
        labels in the page’s language. So I send a label you enter to the AI
        provider from the section “AI label suggestions”, which translates it
        into the other language. It only receives the text of the label, not who
        wrote it. I store the translation with the label; like the label, it
        only becomes public once you share the sticker, and I delete it together
        with the label. The legal basis is my legitimate interest in offering
        the gallery in both languages (Art. 6 (1) (f) GDPR).
      </p>
      <p>
        The search only looks through the labels of shared stickers in both
        languages and their suggestions (see below). Your search terms are part
        of the page address and so appear in the server log files from section
        3. So that the same search is faster, the hosting provider caches the
        search terms and the result for up to six hours, with no link to the
        person who searched (Art. 6 (1) (f) GDPR). Beyond that, I do not store
        search terms.
      </p>
      <h3>AI label suggestions</h3>
      <p>
        So that stickers can be found in the gallery and you can take over a
        label with one tap, I send every new sticker once to an AI provider,
        even if you do not share it; stickers that arrived earlier may be sent
        later. The provider only receives the image (for animated stickers,
        three frames from it), but no account data, no TikTok IDs or names and
        no message texts. It replies with a suggested label in German and
        English and a few search words, which I store with the sticker in the
        database. Only whoever sent the sticker sees the suggestion; it only
        becomes their label once they take it over. The gallery never displays
        suggestions or search words, but its search also finds shared stickers
        by them.
      </p>
      <p>
        If a sticker shows a person, the model is only meant to describe what
        can be seen, such as “man laughing”: it is instructed not to recognise
        anyone by their face and not to name real people. I do not use it to
        identify people. Under its terms, the provider does not use the images
        and labels to train its models; it keeps the requests for up to 30 days
        to detect abuse and then deletes them, unless the law requires it to
        keep them longer. The legal basis is my legitimate interest in making
        the stickers findable and suggesting suitable labels to you (Art. 6 (1)
        (f) GDPR). Suggestions and search words belong to the sticker, not to
        your account. After a report or at your request, I delete them.
      </p>
      <h3>Saved packs</h3>
      <p>
        While signed in, you can save selected stickers as a pack to download
        them again later. With your account I store the name you give the pack
        (at most 60 characters), which stickers it holds in which order, and
        when you created and changed it. Only you can see your packs until you
        make one public (see below); they change nothing in the gallery. A
        sticker only appears in your pack while it is shared in the gallery or
        came from you. Under “Meine Pakete” (my packs) you can take stickers out
        of a pack and delete packs at any time; if you delete your account, I
        delete all your packs. The legal basis is Art. 6 (1) (b) GDPR.
      </p>
      <h3>Public packs</h3>
      <p>
        One of your packs only becomes public if you decide so and confirm it.
        For this I store since when it has been public. Others then see it under
        “Pakete” (packs) and on its own page with its name, the number of
        stickers and the number of likes, and can download it. They only see
        stickers in it that are shared in the gallery, with their labels from
        the gallery; stickers you have not shared and your private labels stay
        hidden. Nowhere does it say that the pack comes from you. Search engines
        may include the list of public packs under “Pakete”, but not the pages
        of individual packs. Under StickerPulse’s rules, the name of a public
        pack does not name private individuals and contains no @ accounts,
        contact details or links. If a pack breaks these rules, I hide it after
        a report (“Melden” in its menu under “Pakete” or “Paket melden” on its
        page, both meaning report, or to <EmailLink />
        ): it is then no longer public but stays in your account. Under “Meine
        Pakete” you can make a pack private again at any time. The legal basis
        is your request (Art. 6 (1) (b) GDPR).
      </p>
      <h3>Likes</h3>
      <p>
        While signed in, you can like stickers in the gallery and public packs.
        With your account I store which stickers and packs you liked and when.
        Others only see how many likes a sticker or pack has in total, not who
        liked it; this also applies to the owner of a pack. Under “Beliebt”
        (popular), the stickers and packs with the most likes come first. You
        can take a like back at any time. If you delete your account, I delete
        all your likes; if a sticker or pack is deleted, its likes go with it.
        The legal basis is Art. 6 (1) (b) GDPR.
      </p>
      <p>Service providers:</p>
      <ul>
        <li>Website: the hosting provider named above</li>
        <li>
          Database: a database provider based in the USA (data centre in
          Frankfurt)
        </li>
        <li>Sticker files: the storage and delivery service named above</li>
        <li>
          Account e-mails: the e-mail service of the same cloud provider (data
          centre in Frankfurt)
        </li>
        <li>
          Reading the inbox and converting the images: the same virtual server
          as for Pounce (data centre in Frankfurt)
        </li>
        <li>
          Label suggestions and translations: an AI provider based in the EU
          that also processes the data in the USA
        </li>
      </ul>

      <h2>11. Transfers to third countries</h2>
      <p>
        Some of the providers above are based, or have their parent company,
        outside the EU, or process data there: hosting, the cloud provider of
        zeig.li, StickerPulse’s database and file delivery, e-mail delivery and
        AI rating in the USA, the AI provider for StickerPulse’s label
        suggestions and translations through affiliates in the USA, the e-mail
        provider in India. Data only goes there on the basis of the adequacy
        decision for the EU-US Data Privacy Framework, where the provider is
        certified under it, and otherwise on the basis of the European
        Commission’s standard contractual clauses (Art. 46 (2) (c) GDPR). You
        can request a copy. An adequacy decision covers the United Kingdom.
      </p>
      <p>
        If you choose Telegram or WhatsApp as your Pounce notification channel,
        your notifications go to that service. It processes them under its own
        responsibility, including outside the EU. The legal basis is Art. 49 (1)
        (b) GDPR, as the transfer is necessary for the channel you chose.
      </p>
    </>
  );
}
