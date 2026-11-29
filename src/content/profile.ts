import rufusmaiIconSvg from '@rufusmai/design-system/logos/icon.svg';
import type { StaticImageData } from 'next/image';

import lmuLogoSvg from '@/assets/education/lmu.svg';
import uhhLogoSvg from '@/assets/education/uhh.svg';
import heroBackdrop from '@/assets/hero/hero-backdrop.webp';
import heroBackdropLg from '@/assets/hero/hero-backdrop-blur-lg.webp';
import heroBackdropMd from '@/assets/hero/hero-backdrop-blur-md.webp';
import heroBackdropSm from '@/assets/hero/hero-backdrop-blur-sm.webp';
import heroBackdropInfo from '@/assets/hero/hero-photo.json';
import numiMarkSvg from '@/assets/numi/numi-mark.svg';
import immoaukLogo from '@/assets/organisations/immoauk.png';
import mcOneLogo from '@/assets/organisations/mc-one.png';
import portrait from '@/assets/rufus-maiwald.jpg';

import type { Localized, TimelineEntry } from './types';

// Next.js types SVG imports as `any`; they are static image objects.
const rufusmaiIcon = rufusmaiIconSvg as StaticImageData;
const lmuLogo = lmuLogoSvg as StaticImageData;
const uhhLogo = uhhLogoSvg as StaticImageData;
const numiMark = numiMarkSvg as StaticImageData;

export const profile = {
  name: 'Rufus Maiwald',
  // The contact address lives in `./email`, in two parts
  portrait,
  location: { de: 'Hamburg', en: 'Hamburg, Germany' } satisfies Localized,
  freelanceSince: 2020,
  /** Writing software since then, before freelancing (the home hero). */
  engineeringSince: 2016,
  links: {
    linkedin: 'https://www.linkedin.com/in/rufus-maiwald/',
    github: 'https://github.com/rufusmai',
  },
} as const;

/**
 * The photo behind the home hero, extended on both sides and above by
 * `yarn hero:extend`, then cut sharp around Rufus and wider in three blur
 * steps by `yarn hero:assets`. Fractions are of the photo's height
 * (`headTop`, `top`) or width (the rest).
 */
export const heroPhoto = {
  /** The photo with the landscape around it, as far as it shows sharp. */
  src: heroBackdrop,
  /** Wider cuts of the landscape, softer and softer. */
  blur: { sm: heroBackdropSm, md: heroBackdropMd, lg: heroBackdropLg },
  /** How far `src` and each blur cut reach past the photo on both sides. */
  reach: heroBackdropInfo.reach,
  /** The landscape above the photo, in all cuts. */
  top: heroBackdropInfo.top,
  /** Width over height of the photo itself. */
  aspect: heroBackdropInfo.aspect,
  /** Fills the hero above the cuts. */
  sky: heroBackdropInfo.sky,
  /** A tiny copy of the softest cut (data URL), shown until the cuts load. */
  placeholder: heroBackdropInfo.placeholder,
  /** Top of the hair, which sits just above the hero headline. */
  headTop: 0.335,
  /**
   * Bottom of the chest, where the lapels meet. On phones and portrait
   * screens the hero text starts here.
   */
  chest: 0.63,
  /** The middle of Rufus, which is centred in the space beside the text. */
  personCenter: 0.49,
  /** His left edge (his right arm); the veil fades out just past the gap to it. */
  personLeft: 0.3,
} as const;

/** From LinkedIn, most recent first. */
export const experience: TimelineEntry[] = [
  {
    organisation: 'numi solutions GmbH',
    logo: numiMark,
    title: {
      de: 'Senior Software Engineer',
      en: 'Senior Software Engineer',
    },
    period: { de: 'seit April 2025', en: 'since April 2025' },
    description: {
      de: 'Ich betreue langfristige interne Softwareprojekte und begleite und mentore das Entwicklungsteam. Seit Oktober 2026 neben dem Master in Teilzeit.',
      en: 'I oversee long-term internal software projects and guide and mentor the development team. Part-time alongside my Master’s since October 2026.',
    },
    current: true,
    caseStudy: 'numi',
  },
  {
    organisation: 'rufusmai',
    logo: rufusmaiIcon,
    title: {
      de: 'Freelance Full-Stack Engineer',
      en: 'Freelance Full-Stack Engineer',
    },
    period: { de: 'seit November 2020', en: 'since November 2020' },
    description: {
      de: 'Websites, Apps und Unternehmenssoftware für Firmen und Selbstständige – heute unter rufusmai consulting.',
      en: 'Websites, apps and business software for companies and independent professionals – today as rufusmai consulting.',
    },
    current: true,
  },
  {
    organisation: 'numi solutions GmbH',
    logo: numiMark,
    title: {
      de: 'Freelance Software Engineer',
      en: 'Freelance Software Engineer',
    },
    period: { de: 'Juni 2021 – März 2025', en: 'June 2021 – March 2025' },
    description: {
      de: 'Als erster Software Engineer nach den beiden Gründern habe ich die Full-Stack-Infrastruktur von numi von Grund auf entworfen und gebaut: Frontend und Backend, skalierbare Datenbanken und AWS.',
      en: 'As the first software engineer after the two co-founders, I designed and built numi’s full-stack infrastructure from the ground up: front end and back end, scalable databases and AWS.',
    },
    caseStudy: 'numi',
  },
  {
    organisation: 'Ludwig-Maximilians-Universität München',
    logo: lmuLogo,
    title: { de: 'Tutor für C', en: 'Tutor for C programming' },
    period: { de: 'Okt. 2022 – Feb. 2023', en: 'Oct 2022 – Feb 2023' },
    description: {
      de: 'Tutorien zum Praktikum „Programmieren in C“.',
      en: 'Tutorials for the practical course “Programming in C”.',
    },
  },
  {
    organisation: 'Immoauk',
    logo: immoaukLogo,
    title: {
      de: 'Full-Stack-Entwickler (Werkstudent)',
      en: 'Full-stack developer (working student)',
    },
    period: { de: 'Jan. – Mai 2021', en: 'Jan – May 2021' },
    description: {
      de: 'Laravel-Plattform für Immobilienauktionen: Auktionslogik und Frontend.',
      en: 'Laravel platform for real estate auctions: auction logic and front end.',
    },
    caseStudy: 'immoauk',
  },
  {
    organisation: 'MC one',
    logo: mcOneLogo,
    title: { de: 'Gründer & Maintainer', en: 'Founder & maintainer' },
    period: { de: '2014 – 2021', en: '2014 – 2021' },
    description: {
      de: 'Mit 14 gegründet: ein Minecraft-Netzwerk mit eigenen Server-Plugins und einem ehrenamtlichen Team von bis zu 20 Entwicklern und Moderatoren.',
      en: 'Founded at 14: a Minecraft network with self-built server plugins and a volunteer team of up to 20 developers and moderators.',
    },
  },
];

export const education: TimelineEntry[] = [
  {
    organisation: 'Universität Hamburg',
    logo: uhhLogo,
    title: {
      de: 'M.Sc. IT-Management und Consulting',
      en: 'M.Sc. IT Management and Consulting',
    },
    period: { de: 'seit Oktober 2026', en: 'since October 2026' },
    description: {
      de: 'Masterstudium mit Schwerpunkt auf IT-Strategie, Beratung und Digitalisierung.',
      en: 'Master’s programme focused on IT strategy, consulting and digital transformation.',
    },
    current: true,
  },
  {
    organisation: 'Ludwig-Maximilians-Universität München',
    logo: lmuLogo,
    title: { de: 'B.Sc. Informatik', en: 'B.Sc. Computer Science' },
    period: { de: '2019 – 2026', en: '2019 – 2026' },
  },
  {
    organisation: 'Uniwersytet Warszawski',
    title: {
      de: 'Auslandssemester in Warschau',
      en: 'Semester abroad in Warsaw',
    },
    period: { de: '2022/23', en: '2022/23' },
    description: {
      de: 'Erasmus-Semester, unter anderem mit Kursen in Financial Technology.',
      en: 'Erasmus semester with courses in financial technology, among others.',
    },
  },
];
