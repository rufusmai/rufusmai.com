import type { StaticImageData } from 'next/image';

import numiLogoSvg from '@/assets/numi/numi-mark.svg';
import immoaukLogo from '@/assets/organisations/immoauk.png';
import mconeLogo from '@/assets/organisations/mc-one.png';
import behnckeGalleryImage from '@/assets/projects/behncke-gallery.jpg';
import behnckeGalleryFullImage from '@/assets/projects/behncke-gallery-full.jpg';
import behnckeGalleryLogo from '@/assets/projects/behncke-gallery-logo.png';
import immoaukImage from '@/assets/projects/immoauk.jpg';
import immoaukFullImage from '@/assets/projects/immoauk-full.jpg';
import mconeImage from '@/assets/projects/mcone.jpg';
import numiImage from '@/assets/projects/numi.jpg';
import numiFullImage from '@/assets/projects/numi-full.jpg';
import oppermannImage from '@/assets/projects/oppermann.jpg';
import oppermannFullImage from '@/assets/projects/oppermann-full.jpg';
import oppermannLogo from '@/assets/projects/oppermann-logo.png';
import pounceImage from '@/assets/projects/pounce.jpg';
import pounceLogoSvg from '@/assets/projects/pounce-logo.svg';
import zeigLiImage from '@/assets/projects/zeig-li.jpg';
import zeigLiLogoSvg from '@/assets/projects/zeig-li-logo.svg';
import type { Locale } from '@/i18n/routing';

import type { Brand, Localized, Project } from './types';

// Next.js types SVG imports as `any`; they are static image objects.
const numiLogo = numiLogoSvg as StaticImageData;
const pounceLogo = pounceLogoSvg as StaticImageData;
const zeigLiLogo = zeigLiLogoSvg as StaticImageData;

const pounce: Project = {
  slug: 'pounce',
  brand: 'labs',
  title: 'Pounce',
  subtitle: {
    de: 'Schneller beim besten Angebot',
    en: 'First to the best deal',
  },
  summary: {
    de: 'Pounce durchsucht Kleinanzeigen und eBay rund um die Uhr, bewertet jede neue Anzeige mit KI und meldet nur die Treffer, die wirklich passen – per Telegram, WhatsApp oder E-Mail.',
    en: 'Pounce watches Kleinanzeigen and eBay around the clock, rates every new listing with AI and only reports the matches that really fit – via Telegram, WhatsApp or e-mail.',
  },
  years: '2026',
  role: {
    de: 'Idee, Design & Entwicklung',
    en: 'Idea, design & development',
  },
  stack: [
    'Next.js 16',
    'React 19',
    'TypeScript',
    'Neon Postgres',
    'Drizzle',
    'Better Auth',
    'OpenAI',
    'Node.js worker',
    'Docker',
  ],
  image: pounceImage,
  logo: { src: pounceLogo, alt: 'Pounce' },
  demoUrl: 'https://pounce.demo.rufusmai.com',
  status: { de: 'Invite-only Beta', en: 'Invite-only beta' },
  problem: {
    de: 'Gute Angebote auf Kleinanzeigen sind nach Minuten weg. Den ganzen Tag Suchen zu aktualisieren ist mühsam, und Betrugsversuche oder weite Abholwege kosten Zeit.',
    en: 'Good deals on Kleinanzeigen are gone within minutes. Refreshing searches all day is tedious, and scams and far-away pickups waste your time.',
  },
  highlights: {
    de: [
      'Suchaufträge für Kleinanzeigen und eBay, Vinted ist in Planung',
      'KI-Bewertung von Preis, Vertrauenswürdigkeit und Betrugsmustern',
      'Fahrzeit zur Abholung mit Auto oder ÖPNV',
      'Automatische Nachricht an den Verkäufer, bevor andere die Anzeige sehen',
    ],
    en: [
      'Search jobs for Kleinanzeigen and eBay, Vinted is planned',
      'AI rating of price, trustworthiness and scam patterns',
      'Pickup travel time by car or public transport',
      'Automatic message to the seller before anyone else sees the listing',
    ],
  },
  steps: {
    de: [
      'Suchauftrag anlegen: Gesuchtes, Preisrahmen und Umkreis.',
      'Pounce prüft Kleinanzeigen und eBay rund um die Uhr auf neue Anzeigen.',
      'Jede Anzeige wird gefiltert und von KI bewertet: Preis, Vertrauen, Betrugssignale und Fahrzeit.',
      'Passende Treffer kommen sofort per Telegram, WhatsApp oder E-Mail.',
      'Auf Wunsch schreibt Pounce dem Verkäufer direkt – bevor andere die Anzeige überhaupt gesehen haben.',
    ],
    en: [
      'Create a search job: what you want, your price range and your area.',
      'Pounce checks Kleinanzeigen and eBay for new listings around the clock.',
      'Every listing is filtered and rated by AI: price, trust, scam signals and travel time.',
      'Matches reach you instantly via Telegram, WhatsApp or e-mail.',
      'If you like, Pounce messages the seller right away – before anyone else has even seen the listing.',
    ],
  },
};

const zeigLi: Project = {
  slug: 'zeig-li',
  brand: 'labs',
  title: 'zeig.li',
  subtitle: {
    de: 'Ein schlanker URL-Shortener mit Schutz vor schädlichen Links',
    en: 'A lean URL shortener that keeps harmful links out',
  },
  summary: {
    de: 'Kurze Links mit eigenem Kürzel, Passwortschutz und Ablaufzeit – samt Aufrufzähler. Jedes Ziel wird beim Anlegen und beim Weiterleiten mit Google Web Risk geprüft, und ein Notschalter hält die Kosten unter einem Euro im Monat.',
    en: 'Short links with a custom slug, password protection and an expiry time – plus a visit counter. Every target is checked with Google Web Risk on creation and on redirect, and a kill switch keeps costs under one euro a month.',
  },
  years: '2021–2026',
  role: {
    de: 'Idee, Design & Entwicklung',
    en: 'Idea, design & development',
  },
  stack: [
    'Next.js 16',
    'TypeScript',
    'Firebase',
    'Cloud Functions',
    'Express',
    'Google Web Risk',
    'Tailwind CSS',
    'next-intl',
  ],
  image: zeigLiImage,
  logo: { src: zeigLiLogo, alt: 'zeig.li' },
  demoUrl: 'https://zeig-li.demo.rufusmai.com',
  sourceUrl: 'https://github.com/rufusmai/zeig.li',
  status: { de: 'Live', en: 'Live' },
  highlights: {
    de: [
      'Eigene Kürzel, Passwortschutz und Links, die nach fünf Minuten bis einem Tag ablaufen',
      'Schutz vor schädlichen Zielen mit Google Web Risk beim Anlegen und Weiterleiten',
      'Bot-Schutz mit App Check und reCAPTCHA, fünf neue Links pro Tag',
      'Kostendeckel: Ein Notschalter hält das Projekt unter einem Euro im Monat',
    ],
    en: [
      'Custom slugs, password protection and links that expire after five minutes to a day',
      'Protection from harmful targets with Google Web Risk on creation and on redirect',
      'Bot protection with App Check and reCAPTCHA, five new links a day',
      'A cost cap: a kill switch keeps the project under one euro a month',
    ],
  },
  steps: {
    de: [
      'URL einfügen und auf Wunsch ein eigenes Kürzel, ein Passwort und eine Sichtbarkeit von fünf Minuten bis unbegrenzt wählen.',
      'Vor dem Anlegen prüfen URL-Regeln und Google Web Risk das Ziel; App Check mit reCAPTCHA und ein Tageslimit halten Bots fern.',
      'Eine Express-API auf Firebase Cloud Functions speichert den Link in der Realtime Database, Passwörter nur als bcrypt-Hash.',
      'Beim Aufruf prüft zeig.li das Ziel erneut, zählt den Besuch und leitet weiter; abgelaufene Links räumt eine eigene Funktion auf.',
      'Erreichen die Kosten einen Euro im Monat, trennt ein Budget-Notschalter das Projekt automatisch von der Abrechnung.',
    ],
    en: [
      'Paste a URL and, if you like, pick a custom slug, a password and a visibility from five minutes to forever.',
      'Before the link is created, URL rules and Google Web Risk check the target; App Check with reCAPTCHA and a daily limit keep bots out.',
      'An Express API on Firebase Cloud Functions stores the link in the Realtime Database, passwords only as a bcrypt hash.',
      'On every visit zeig.li checks the target again, counts the visit and redirects; a separate function clears out expired links.',
      'If costs reach one euro in a month, a budget kill switch automatically unlinks the project from billing.',
    ],
  },
};

const mcone: Project = {
  slug: 'mcone',
  brand: 'labs',
  title: 'MC ONE',
  subtitle: {
    de: 'Minecraft-Netzwerk mit selbst entwickelten Server-Systemen',
    en: 'Minecraft network with self-built server systems',
  },
  summary: {
    de: '2014 gegründet und sechs Jahre geleitet: ein Netzwerk rund um das Spiel Minecraft mit einem selbst programmierten Spieleserver, automatischer Server-Orchestrierung nach Bedarf und einem ehrenamtlichen Team von bis zu 20 Personen aus Entwicklern und Moderatoren. Heute sind alle Systeme Open Source.',
    en: 'Founded in 2014 and led for six years: a network around the game Minecraft with a self-built game server, automatic server orchestration on demand and a volunteer team of up to 20 people, developers and moderators alike. Today every system is open source.',
  },
  years: '2014–2021',
  role: {
    de: 'Gründer, Projektleitung & Entwicklung',
    en: 'Founder, project lead & development',
  },
  stack: [
    'Java',
    'Bukkit & BungeeCord',
    'Netty',
    'MongoDB',
    'Maven',
    'Vue.js',
    'PHP (Lumen)',
    'Docker',
    'GitLab CI',
  ],
  image: mconeImage,
  logo: { src: mconeLogo, alt: 'MC ONE' },
  liveUrl: 'https://www.mcone.eu',
  status: { de: 'Projekt 2021 beendet', en: 'Project ended in 2021' },
  ended: true,
  sourceUrl: 'https://github.com/mconeeu',
  highlights: {
    de: [
      'Mit 14 gegründet und bis 2021 geleitet',
      'Ehrenamtliches Team aus bis zu 20 Entwicklern und Moderatoren',
      'Eigene Cloud, die Spielserver dynamisch startet und verwaltet',
      'Alle Systeme, Plugins und Web-Apps sind heute Open Source',
    ],
    en: [
      'Founded at 14 and led until 2021',
      'A volunteer team of up to 20 developers and moderators',
      'Its own cloud that starts and manages game servers on demand',
      'Every system, plugin and web app is open source today',
    ],
  },
  steps: {
    de: [
      'Das Core-System läuft auf jedem Bukkit- und BungeeCord-Server: Befehle, Inventare, Scoreboards, NPCs, Hologramme, Freunde, Party, Reports und Spielerdaten.',
      'Die eigene Cloud startet und verwaltet Spielserver nach Bedarf – aufgebaut auf dem NetworkManager, der über Netty-Pakete kommuniziert.',
      'Lobby, Spiele und ein Build-System bauen auf den APIs des Core-Systems auf.',
      'Spielerdaten, Übersetzungen, Einstellungen und Reports liegen in MongoDB.',
      'Eine REST-API in PHP und die Vue-Website verbinden das Netzwerk mit dem Web, Teamspeak und Discord.',
    ],
    en: [
      'The core system runs on every Bukkit and BungeeCord server: commands, inventories, scoreboards, NPCs, holograms, friends, parties, reports and player data.',
      'Its own cloud starts and manages game servers on demand – built on the NetworkManager, which talks over Netty packets.',
      'The lobby, the games and a build system build on the core system’s APIs.',
      'Player data, translations, preferences and reports live in MongoDB.',
      'A REST API in PHP and the Vue website connect the network to the web, Teamspeak and Discord.',
    ],
  },
};

// The demo shows the site in Rufus's design, from before the 2025 redesign.
// The gallery dropped the name ludwig space in 2023/24, so the demo already
// says Behncke Gallery. The 2025 design is not Rufus's, only its technical
// build. The old slug ludwig-space redirects here (src/proxy.ts).
const behnckeGallery: Project = {
  slug: 'behncke-gallery',
  brand: 'consulting',
  title: 'Behncke Gallery',
  subtitle: {
    de: 'Website und CMS für eine Münchner Galerie für zeitgenössische Kunst',
    en: 'Website and CMS for a Munich gallery of contemporary art',
  },
  summary: {
    de: 'Seit 2022 entwickle und betreibe ich die Website der Galerie, bis zum Redesign 2025 mit eigenem Design. 2026 habe ich sie von TinaCMS auf Payload CMS mit PostgreSQL und AWS umgezogen.',
    en: 'Since 2022 I have been building and running the gallery’s website, in my own design until the 2025 redesign. In 2026 I moved it from TinaCMS to Payload CMS with PostgreSQL and AWS.',
  },
  formerly: 'ludwig space',
  client: 'Dietlinde Behncke',
  years: { de: '2022 bis heute', en: '2022–present' },
  role: {
    de: 'Entwicklung & Betrieb, Konzept & Design bis 2025',
    en: 'Development & operations, concept & design until 2025',
  },
  stack: [
    'Next.js',
    'Payload CMS',
    'PostgreSQL',
    'AWS',
    'TypeScript',
    'Tailwind CSS',
    'Framer Motion',
    'next-intl',
    'Vercel',
  ],
  image: behnckeGalleryImage,
  scrollImage: behnckeGalleryFullImage,
  logo: { src: behnckeGalleryLogo, alt: 'Behncke Gallery' },
  demoUrl: 'https://behncke-gallery.demo.rufusmai.com',
  liveUrl: 'https://behncke-gallery.com',
  snapshotNote: {
    de: 'Die Demo zeigt die Seite vor dem Redesign 2025 – mit meinem Design. Das heutige Design der Behncke Gallery stammt nicht von mir, nur die technische Umsetzung. Formulare und Newsletter sind in der Demo deaktiviert.',
    en: 'The demo shows the site before the 2025 redesign – with my design. Today’s Behncke Gallery design is not mine, only its technical build. Forms and newsletter are disabled in the demo.',
  },
  highlights: {
    de: [
      'Über 4.800 Commits seit 2022, rund 4.400 davon Content-Updates des Galerie-Teams',
      'Umzug von TinaCMS zu Payload CMS mit PostgreSQL, S3 und CloudFront',
      'Next.js Cache Components, die Payload bei jeder Änderung invalidiert',
      'Import von Werkdaten direkt aus dem Galerie-System Artlogic',
    ],
    en: [
      'Over 4,800 commits since 2022, around 4,400 of them content updates by the gallery team',
      'Moved from TinaCMS to Payload CMS with PostgreSQL, S3 and CloudFront',
      'Next.js Cache Components that Payload invalidates on every change',
      'Artwork data imported straight from the gallery system Artlogic',
    ],
  },
  caseStudy: {
    idea: {
      de: 'Die Behncke Gallery, anfangs ludwig space, ist eine Galerie für zeitgenössische Kunst und Diskurs im Klenze Palais in München. Die Website zeigt Künstler:innen, Werke, Ausstellungen, Messen, News und Talks bis hin zur Reihe Munich Speech©. Sie soll sich wie ein Ausstellungsraum anfühlen, täglich vom Galerie-Team ohne Entwickler gepflegt werden und ein wachsendes Archiv aus Werken, Ausstellungen und Talks tragen.',
      en: 'Behncke Gallery, originally called ludwig space, is a gallery for contemporary art and discourse in the Klenze Palais in Munich. The website shows artists, artworks, exhibitions, fairs, news and talks, including the Munich Speech© series. It should feel like an exhibition space, be updated daily by the gallery team without a developer, and carry a growing archive of works, exhibitions and talks.',
    },
    role: {
      de: 'Ich betreue die Seite seit Ende 2022. Bis zum Redesign 2025 habe ich sie von der ersten Skizze bis zum Betrieb allein verantwortet: Konzept, Design und Entwicklung – erst als ludwig space, dann als Behncke Gallery. Das Design von 2025 stammt nicht von mir – ich habe es technisch umgesetzt und verantworte seitdem Entwicklung, CMS, Infrastruktur und Support für das Galerie-Team.',
      en: 'I have looked after the site since late 2022. Until the 2025 redesign, I was solely responsible for it from the first sketch to day-to-day operation: concept, design and development – first as ludwig space, then as Behncke Gallery. The 2025 design is not mine – I built it and have been responsible for development, the CMS, infrastructure and support for the gallery team since.',
    },
    architecture: {
      de: [
        'Next.js 16 mit App Router und Cache Components – Inhalte werden auf dem Server geladen und mit Cache-Life und Cache-Tags zwischengespeichert.',
        'Payload CMS 3 direkt in der Next.js-App: sieben Collections für Künstler:innen, Werke, Ausstellungen, Messen, Talks, News und Medien sowie drei Globals – Admin und Inhalte auf Deutsch und Englisch.',
        'PostgreSQL als Datenbank mit strenger TLS-Prüfung; Bilder und Videos liegen in S3 und kommen über CloudFront, Uploads gehen direkt aus dem Browser in den Bucket.',
        'Zweisprachig (DE/EN) mit next-intl, gehostet auf Vercel, E-Mails aus dem CMS über Amazon SES.',
      ],
      en: [
        'Next.js 16 with the App Router and Cache Components – content is loaded on the server and cached with cache lifetimes and cache tags.',
        'Payload CMS 3 inside the Next.js app: seven collections for artists, artworks, exhibitions, fairs, talks, news and media plus three globals – admin and content in German and English.',
        'PostgreSQL as the database with strict TLS verification; images and videos live in S3 and are served through CloudFront, and uploads go straight from the browser to the bucket.',
        'Bilingual (DE/EN) with next-intl, hosted on Vercel, e-mails from the CMS sent through Amazon SES.',
      ],
    },
    highlights: {
      de: [
        'Umzug von TinaCMS zu Payload im März 2026: Import-Skripte haben Künstler:innen, Werke, Ausstellungen, Messen, Talks, News und Bilder aus dem Git-Repository nach PostgreSQL und S3 übertragen.',
        'Gezielte Cache-Invalidierung: Hooks an allen Collections und Globals invalidieren nach jeder Änderung den Cache der Inhalte – Änderungen erscheinen ohne neuen Build, Besucher bekommen weiter gecachte Seiten.',
        'Artlogic-Import: Ein eigener Endpunkt übernimmt Werkdaten aus dem Galerie-System Artlogic, gleicht Künstler:innen ab und legt die Werke samt Bildern direkt in Payload an.',
        'Für das Team gebaut: Live-Vorschau der Startseite im CMS, Ordner für Werke, Datums- und Zeitauswahl für Termine und Uploads bis 25 MB.',
      ],
      en: [
        'Moved from TinaCMS to Payload in March 2026: import scripts carried artists, artworks, exhibitions, fairs, talks, news and images from the Git repository into PostgreSQL and S3.',
        'Targeted cache invalidation: hooks on every collection and global invalidate the content cache after each change – changes go live without a new build, while visitors still get cached pages.',
        'Artlogic import: a dedicated endpoint pulls artwork data from the gallery system Artlogic, matches artists and creates the artworks with their images directly in Payload.',
        'Built for the team: a live preview of the home page in the CMS, folders for artworks, date and time pickers for events and uploads of up to 25 MB.',
      ],
    },
    outcome: {
      de: 'Seit dem Launch Anfang 2023 pflegt die Galerie sämtliche Inhalte selbst – rund 4.400 Content-Updates bis zum Umzug, seitdem direkt in Payload. Der Wechsel von ludwig space zur Behncke Gallery und das neue Design 2025 liefen auf derselben Codebasis weiter.',
      en: 'Since launching in early 2023, the gallery has maintained all of its content itself – around 4,400 content updates until the move, directly in Payload since. The change from ludwig space to Behncke Gallery and the new 2025 design carried on in the same codebase.',
    },
  },
};

const numi: Project = {
  slug: 'numi',
  brand: 'consulting',
  title: 'numi',
  subtitle: {
    de: 'Plattform, Infrastruktur und Website für KI-gestützte Supply-Chain-Planung',
    en: 'Platform, infrastructure and website for AI-powered supply chain planning',
  },
  summary: {
    de: 'Als erster Software Entwickler im Unternehmen habe ich die technische Grundlage von numi aufgebaut: Frontend, Backend und Business-Logik, Datenbanken und AWS-Infrastruktur – und die Website. Heute leite ich langfristige Softwareprojekte.',
    en: 'As the first software engineer after the co-founders, I built numi’s technical foundation: front end, back end and business logic, databases and AWS infrastructure – and the website. Today I lead long-term software projects.',
  },
  client: 'numi solutions GmbH',
  years: {
    de: '2021–2025 · Ab 2025 Vollzeit',
    en: '2021–2025 · Full-time since 2025',
  },
  role: {
    de: 'Full-Stack-Entwicklung, Infrastruktur & Leitung langfristiger Softwareprojekte',
    en: 'Full-stack development, infrastructure & lead of long-term software projects',
  },
  stack: [
    'TypeScript',
    'Python',
    'AWS',
    'Next.js',
    'React',
    'next-intl',
    'MDX',
    'Tailwind CSS',
    'shadcn/ui',
    'Lottie',
  ],
  image: numiImage,
  scrollImage: numiFullImage,
  logo: { src: numiLogo, alt: 'numi' },
  demoUrl: 'https://numi.demo.rufusmai.com',
  liveUrl: 'https://numi.digital',
  snapshotNote: {
    de: 'Die Demo zeigt den Stand vor dem Relaunch im Frühjahr 2026. Formulare und Tracking sind dort deaktiviert.',
    en: 'The demo shows the state before the spring 2026 relaunch. Forms and tracking are disabled there.',
  },
  highlights: {
    de: [
      'Erster Software Engineer nach den Gründern, seit 2025 Senior Software Engineer',
      'Full-Stack-Plattform von Grund auf: Frontend, Backend und Business-Logik',
      'Skalierbare Datenbankarchitektur und AWS-Infrastruktur für ein robustes Deployment',
      'Website mit SEO als Architektur und Migrationen bis Next.js 16',
    ],
    en: [
      'First software engineer after the co-founders, Senior Software Engineer since 2025',
      'Full-stack platform from the ground up: front end, back end and business logic',
      'Scalable database architecture and AWS infrastructure for a robust deployment',
      'Website with SEO as architecture and live migrations up to Next.js 16',
    ],
  },
  caseStudy: {
    idea: {
      de: 'numi entwickelt eine KI-gestützte Plattform für Bedarfsplanung, Bestandsoptimierung und Einkauf in Industrie, Handel und bei Markenherstellern. Dahinter steckt viel Business-Logik: Forecasts, Bestände und Entscheidungen müssen zuverlässig berechnet, gespeichert und automatisiert werden – auf einer Infrastruktur, die mit den Daten der Kunden mitwächst. Nach außen muss die Website das erklärungsbedürftige Produkt greifbar machen und bei Google und KI-Suchen gefunden werden.',
      en: 'numi builds an AI-powered platform for demand planning, inventory optimisation and procurement for manufacturers, retailers and brands. Behind it sits a lot of business logic: forecasts, stock levels and decisions have to be calculated, stored and automated reliably – on infrastructure that grows with the customers’ data. On the outside, the website has to make a complex product tangible and be found on Google and AI search.',
    },
    role: {
      de: 'Ich bin 2021 als erster Software Engineer nach den beiden Gründern zu numi gekommen und habe die technische Grundlage von Grund auf entworfen und gebaut: Frontend- und Backend-Frameworks, die Datenbankarchitektur und die AWS-Infrastruktur – und dazu die Website. Bis 2025 als Freelancer, seit April 2025 als Senior Software Engineer in Vollzeit: Ich leite langfristige interne Softwareprojekte, berate das Team technisch und begleite und mentore die Entwickler:innen.',
      en: 'I joined numi in 2021 as the first software engineer after the two co-founders and designed and built its technical foundation from the ground up: front-end and back-end frameworks, the database architecture and the AWS infrastructure – plus the website. Until 2025 as a freelancer, since April 2025 full-time as Senior Software Engineer: I lead long-term internal software projects, advise the team on technical questions and guide and mentor the developers.',
    },
    architecture: {
      de: [
        'Full-Stack-Plattform: Frontend- und Backend-Frameworks aus einem Guss, mit der Business-Logik der Plattform im Backend.',
        'Skalierbare Datenbankarchitektur, die mit Kunden und Datenmengen mitwächst.',
        'AWS-Cloud-Infrastruktur, konfiguriert für ein robustes und effizientes Deployment.',
        'Website mit Next.js App Router, schrittweise migriert von Pages Router und next-i18next bis Next 16 mit Turbopack; next-intl mit lokalisierten URLs und ein MDX-Blog.',
        'Design-System auf Basis von Tailwind CSS v4 und shadcn/ui, animiert mit Framer Motion und Lottie.',
      ],
      en: [
        'Full-stack platform: front-end and back-end frameworks built as one, with the platform’s business logic in the back end.',
        'A scalable database architecture that grows with customers and data volumes.',
        'AWS cloud infrastructure, configured for a robust and efficient deployment.',
        'Website on the Next.js App Router, migrated step by step from the Pages Router and next-i18next all the way to Next 16 with Turbopack; next-intl with localised URLs and an MDX blog.',
        'Design system based on Tailwind CSS v4 and shadcn/ui, animated with Framer Motion and Lottie.',
      ],
    },
    highlights: {
      de: [
        'Technische Grundlage von Grund auf: Die Full-Stack-Infrastruktur aus den ersten Jahren trägt numis Produkt bis heute.',
        'Langfristige Softwareprojekte: Seit 2025 verantworte ich interne Projekte über Monate und Jahre – von der Architektur über Datenbanken bis zur Business-Logik.',
        'Team: Ich berate das Entwicklungsteam technisch und begleite und mentore die Entwickler:innen im Alltag.',
        'SEO als Architektur: dynamisch generierte Sitemap und robots.txt, OpenGraph-Tags sowie JSON-LD für Organisation, Produkte, Blogposts und Breadcrumbs.',
        'Migrationen im laufenden Betrieb: Tailwind CSS v4, wiederverwendbare shadcn-Komponenten und aktuelle Next.js- und next-intl-Versionen – ohne die Seite anzuhalten.',
      ],
      en: [
        'A technical foundation from the ground up: the full-stack infrastructure from the early years still carries numi’s product today.',
        'Long-term software projects: since 2025 I have owned internal projects over months and years – from architecture and databases to business logic.',
        'Team: I advise the development team on technical questions and guide and mentor the developers day to day.',
        'SEO as architecture: dynamically generated sitemap and robots.txt, OpenGraph tags and JSON-LD for the organisation, products, blog posts and breadcrumbs.',
        'Migrations while live: Tailwind CSS v4, reusable shadcn components and current Next.js and next-intl versions – without taking the site down.',
      ],
    },
    outcome: {
      de: 'Aus der ersten Codebasis von 2021 ist in fünf Jahren die technische Grundlage geworden, auf der numis Produkt heute läuft. Die Website ist mit dem Produkt mitgewachsen – von einer kleinen Startup-Seite zu einer mehrsprachigen Marketing-Plattform mit Produktseiten, Branchenlösungen, Kundenstories und Blog.',
      en: 'In five years, the first codebase from 2021 has become the technical foundation numi’s product runs on today. The website has grown with the product – from a small startup page to a multilingual marketing platform with product pages, industry solutions, customer stories and a blog.',
    },
  },
};

// The platform is offline: its pictures are the home page as the Internet
// Archive kept it in October 2021, so there is no live or demo link. The
// example auction on it is a real house, so the scroll image blurs its photo,
// title, place and figures.
const immoauk: Project = {
  slug: 'immoauk',
  brand: 'consulting',
  title: 'Immoauk',
  subtitle: {
    de: 'Plattform für Online-Auktionen von Häusern, Wohnungen und Grundstücken',
    en: 'Platform for online auctions of houses, apartments and plots',
  },
  summary: {
    de: 'Als Werkstudent und zweiter Entwickler habe ich 2020 und 2021 an Immoauk mitgebaut, einer Plattform, auf der Immobilien live versteigert wurden: Datenmodell und Suche, die Anbindung an die großen Immobilienportale, den Admin-Bereich, CI/CD und den Umzug des Frontends auf Inertia.js.',
    en: 'As a working student and the second developer, I helped build Immoauk in 2020 and 2021, a platform where properties were auctioned live: the data model and search, the link to the big property portals, the admin area, CI/CD and the move of the front end to Inertia.js.',
  },
  client: 'Immoauk GmbH',
  years: '2020–2021',
  role: {
    de: 'Full-Stack-Entwicklung als Werkstudent',
    en: 'Full-stack development as a working student',
  },
  stack: [
    'Laravel',
    'PHP',
    'Vue.js',
    'Inertia.js',
    'MySQL',
    'Laravel Vapor',
    'AWS Lambda',
    'Algolia',
    'Pusher',
    'GitHub Actions',
  ],
  image: immoaukImage,
  scrollImage: immoaukFullImage,
  logo: { src: immoaukLogo, alt: 'Immoauk' },
  status: { de: 'Projekt beendet', en: 'Project ended' },
  ended: true,
  snapshotNote: {
    de: 'Es gibt keine, die Plattform ist inzwischen offline. Das Bild zeigt die Startseite im Oktober 2021, wiederhergestellt aus dem Internet Archive.',
    en: 'There is none, as the platform is offline now. The picture shows its home page in October 2021, restored from the Internet Archive.',
  },
  highlights: {
    de: [
      'Live-Auktionen für Häuser, Wohnungen und Grundstücke mit 0,59 % Auktionsgebühr',
      'Ein Datenmodell für alle Auktionen und eine Suche mit Filtern und Endlos-Scroll',
      'Inserate automatisch auf ImmoScout24, Immowelt und weiteren Portalen',
      'Serverless auf AWS Lambda mit Laravel Vapor, ausgeliefert über GitHub Actions',
    ],
    en: [
      'Live auctions for houses, apartments and plots with a 0.59% auction fee',
      'One data model for every auction and a search with filters and endless scrolling',
      'Listings published automatically on ImmoScout24, Immowelt and other portals',
      'Serverless on AWS Lambda with Laravel Vapor, shipped through GitHub Actions',
    ],
  },
  caseStudy: {
    idea: {
      de: 'Immoauk wollte Immobilien ohne Makler verkaufen: Eigentümer und Bauträger stellten Häuser, Wohnungen und Grundstücke als Online-Auktion ein, freigeschaltete Interessenten boten live mit. Statt bis zu 6 % Maklercourtage fiel eine Auktionsgebühr von 0,59 % an. Dafür brauchte die Plattform Auktionen in Echtzeit, ausführliche Exposés, Rechnungen und Zahlungen, einen Admin-Bereich – und Inserate, die auch auf den großen Immobilienportalen erscheinen.',
      en: 'Immoauk set out to sell property without estate agents: owners and developers listed houses, apartments and plots as online auctions, and approved buyers bid live. Instead of up to 6% agent commission, there was an auction fee of 0.59%. That took real-time auctions, detailed exposés, invoices and payments, an admin area – and listings that also show up on the big property portals.',
    },
    role: {
      de: 'Von 2020 bis 2021 war ich als Werkstudent der zweite Entwickler neben dem Lead-Entwickler und habe rund 190 Commits beigetragen. Ich habe am Datenmodell und an der Suche gearbeitet, die Portalanbindung über EstateSync gebaut, Login, E-Mails und Admin-Bereich überarbeitet, die Deployments automatisiert und das Frontend mit auf Inertia.js umgezogen.',
      en: 'From 2020 to 2021 I was the second developer next to the lead developer, as a working student, and contributed around 190 commits. I worked on the data model and the search, built the portal link through EstateSync, reworked sign-in, e-mails and the admin area, automated the deployments and helped move the front end to Inertia.js.',
    },
    architecture: {
      de: [
        'Laravel 8 auf PHP 8, serverless auf AWS Lambda mit Laravel Vapor – mit eigener Stage- und Produktionsumgebung, MySQL und Dateien in S3.',
        'Vue-Frontend, 2021 von Blade-Seiten mit einzelnen Vue-Komponenten auf eine Single-Page-App mit Inertia.js umgezogen.',
        'Live-Auktionen über Pusher und Laravel Echo: Neue Gebote erscheinen sofort bei allen Bietenden, dazu eine E-Mail.',
        'Externe Dienste in Queue-Jobs mit Wiederholungen und Backoff: EstateSync für die Portale, Google Maps für Adressen, Algolia für die Suche und Mollie für Zahlungen.',
      ],
      en: [
        'Laravel 8 on PHP 8, serverless on AWS Lambda with Laravel Vapor – with separate stage and production environments, MySQL and files in S3.',
        'A Vue front end, moved in 2021 from Blade pages with single Vue components to a single-page app with Inertia.js.',
        'Live auctions over Pusher and Laravel Echo: new bids appear for every bidder at once, plus an e-mail.',
        'External services in queued jobs with retries and backoff: EstateSync for the portals, Google Maps for addresses, Algolia for search and Mollie for payments.',
      ],
    },
    highlights: {
      de: [
        'Ein Datenmodell für alle Auktionen: Die getrennten Tabellen für Häuser, Wohnungen und Grundstücke habe ich zu einer Auktionstabelle mit Arten zusammengeführt und die Suche darauf neu aufgebaut – mit Filtern und Endlos-Scroll.',
        'Portalanbindung über EstateSync: Inserate und Kontakte werden per Scheduler mit den Portalen abgeglichen, Webhooks bringen Anfragen von den Portalen zurück auf die Plattform.',
        'Automatische Deployments: GitHub Actions testet jeden Push und deployt auf Vapor, mit Sentry-Releases für Backend und Frontend.',
        'Admin und Datenschutz: Rollen, ein Audit-Log mit altem und neuem Stand jeder Änderung, eine globale Algolia-Suche über Nutzer, Firmen und Immobilien, Datenexport für Nutzer und Abmeldelinks in E-Mails.',
        'Schneller und robuster: Datenbankindizes und Eager Loading für die langsamen Abfragen, Form Requests statt verstreuter Validierung.',
      ],
      en: [
        'One data model for every auction: I merged the separate tables for houses, apartments and plots into one auction table with kinds and rebuilt the search on top – with filters and endless scrolling.',
        'Portal link through EstateSync: a scheduler keeps listings and contacts in sync with the portals, and webhooks bring enquiries from the portals back to the platform.',
        'Automated deployments: GitHub Actions tests every push and deploys to Vapor, with Sentry releases for back end and front end.',
        'Admin and privacy: roles, an audit log with the old and new state of every change, a global Algolia search across users, companies and properties, a data export for users and unsubscribe links in e-mails.',
        'Faster and sturdier: database indexes and eager loading for the slow queries, form requests instead of scattered validation.',
      ],
    },
    outcome: {
      de: 'Immoauk ging live und versteigerte Immobilien in Echtzeit. Das Projekt ist inzwischen beendet und die Plattform offline.',
      en: 'Immoauk went live and auctioned property in real time. The project has since ended and the platform is offline.',
    },
  },
};

// The design is Petra Hilke's (she made the practice's whole visual identity);
// Rufus built it as a WordPress theme. The slug matches the demo's subdomain.
const oppermann: Project = {
  slug: 'oppermann',
  brand: 'consulting',
  extra: true,
  title: 'Naturheilkunde Oppermann',
  subtitle: {
    de: 'WordPress-Website für eine Heilpraxis am Starnberger See',
    en: 'WordPress website for a naturopathy practice on Lake Starnberg',
  },
  summary: {
    de: 'Für eine Heilpraxis am Starnberger See habe ich 2021 das Design von Petra Hilke als eigenes WordPress-Theme umgesetzt – mit Tailwind CSS statt Page-Builder. Beiträge und Bilder pflegt die Praxis seitdem selbst.',
    en: 'In 2021 I built Petra Hilke’s design for a naturopathy practice on Lake Starnberg as a custom WordPress theme – with Tailwind CSS instead of a page builder. The practice has updated its posts and images itself ever since.',
  },
  client: 'Ganzheitliche Therapie Maxhöhe – Stephanie Buschke',
  years: '2021–2025',
  role: {
    de: 'WordPress-Entwicklung nach Design von Petra Hilke',
    en: 'WordPress development from Petra Hilke’s design',
  },
  stack: [
    'WordPress',
    'PHP',
    'Tailwind CSS',
    'Alpine.js',
    'Laravel Mix',
    'Splide',
    'Contact Form 7',
    'Google Maps',
  ],
  image: oppermannImage,
  scrollImage: oppermannFullImage,
  logo: { src: oppermannLogo, alt: 'Naturheilkunde Oppermann' },
  demoUrl: 'https://oppermann.demo.rufusmai.com',
  liveUrl: 'https://www.naturheilkunde-oppermann.de',
  snapshotNote: {
    de: 'Die Demo ist ein statischer Klon der WordPress-Seite. Kontaktformular und Online-Terminbuchung sind dort deaktiviert, die Karte ist ein einfaches Google-Maps-Embed.',
    en: 'The demo is a static clone of the WordPress site. The contact form and online booking are disabled there, and the map is a plain Google Maps embed.',
  },
  highlights: {
    de: [
      'Eigenes WordPress-Theme mit Tailwind CSS statt Page-Builder',
      'Ein Token-File für Farben und Schriften in Seite und Block-Editor',
      'Abschnittsbilder und Beiträge pflegt die Praxis selbst',
      'Seit 2021 live, 2025 nur ein Upgrade der Build-Tools',
    ],
    en: [
      'Custom WordPress theme with Tailwind CSS instead of a page builder',
      'One token file for colours and type in the site and the block editor',
      'The practice updates section images and posts itself',
      'Live since 2021, with just a build tool upgrade in 2025',
    ],
  },
  caseStudy: {
    idea: {
      de: 'Stephanie Buschke führt eine Praxis für Naturheilkunde und ganzheitliche Therapie in Berg am Starnberger See. Ihre Website sollte ruhig und persönlich wirken: große Bilder, wenig Text, eine Seite zum Durchscrollen – und ein schneller Weg zum Termin. Beiträge und Bilder wollte die Praxis selbst in WordPress pflegen, ohne Page-Builder und ohne dass das Design dabei auseinanderfällt.',
      en: 'Stephanie Buschke runs a practice for naturopathy and holistic therapy in Berg on Lake Starnberg. Her website should feel calm and personal: large images, little text, one page to scroll through – and a quick way to an appointment. The practice wanted to update posts and images in WordPress itself, without a page builder and without the design falling apart.',
    },
    role: {
      de: 'Das Design stammt von Petra Hilke, die das gesamte Erscheinungsbild der Praxis entwickelt hat – vom Logo bis zum Layout der Website. Ich habe ihren Entwurf im Juni und Juli 2021 als eigenes WordPress-Theme umgesetzt: Templates, Styling und Interaktion, die Anbindung von Kontaktformular, Online-Buchung und Karte sowie die Pflege im WordPress-Backend. 2025 habe ich die Build-Tools aktualisiert und die Typografie nachgeschärft.',
      en: 'The design is by Petra Hilke, who created the practice’s whole visual identity – from the logo to the website layout. In June and July 2021 I built her design as a custom WordPress theme: templates, styling and interaction, the contact form, online booking and map, and the editing experience in the WordPress back end. In 2025 I upgraded the build tools and refined the typography.',
    },
    architecture: {
      de: [
        'Eigenes WordPress-Theme auf Basis des TailPress-Boilerplates, ohne Page-Builder: klassische PHP-Templates für die One-Page-Startseite, Beiträge und Rechtstexte.',
        'Tailwind CSS im JIT-Modus, gebaut mit Laravel Mix und PostCSS. Gepurgt wird gegen die PHP-Templates und eine Safelist für die Klassen, die erst der Block-Editor erzeugt.',
        'Alpine.js statt jQuery für die mobile Navigation, das Slide-over zur Terminbuchung und den Übersetzen-Schalter bei den Bewertungen; Splide für den Leistungs-Slider.',
        'Contact Form 7 mit reCAPTCHA v3, das Jameda-Widget für die Online-Buchung und die Google Maps JavaScript API mit eigenem Kartenstil.',
      ],
      en: [
        'Custom WordPress theme based on the TailPress boilerplate, without a page builder: classic PHP templates for the one-page home, posts and legal pages.',
        'Tailwind CSS in JIT mode, built with Laravel Mix and PostCSS. It is purged against the PHP templates and a safelist for the classes only the block editor generates.',
        'Alpine.js instead of jQuery for the mobile navigation, the booking slide-over and the translate toggle on the reviews; Splide for the services slider.',
        'Contact Form 7 with reCAPTCHA v3, the Jameda widget for online booking and the Google Maps JavaScript API with a custom map style.',
      ],
    },
    highlights: {
      de: [
        'Ein Token-File für Seite und Editor: Farben und Schriftgrößen stehen einmal in tailpress.json. Tailwind, die Farbpalette des Block-Editors und das Editor-Stylesheet lesen daraus – der Editor sieht aus wie die Seite.',
        'Bilder im Customizer: Die vier großen Abschnittsbilder tauscht die Praxis selbst aus, die Bilder aus dem Theme bleiben als Fallback.',
        'Formular im Theme-Design: Ein Filter liefert das Markup von Contact Form 7 samt Tailwind-Klassen und Datenschutz-Hinweis mit – ein neu angelegtes Formular passt sofort zum Design.',
        'Drittanbieter erst bei Bedarf: Das Jameda-Widget lädt erst beim ersten Öffnen der Terminbuchung, die Maps-API lädt asynchron.',
      ],
      en: [
        'One token file for site and editor: colours and font sizes live once in tailpress.json. Tailwind, the block editor’s palette and the editor stylesheet all read from it – the editor looks like the site.',
        'Images in the Customizer: the practice swaps the four large section images itself, with the theme’s images as a fallback.',
        'The form in the theme’s design: a filter supplies the Contact Form 7 markup with Tailwind classes and the privacy note – a newly created form matches the design right away.',
        'Third parties only when needed: the Jameda widget loads the first time the booking opens, and the Maps API loads asynchronously.',
      ],
    },
    outcome: {
      de: 'Die Seite läuft seit Sommer 2021 mit diesem Theme. Beiträge und Abschnittsbilder pflegt die Praxis ohne Entwickler; 2025 kamen nur ein Upgrade der Build-Tools und ein typografischer Feinschliff dazu.',
      en: 'The site has run on this theme since summer 2021. The practice updates posts and section images without a developer; 2025 only brought a build tool upgrade and typographic polish.',
    },
  },
  credits: [
    {
      name: 'Petra Hilke',
      role: {
        de: 'Corporate Design & Webdesign',
        en: 'Corporate design & web design',
      },
    },
  ],
};

// In display order: numi leads the client projects, then Immoauk
export const projects: Project[] = [
  pounce,
  mcone,
  zeigLi,
  numi,
  immoauk,
  behnckeGallery,
  oppermann,
];

/** The brand's projects shown up front, without the extra ones */
export function getProjectsByBrand(brand: Brand) {
  return projects.filter(
    (project) => project.brand === brand && !project.extra
  );
}

/** The brand's extra projects, shown only behind "Show more projects" */
export function getExtraProjects(brand: Brand) {
  return projects.filter((project) => project.brand === brand && project.extra);
}

const FORMERLY: Localized = { de: 'vormals', en: 'formerly' };

/** Former name and client, e.g. "formerly ludwig space · Dietlinde Behncke". */
export function clientOf(project: Project, locale: Locale) {
  return [
    project.formerly && `${FORMERLY[locale]} ${project.formerly}`,
    project.client,
  ]
    .filter(Boolean)
    .join(' · ');
}

/** The project's years in the given language. */
export function yearsOf(project: Project, locale: Locale) {
  return typeof project.years === 'string'
    ? project.years
    : project.years[locale];
}

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

/** Projects that have their own case study page under /projects/[slug]. */
export function getCaseStudies() {
  return projects.filter((project) => project.caseStudy);
}
