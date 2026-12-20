import { type NextRequest, NextResponse } from 'next/server';
import createMiddleware from 'next-intl/middleware';

import { getPathname, type Locale, routing } from './i18n/routing';

const intlMiddleware = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  const host = request.headers.get('host') ?? '';
  const isLocalHost =
    host.startsWith('localhost') || host.startsWith('127.0.0.1');
  const forwardedProto = request.headers.get('x-forwarded-proto');
  const canonicalHost = host.startsWith('www.') ? host.slice(4) : host;

  if (!isLocalHost && (forwardedProto === 'http' || canonicalHost !== host)) {
    const canonicalUrl = request.nextUrl.clone();
    canonicalUrl.protocol = 'https:';
    canonicalUrl.host = canonicalHost;
    return NextResponse.redirect(canonicalUrl, 308);
  }

  const hasLocale = hasLocalePrefix(request.nextUrl.pathname);

  const legacyRedirect = getLegacyRedirect(request);
  if (legacyRedirect) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = legacyRedirect;
    const response = NextResponse.redirect(redirectUrl, 308);
    return hasLocale ? response : varyByLanguage(response);
  }

  const response = intlMiddleware(request);

  // A path with a locale always leads to the same place (e.g. /de/imprint to
  // /de/impressum), so that redirect is permanent. Without one, next-intl
  // picks the language per visitor and its redirect stays temporary (307):
  // the NEXT_LOCALE cookie, then Accept-Language, else English, so crawlers
  // without either always land on /en.
  return hasLocale ? toPermanent(response) : varyByLanguage(response);
}

export const config = {
  // Skip paths that should not be internationalized: API routes, the Umami
  // proxy, Next.js internals, the old Nuxt assets (answered with 410 by
  // app/%5Fnuxt), the generated icons and all paths with a dot (e.g.
  // favicon.ico, icon.svg, apple-touch-icon.png)
  matcher:
    '/((?!(?:api|stats|_next|_vercel|_nuxt|apple-icon|icon)(?:/|$)|.*\\..*).*)',
};

/**
 * Links without a locale prefix (the old site, demo.rufusmai.com and the other
 * rufusmai sites) are sent to the translated page in the visitor's language.
 * Projects under a former slug are sent to their current one, and the old
 * project overview to the consulting page, which lists all client projects.
 */
function getLegacyRedirect(request: NextRequest) {
  const pathname = request.nextUrl.pathname.replace(/\/$/, '') || '/';
  const project =
    /^(?:\/(de|en))?\/(?:projects|projekte)(?:\/([a-z0-9-]+))?$/.exec(pathname);

  if (project) {
    const [, locale, slug] = project;
    const renamed = slug && RENAMED_PROJECTS[slug];
    if (locale && slug && !renamed) return null;

    const target = getPathname({
      locale: isLocale(locale) ? locale : resolveLocale(request),
      href: slug
        ? {
            pathname: '/projects/[slug]',
            params: { slug: renamed || slug },
          }
        : '/consulting',
    });
    return target === pathname ? null : target;
  }

  const target = LEGACY_PATHS[pathname];
  return target
    ? getPathname({ locale: resolveLocale(request), href: target })
    : null;
}

/** Former project slugs and the current ones */
const RENAMED_PROJECTS: Record<string, string> = {
  'ludwig-space': 'behncke-gallery',
};

/** Pages of the former sites without a locale prefix, and where they live now */
const LEGACY_PATHS: Record<
  string,
  '/' | '/consulting' | '/contact' | '/imprint' | '/privacy'
> = {
  // The Nuxt site's sign-in callback, which only led on to the home page
  '/login': '/',
  '/services': '/consulting',
  '/contact': '/contact',
  '/kontakt': '/contact',
  // The first site's "message sent" page
  '/sent': '/contact',
  '/impressum': '/imprint',
  '/imprint': '/imprint',
  '/datenschutz': '/privacy',
  '/privacy': '/privacy',
};

function resolveLocale(request: NextRequest): Locale {
  const cookieLocale = request.cookies.get('NEXT_LOCALE')?.value;
  if (isLocale(cookieLocale)) return cookieLocale;

  const preferred = (request.headers.get('accept-language') ?? '')
    .split(',')
    .map((part) => {
      const [tag, quality] = part.trim().split(';q=');
      return { tag: tag.slice(0, 2).toLowerCase(), q: Number(quality ?? 1) };
    })
    .sort((a, b) => b.q - a.q)
    .find(({ tag }) => isLocale(tag));

  return preferred && isLocale(preferred.tag)
    ? preferred.tag
    : routing.defaultLocale;
}

function isLocale(value: unknown): value is Locale {
  return routing.locales.includes(value as Locale);
}

/** Whether the path starts with a locale, e.g. /de or /en/contact */
function hasLocalePrefix(pathname: string) {
  return isLocale(pathname.split('/')[1]);
}

/** next-intl redirects with 307; the same redirect as 308 */
function toPermanent(response: NextResponse) {
  if (response.status !== 307) return response;
  return new NextResponse(null, { status: 308, headers: response.headers });
}

/**
 * The response depends on the visitor's language, so caches must keep one
 * per Accept-Language and NEXT_LOCALE cookie.
 */
function varyByLanguage(response: NextResponse) {
  response.headers.append('Vary', 'Accept-Language, Cookie');
  return response;
}
