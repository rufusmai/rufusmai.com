import { EmailLink } from '@/components/site/EmailLink';
import { profile } from '@/content/profile';

/*
 * One privacy policy for every rufusmai service. The general part applies to
 * all of them; each service has an anchored section other sites can link to:
 * #rufusmai-com, #demo, #customer-portal, #pounce and #zeig-li.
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
        <a href="#pounce">pounce.rufusmai.com</a> und{' '}
        <a href="#zeig-li">zeig.li</a>.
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

      <h2>10. Übermittlung in Drittländer</h2>
      <p>
        Einige der genannten Dienstleister haben ihren Sitz oder ihre
        Muttergesellschaft außerhalb der EU: Hosting, der Cloud-Anbieter von
        zeig.li, E-Mail-Versand und KI-Bewertung in den USA, der E-Mail-Provider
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
        <a href="#pounce">pounce.rufusmai.com</a> and{' '}
        <a href="#zeig-li">zeig.li</a>.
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

      <h2>10. Transfers to third countries</h2>
      <p>
        Some of the providers above are based, or have their parent company,
        outside the EU: hosting, the cloud provider of zeig.li, e-mail delivery
        and AI rating in the USA, the e-mail provider in India. Data only goes
        there on the basis of the adequacy decision for the EU-US Data Privacy
        Framework, where the provider is certified under it, and otherwise on
        the basis of the European Commission’s standard contractual clauses
        (Art. 46 (2) (c) GDPR). You can request a copy. An adequacy decision
        covers the United Kingdom.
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
