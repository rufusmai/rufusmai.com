import { EmailLink } from '@/components/site/EmailLink';
import { stickerPulseReports } from '@/content/email';
import { profile } from '@/content/profile';
import { Link } from '@/i18n/routing';

export function ImprintDe() {
  return (
    <>
      <h2>Angaben gemäß § 5 DDG</h2>
      <p>
        {profile.name}
        <br />
        rufusmai – Softwareentwicklung
        <br />
        Oberstraße 14a
        <br />
        20144 Hamburg
        <br />
        Deutschland
      </p>

      <h2>Kontakt</h2>
      <p>
        E-Mail: <EmailLink />
        <br />
        Kontaktformular:{' '}
        <Link href="/contact" locale="de">
          rufusmai.com/de/kontakt
        </Link>
      </p>

      <h2>Rechtswidrige Inhalte melden</h2>
      <p>
        Zentrale Kontaktstelle nach Art. 11 und 12 des Digital Services Act, für
        Behörden wie für Nutzerinnen und Nutzer, ist die E-Mail-Adresse{' '}
        <EmailLink />, auf Deutsch oder Englisch. Führt ein Kurzlink von zeig.li
        zu rechtswidrigen Inhalten, etwa zu Phishing oder Schadsoftware,
        schreiben Sie mir bitte dorthin mit dem Kurzlink, einer Begründung,
        warum der Inhalt rechtswidrig ist, Ihrem Namen und Ihrer E-Mail-Adresse
        sowie der Erklärung, dass Ihre Angaben nach bestem Wissen richtig sind
        (Art. 16 DSA).
      </p>
      <p>
        Zeigt ein Sticker auf stickerpulse.app rechtswidrige Inhalte oder
        verletzt er Ihre Rechte, etwa am eigenen Bild oder als Urheberin oder
        Urheber, halten Sie ihn dort gedrückt (am Computer: Rechtsklick) und
        tippen Sie auf „Melden“. Das öffnet eine vorbereitete E-Mail an{' '}
        <EmailLink to={stickerPulseReports} />. Sie können auch direkt dorthin
        schreiben, mit einem Link oder Screenshot des Stickers und den oben
        genannten Angaben. Betroffene Sticker blende ich in der Regel innerhalb
        von 48 Stunden aus.
      </p>

      <h2>Umsatzsteuer</h2>
      <p>
        Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz:
        DE331167580
      </p>

      <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
      <p>{profile.name}, Anschrift wie oben</p>

      <h2>Geltungsbereich</h2>
      <p>
        Dieses Impressum gilt für rufusmai.com und alle Dienste unter Subdomains
        von rufusmai.com, insbesondere demo.rufusmai.com, customer.rufusmai.com
        und pounce.rufusmai.com, sowie für den URL-Kürzer zeig.li und für
        StickerPulse (stickerpulse.app).
      </p>

      <h2>Verbraucherstreitbeilegung</h2>
      <p>
        Ich bin nicht bereit und nicht verpflichtet, an
        Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle
        teilzunehmen.
      </p>

      <h2>Haftung für Inhalte und Links</h2>
      <p>
        Die Inhalte dieser Seiten wurden mit größter Sorgfalt erstellt. Für die
        Richtigkeit, Vollständigkeit und Aktualität kann ich jedoch keine Gewähr
        übernehmen. Für Inhalte externer Websites, auf die verlinkt wird, sind
        ausschließlich deren Betreiber verantwortlich. Bei Bekanntwerden von
        Rechtsverletzungen entferne ich entsprechende Inhalte oder Links
        umgehend.
      </p>

      <h2>Urheberrecht</h2>
      <p>
        Die Inhalte und Werke auf diesen Seiten, einschließlich des
        rufusmai-Logos, unterliegen dem deutschen Urheberrecht. Marken und
        Inhalte der gezeigten Kundenprojekte gehören den jeweiligen Inhabern.
        Die Sticker in der Galerie von stickerpulse.app haben Nutzerinnen und
        Nutzer geteilt; die Rechte daran liegen bei ihren Urheberinnen und
        Urhebern.
      </p>
    </>
  );
}

export function ImprintEn() {
  return (
    <>
      <h2>Information according to § 5 DDG (German Digital Services Act)</h2>
      <p>
        {profile.name}
        <br />
        rufusmai – software development
        <br />
        Oberstraße 14a
        <br />
        20144 Hamburg
        <br />
        Germany
      </p>

      <h2>Contact</h2>
      <p>
        E-mail: <EmailLink />
        <br />
        Contact form:{' '}
        <Link href="/contact" locale="en">
          rufusmai.com/en/contact
        </Link>
      </p>

      <h2>Reporting illegal content</h2>
      <p>
        The single point of contact under Art. 11 and 12 of the Digital Services
        Act, for authorities as well as users, is the e-mail address{' '}
        <EmailLink />, in German or English. If a zeig.li short link leads to
        illegal content, such as phishing or malware, please write to me there
        with the short link, an explanation of why the content is illegal, your
        name and e-mail address, and a statement that your information is
        accurate to the best of your knowledge (Art. 16 DSA).
      </p>
      <p>
        If a sticker on stickerpulse.app shows illegal content or infringes your
        rights, for example to your own image or as its author, press and hold
        it there (on a computer: right-click) and tap “Melden” (report). This
        opens a prepared e-mail to <EmailLink to={stickerPulseReports} />. You
        can also write there directly with a link to or screenshot of the
        sticker and the information listed above. I usually hide affected
        stickers within 48 hours.
      </p>

      <h2>VAT</h2>
      <p>
        VAT identification number according to § 27a of the German VAT Act:
        DE331167580
      </p>

      <h2>Responsible for the content according to § 18 (2) MStV</h2>
      <p>{profile.name}, address as above</p>

      <h2>Scope</h2>
      <p>
        This legal notice applies to rufusmai.com and all services on subdomains
        of rufusmai.com, in particular demo.rufusmai.com, customer.rufusmai.com
        and pounce.rufusmai.com, and to the URL shortener zeig.li and to
        StickerPulse (stickerpulse.app).
      </p>

      <h2>Consumer dispute resolution</h2>
      <p>
        I am neither willing nor obliged to take part in dispute resolution
        proceedings before a consumer arbitration board.
      </p>

      <h2>Liability for content and links</h2>
      <p>
        The content of these pages was created with great care. However, I
        cannot guarantee that it is correct, complete or up to date. The
        operators of linked external websites are solely responsible for their
        content. If I become aware of any legal infringements, I will remove the
        content or links concerned immediately.
      </p>

      <h2>Copyright</h2>
      <p>
        The content and works on these pages, including the rufusmai logo, are
        subject to German copyright law. Brands and content of the client
        projects shown here belong to their respective owners. The stickers in
        the gallery on stickerpulse.app were shared by its users; the rights to
        them belong to their authors.
      </p>
    </>
  );
}
