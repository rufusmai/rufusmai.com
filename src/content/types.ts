import type { StaticImageData } from 'next/image';

import type { Locale } from '@/i18n/routing';

export type Localized<T = string> = Record<Locale, T>;

export type Brand = 'consulting' | 'labs';

export interface ProjectLogo {
  src: StaticImageData;
  /** Rendered on a white tile, so every client logo sits on the same ground. */
  alt: string;
}

export interface CaseStudy {
  idea: Localized;
  role: Localized;
  architecture: Localized<string[]>;
  highlights: Localized<string[]>;
  outcome: Localized;
  /** Work beyond the demoed site, e.g. the product behind a landing page. */
  beyond?: { title: Localized; body: Localized };
}

export interface Project {
  slug: string;
  brand: Brand;
  title: string;
  subtitle: Localized;
  summary: Localized;
  /** The project's former name, shown as "formerly …" before the client */
  formerly?: string;
  client?: string;
  /** A plain range, or per language when it carries words (see `yearsOf`) */
  years: string | Localized;
  role: Localized;
  stack: string[];
  image: StaticImageData;
  /** A tall screenshot that scrolls inside the preview frame on cards */
  scrollImage?: StaticImageData;
  logo: ProjectLogo;
  /**
   * Live demo on demo.rufusmai.com, `https://{slug}.demo.rufusmai.com`. No
   * project has one while the demos are turned off there
   */
  demoUrl?: string;
  liveUrl?: string;
  /** Short proof points for cards and the consulting page */
  highlights: Localized<string[]>;
  caseStudy?: CaseStudy;
  /** Labs projects: how the product works, step by step */
  steps?: Localized<string[]>;
  status?: Localized;
  /** Labs projects: the problem the product solves */
  problem?: Localized;
  /** The project is over: its status badge shows a still dot, not a live one */
  ended?: boolean;
  /**
   * A smaller project: left off the home page, and on its brand's page shown
   * only behind "Show more projects"
   */
  extra?: boolean;
  /** Public source code, linked with the GitHub logo */
  sourceUrl?: string;
  /** What the picture shows when the site looks different today, or is gone */
  snapshotNote?: Localized;
  credits?: { name: string; role: Localized }[];
}

export interface TimelineEntry {
  organisation: string;
  /** Shown before the organisation; without one, its initials stand in */
  logo?: StaticImageData;
  title: Localized;
  period: Localized;
  description?: Localized;
  current?: boolean;
  /** Slug of the project whose case study tells more about this work */
  caseStudy?: string;
}
