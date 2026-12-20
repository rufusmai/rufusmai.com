import type { MetadataRoute } from 'next';

import { getCaseStudies } from '@/content/projects';
import { type Route, routing } from '@/i18n/routing';
import { getAlternates } from '@/lib/metadata';

type Href = Parameters<typeof getAlternates>[0];

/**
 * When each page's content last changed, sent as `<lastmod>`. Search engines
 * only trust it while it stays accurate: bump a page's date with any change a
 * visitor would notice (text, projects, legal pages), not for refactors or
 * styling. It can't come from git at build time, as Vercel clones only the
 * last 10 commits.
 */
const LAST_MODIFIED = {
  '/': '2026-11-29',
  '/consulting': '2026-11-29',
  '/labs': '2026-11-29',
  '/projects/[slug]': '2026-11-29',
  '/contact': '2026-11-29',
  '/imprint': '2026-12-19',
  '/privacy': '2026-12-20',
} satisfies Record<Route, string>;

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { href: Href; route: Route; priority: number }[] = [
    { href: '/', route: '/', priority: 1 },
    { href: '/consulting', route: '/consulting', priority: 0.9 },
    { href: '/labs', route: '/labs', priority: 0.8 },
    ...getCaseStudies().map((project) => ({
      href: {
        pathname: '/projects/[slug]' as const,
        params: { slug: project.slug },
      },
      route: '/projects/[slug]' as const,
      priority: 0.7,
    })),
    { href: '/contact', route: '/contact', priority: 0.6 },
    { href: '/imprint', route: '/imprint', priority: 0.1 },
    { href: '/privacy', route: '/privacy', priority: 0.1 },
  ];

  return pages.flatMap(({ href, route, priority }) =>
    routing.locales.map((locale) => {
      const { canonical, languages } = getAlternates(href, locale);
      return {
        url: canonical,
        lastModified: LAST_MODIFIED[route],
        priority,
        // The same hreflang set as each page's <head>, x-default included
        alternates: { languages },
      };
    })
  );
}
